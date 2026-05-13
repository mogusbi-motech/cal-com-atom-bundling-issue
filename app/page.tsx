import { loadCalendar } from "./actions";

export default function Home() {
  return (
    <main>
      <h1>Cal.com Atoms Bundling Repro</h1>
      <p>Enter the values needed to render a Booker atom.</p>

      <form action={loadCalendar} className="stack">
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

        <label>
          Access token
          <input name="accessToken" />
        </label>

        <label>
          Refresh URL
          <input name="refreshUrl" />
        </label>

        <div className="actions">
          <button type="submit">Load calendar page</button>
        </div>
      </form>
    </main>
  );
}
