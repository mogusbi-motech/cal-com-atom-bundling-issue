import { CalendarClient, type CalendarConfig } from "./CalendarClient";

type CalendarPageProps = {
  searchParams: {
    clientId?: string;
    apiUrl?: string;
    username?: string;
    eventSlug?: string;
    accessToken?: string;
    refreshUrl?: string;
  };
};

const requiredFields = ["clientId", "apiUrl", "username", "eventSlug"] as const;

export default function CalendarPage({ searchParams }: CalendarPageProps) {
  const missingFields = requiredFields.filter((fieldName) => !searchParams[fieldName]);

  if (missingFields.length > 0) {
    return (
      <main>
        <h1>Missing calendar values</h1>
        <p>Missing: {missingFields.join(", ")}</p>
        <a href="/" className="button">
          Back to form
        </a>
      </main>
    );
  }

  const config: CalendarConfig = {
    clientId: searchParams.clientId ?? "",
    apiUrl: searchParams.apiUrl ?? "",
    username: searchParams.username ?? "",
    eventSlug: searchParams.eventSlug ?? "",
    accessToken: searchParams.accessToken,
    refreshUrl: searchParams.refreshUrl,
  };

  return (
    <main>
      <h1>Calendar page</h1>
      <CalendarClient config={config} />
    </main>
  );
}
