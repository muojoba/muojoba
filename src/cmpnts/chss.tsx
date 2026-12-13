import { useEffect, useState } from "react";
import "../styl/chss.css";

interface ChessPlayerProfile {
  username: string;
  name?: string;
  url?: string;
}

interface ChessModuleProps {
  username: string;
}

async function getPlayerProfile(
  username: string,
  signal: AbortSignal,
): Promise<ChessPlayerProfile> {
  const res = await fetch(`https://api.chess.com/pub/player/${username}`, {
    signal,
    headers: {
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);

  const data: unknown = await res.json();
  if (!data || typeof data !== "object") {
    throw new Error("Chess.com returned an invalid player profile.");
  }
  const profileData = data as Record<string, unknown>;
  if (typeof profileData.username !== "string") {
    throw new Error("Chess.com returned an invalid player profile.");
  }

  return {
    username: profileData.username,
    ...(typeof profileData.name === "string" ? { name: profileData.name } : {}),
    ...(typeof profileData.url === "string" ? { url: profileData.url } : {}),
  };
}

function ChessModule({ username }: ChessModuleProps) {
  const [profile, setProfile] = useState<ChessPlayerProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setProfile(null);
    setError(null);

    getPlayerProfile(username, controller.signal)
      .then(setProfile)
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return;
        setError(cause instanceof Error ? cause.message : "Unable to load Chess.com profile.");
      });

    return () => controller.abort();
  }, [username]);

  return (
    <section className="chess-card" aria-label="Chess.com profile">
      {error ? (
        <p role="alert">{error}</p>
      ) : profile ? (
        <div>
          <h2>{profile.name ?? profile.username}</h2>
          {profile.url ? (
            <a href={profile.url} target="_blank" rel="noreferrer">
              View Chess.com profile
            </a>
          ) : (
            <p>@{profile.username}</p>
          )}
        </div>
      ) : (
        <p role="status">Loading Chess.com profile...</p>
      )}
    </section>
  );
}

export default ChessModule;
