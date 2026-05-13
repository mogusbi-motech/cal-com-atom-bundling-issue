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

## Additional Package Issue Found First

Before reaching the timezone failure on `2.11.0`, Next.js also reports missing peer dependencies from the Atoms package:

```text
Module not found: Can't resolve '@stripe/react-stripe-js'
```

Installing the Stripe peer dependencies resolves that module-resolution error, but the timezone runtime error remains.

## Verification Commands

Current failing branch:

```bash
git checkout main
pnpm install
pnpm typecheck
pnpm dev
```

Working comparison branch:

```bash
git checkout working-2.6.0
pnpm install
pnpm typecheck
pnpm dev
```

`pnpm typecheck` passes on both branches.
