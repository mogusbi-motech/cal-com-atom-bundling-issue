"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import type { CalendarConfig } from "../actions";

const CalendarModal = dynamic(
  () => import("./CalendarModal").then((mod) => mod.CalendarModal),
  {
    ssr: false,
  }
);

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
        <CalendarModal config={config} onClose={() => setOpen(false)} />
      ) : null}
    </div>
  );
}
