"use client";

import { Booker, CalProvider } from "@calcom/atoms";

import type { CalendarConfig } from "../actions";

type CalendarModalProps = {
  config: CalendarConfig;
  onClose: () => void;
};

export function CalendarModal({ config, onClose }: CalendarModalProps) {
  return (
    <div className="modalBackdrop" role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="calendar-title">
        <div className="modalHeader">
          <h2 id="calendar-title">Calendar</h2>
          <button type="button" className="secondary" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="bookerShell">
          <CalProvider
            clientId={config.clientId}
            options={{
              apiUrl: config.apiUrl,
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
  );
}
