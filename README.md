# Cal.com Atoms 2.11.0 bundling/runtime repro

Minimal Next.js App Router reproduction for a runtime failure in `@calcom/atoms@2.11.0`.

The same app works on `@calcom/atoms@2.6.0`, but fails on `2.11.0` when the Booker atom is loaded in a client-only modal.

## Branches

- `main`: failing reproduction using `@calcom/atoms@2.11.0`
- `working-2.6.0`: same app using `@calcom/atoms@2.6.0`

The `main` branch also installs the Stripe peer dependencies required by `@calcom/atoms@2.11.0`:

- `@stripe/react-stripe-js@1.10.0`
- `@stripe/stripe-js@1.35.0`

Those are not installed on `working-2.6.0`.

## Reproduction Steps

Install dependencies:

```bash
pnpm install
```

Run the app:

```bash
pnpm dev
```

Open the local URL printed by Next.js and submit the form with valid Cal.com values:

```text
Client ID:  <Cal OAuth client ID>
API URL:    https://api.cal.com/v2
Username:   <Cal.com username that owns the event type>
Event slug: <valid event slug for that username>
```

After the form submits, click `Open calendar modal`.

## Expected Behavior

The Booker atom should load in the modal.

This is what happens on the `working-2.6.0` branch.

## Actual Behavior On `main`

On `@calcom/atoms@2.11.0`, the modal load fails with:

```text
Unhandled Runtime Error
TypeError: Cannot read properties of undefined (reading 'guess')

Call Stack
eval
node_modules/@calcom/atoms/dist/vendor/timezone-constants.js (4:21)
```

The same failure can also appear during initial page render if `@calcom/atoms` is imported directly from a server-rendered module. This repro avoids that by dynamically loading the modal with `ssr: false`, so the remaining failure is a client-side package/runtime problem.

## Observed Root Cause

`@calcom/atoms@2.11.0` emits `dist/vendor/timezone-constants.js`, which evaluates `dayjs.tz.guess()` at module scope.

At runtime, `dayjs.tz` is undefined when this module is evaluated, so the package crashes before the Booker atom can render.

Relevant package file:

```text
node_modules/@calcom/atoms/dist/vendor/timezone-constants.js
```

Failure signature:

```text
Cannot read properties of undefined (reading 'guess')
```

## Likely Issue

The package appears to be exposing modules through its top-level client import that are not safe to evaluate eagerly in this consuming app.

In `2.11.0`, importing `CalProvider` and `Booker` from `@calcom/atoms` also loads package code that:

- imports payment modules, which requires Stripe packages even when payments are not used by the repro;
- evaluates timezone constants at module scope before the `dayjs` timezone plugin is available;
- has exposed other runtime-sensitive internals in earlier `2.x` versions, such as router/search-param access and the `react-use/lib/usePrevious` deep import.

The expected behavior is that importing and rendering the Booker atom should only require the runtime dependencies and browser state needed for that atom path, or should guard optional/module-scope code so it does not crash the consumer before the Booker can render.

## Issues Seen During The Incremental Upgrade

This repro was created after an incremental upgrade from `@calcom/atoms@2.6.0` to later `2.x` versions.

The upgrade did not fail in one place. Different `2.x` versions exposed different runtime or bundling problems in the same consuming app shape:

| Version range | Observation |
| --- | --- |
| `2.6.0` | Works in the same Next.js App Router repro. The package entry is `dist/cal-atoms.js`; it does not include `dist/vendor/timezone-constants.js`, does not expose the `react-use/lib/usePrevious` deep import in the consumed output, and does not pull in the Stripe payment modules from the top-level import used by this repro. |
| `2.7.0` to `2.8.2` | Package output changes substantially compared with `2.6.0`. These versions exposed a router/search-params runtime issue in the Booker path, with a failure like `Cannot read properties of null (reading 'get')`. |
| `2.8.3` to `2.8.9` | The emitted package exposes a `react-use/lib/usePrevious` deep import, which caused `TypeError: react_use_lib_usePrevious__WEBPACK_IMPORTED_MODULE_3__ is not a function` in the consuming Next.js app. |
| `2.9.0` to `2.11.0` | The package switches to a split ESM output rooted at `dist/index.js` and includes many more emitted modules, including `dist/vendor/timezone-constants.js`; this is where the current `dayjs.tz.guess()` failure appears. |

The `timezone-constants.js` output is present from `2.9.0` onward and was observed to be unchanged through `2.11.0`.

The important distinction is that this repro is not relying on server-side rendering of Atoms. The Atoms modal is dynamically imported with `ssr: false`, so the remaining `timezone-constants.js` crash happens after moving the Atoms import into a client-only boundary.

## Additional Package Issue Found First

Before reaching the timezone failure on `2.11.0`, Next.js also reports missing peer dependencies from the Atoms package:

```text
Module not found: Can't resolve '@stripe/react-stripe-js'
```

Installing the Stripe peer dependencies resolves that module-resolution error, but the timezone runtime error remains.

This appears even though the repro only renders `CalProvider` and `Booker`, because `@calcom/atoms@2.11.0` imports through `dist/index.js`, which also pulls in event-type payment modules.

## Verification Commands

Current failing branch:

```bash
git checkout main
pnpm install
pnpm dev
```

Working comparison branch:

```bash
git checkout working-2.6.0
pnpm install
pnpm dev
```
