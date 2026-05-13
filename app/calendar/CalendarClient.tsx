"use client";

import { useState } from "react";
import { Booker, CalProvider } from "@calcom/atoms";

export type CalendarConfig = {
  clientId: string;
  apiUrl: string;
  username: string;
  eventSlug: string;
  accessToken?: string;
  refreshUrl?: string;
};

type CalendarClientProps = {
  config: CalendarConfig;
};

export function CalendarClient({ config }: CalendarClientProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="stack">
      <p>
        Calendar configured for <strong>{config.username}</strong> /{" "}
        <strong>{config.eventSlug}</strong>.
      </p>

      <div className="actions">
        <button type="button" onClick={() => setOpen(true)}>
          Open calendar modal
        </button>
        <a href="/" className="button">
          Edit values
        </a>
      </div>

      {open ? (
        <div className="modalBackdrop" role="presentation">
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="calendar-title">
            <div className="modalHeader">
              <h2 id="calendar-title">Calendar</h2>
              <button type="button" className="secondary" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>

            <div className="bookerShell">
              <CalProvider
                clientId={config.clientId}
                accessToken={config.accessToken}
                options={{
                  apiUrl: config.apiUrl,
                  refreshUrl: config.refreshUrl,
                }}>
                <Booker
                  username={config.username}
                  eventSlug={config.eventSlug}
                  customClassNames={{
                    atomsWrapper: "atomsWrapper",
                    bookerContainer: "BookerContainer",
                  }}
                />
              </CalProvider>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
