import { useEffect, useState } from "react";
import { Game } from "./components/Game";
import { loadCountries } from "./lib/flags";
import type { Flag } from "./lib/game";

type Countries =
  { status: "loading" } | { status: "error"; message: string } | { status: "ready"; flags: Flag[] };

function App() {
  const [countries, setCountries] = useState<Countries>({ status: "loading" });
  // Bumping this number runs the effect again, which is how "Try again" reloads the flags.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false; // set when the effect is cleaned up, so a late answer is thrown away
    loadCountries()
      .then((flags) => {
        if (!ignore) setCountries({ status: "ready", flags });
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error);
        if (!ignore) setCountries({ status: "error", message });
      });
    return () => {
      ignore = true;
    };
  }, [attempt]);

  function tryAgain() {
    setCountries({ status: "loading" });
    setAttempt((n) => n + 1);
  }

  return (
    <main>
      <header>
        <h1>flagnesia</h1>
        <p className="tagline">A flag frenzy for your memory.</p>
      </header>

      {countries.status === "loading" && <p role="status">Loading the flags…</p>}

      {countries.status === "error" && (
        <div role="alert" className="error">
          <p>
            <b>Couldn't load the flags.</b> Check your connection and try again.
          </p>
          <p className="detail">{countries.message}</p>
          <button type="button" onClick={tryAgain}>
            Try again
          </button>
        </div>
      )}

      {countries.status === "ready" && <Game countries={countries.flags} />}
    </main>
  );
}

export default App;
