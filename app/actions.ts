"use server";

import { redirect } from "next/navigation";

const fieldNames = [
  "clientId",
  "apiUrl",
  "username",
  "eventSlug",
  "accessToken",
  "refreshUrl",
] as const;

export async function loadCalendar(formData: FormData) {
  const params = new URLSearchParams();

  for (const fieldName of fieldNames) {
    const value = formData.get(fieldName);

    if (typeof value === "string" && value.trim()) {
      params.set(fieldName, value.trim());
    }
  }

  redirect(`/calendar?${params.toString()}`);
}
