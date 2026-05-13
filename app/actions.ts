"use server";

export type CalendarConfig = {
  clientId: string;
  apiUrl: string;
  username: string;
  eventSlug: string;
};

export type CalendarFormState = {
  config: CalendarConfig | null;
  errors: string[];
};

const fieldNames = [
  "clientId",
  "apiUrl",
  "username",
  "eventSlug",
] as const;

const initialState: CalendarFormState = {
  config: null,
  errors: [],
};

export const emptyCalendarFormState = initialState;

const getFieldValue = (formData: FormData, fieldName: string) => {
  const value = formData.get(fieldName);

  return typeof value === "string" ? value.trim() : "";
};

export async function loadCalendar(
  _previousState: CalendarFormState,
  formData: FormData
): Promise<CalendarFormState> {
  const config = {
    clientId: getFieldValue(formData, "clientId"),
    apiUrl: getFieldValue(formData, "apiUrl"),
    username: getFieldValue(formData, "username"),
    eventSlug: getFieldValue(formData, "eventSlug"),
  };

  const missingFields = fieldNames.filter((fieldName) => !config[fieldName]);

  if (missingFields.length > 0) {
    return {
      config: null,
      errors: missingFields.map((fieldName) => `${fieldName} is required`),
    };
  }

  return {
    config,
    errors: [],
  };
}
