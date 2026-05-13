"use client";

import { useFormState, useFormStatus } from "react-dom";

import { loadCalendar, type CalendarFormState } from "./actions";
import { CalendarClient } from "./calendar/CalendarClient";

const emptyCalendarFormState: CalendarFormState = {
  config: null,
  errors: [],
};

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Loading..." : "Load calendar"}
    </button>
  );
};

export function CalendarForm() {
  const [state, formAction] = useFormState(loadCalendar, emptyCalendarFormState);

  return (
    <div className="stack">
      <form action={formAction} className="stack">
        <label>
          Client ID
          <input name="clientId" required />
        </label>

        <label>
          API URL
          <input name="apiUrl" placeholder="https://api.cal.com/v2" required />
        </label>

        <label>
          Username
          <input name="username" required />
        </label>

        <label>
          Event slug
          <input name="eventSlug" required />
        </label>

        {state.errors?.length > 0 ? (
          <ul>
            {state.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        ) : null}

        <div className="actions">
          <SubmitButton />
        </div>
      </form>

      {state.config ? <CalendarClient config={state.config} /> : null}
    </div>
  );
}
