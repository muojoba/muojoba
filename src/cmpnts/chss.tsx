import { useEffect, useState } from "react";
import "../styl/chss.css";

type TimeControl = "blitz" | "rapid" | "bullet";
type PlayerRatings = Record<TimeControl, number | null>;

interface ChessModuleProps {
  username: string;
}

const timeControls: { key: TimeControl; label: string }[] = [
  { key: "blitz", label: "Blitz" },
  { key: "rapid", label: "Rapid" },
  { key: "bullet", label: "Bullet" },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getRating(stats: Record<string, unknown>, key: TimeControl): number | null {
  const category = stats[`chess_${key}`];
  if (!isRecord(category) || !isRecord(category.last)) return null;

  const rating = category.last.rating;
  return typeof rating === "number" && Number.isFinite(rating) ? rating : null;
}

async function getPlayerRatings(
  username: string,
  signal: AbortSignal,
): Promise<PlayerRatings> {
  const response = await fetch(
    `https://api.chess.com/pub/player/${encodeURIComponent(username)}/stats`,
    {
      signal,
      headers: { Accept: "application/json" },
    },
  );
  if (!response.ok) {
    throw new Error(`Chess.com ratings request failed (${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!isRecord(data)) {
    throw new Error("Chess.com returned invalid ratings data.");
  }

  return {
    blitz: getRating(data, "blitz"),
    rapid: getRating(data, "rapid"),
    bullet: getRating(data, "bullet"),
  };
}

function ChessModule({ username }: ChessModuleProps) {
  const [ratings, setRatings] = useState<PlayerRatings | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setRatings(null);
    setError(null);

    getPlayerRatings(username, controller.signal)
      .then(setRatings)
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          cause instanceof Error
            ? cause.message
            : "Unable to load Chess.com ratings.",
        );
      });

    return () => controller.abort();
  }, [username]);

  return (
    <section className="chess-card" aria-labelledby="chess-title">
      <header className="chess-card-header">
        <p className="chess-eyebrow">Chess.com</p>
        <h2 id="chess-title">Player ratings</h2>
        <p className="chess-username">@{username}</p>
      </header>

      {error ? (
        <p className="chess-message" role="alert">{error}</p>
      ) : ratings ? (
        <dl className="chess-ratings">
          {timeControls.map(({ key, label }) => {
            const rating = ratings[key];
            return (
              <div className="chess-rating" key={key}>
                <dt>{label}</dt>
                <dd>{rating === null ? "—" : rating.toLocaleString()}</dd>
              </div>
            );
          })}
        </dl>
      ) : (
        <p className="chess-message" role="status">Loading player ratings…</p>
      )}
    </section>
  );
}

export default ChessModule;
