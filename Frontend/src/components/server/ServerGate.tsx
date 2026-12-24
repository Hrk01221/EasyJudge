import { useEffect, useState, type ReactNode } from "react";
import PageLoader from "../../routes/PageLoader";
import BugGame from "./BugGame";
import Maintenance from "./Maintenance";

const TIMEOUT_SECONDS = 90;

// the backend's "/" route
const HEALTH = new URL(
  "/",
  import.meta.env.VITE_API_URL ?? "http://localhost:8000",
).href;

const ServerGate = ({ children }: { children: ReactNode }) => {
  const [ready, setReady] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [played, setPlayed] = useState(false);
  const [entered, setEntered] = useState(false);

  const TIPS = [
    "Read the constraints first. They often hint at the solution.",
    "Stuck? Try small cases by hand and look for a pattern.",
    "Wrong answer? Check n = 1 and integer overflow.",
    "Every red verdict is one step closer to AC.",
  ];

  useEffect(() => {
    let stopped = false;
    let retry: ReturnType<typeof setTimeout>;

    const ping = async () => {
      try {
        const res = await fetch(HEALTH, {
          cache: "no-store",
          signal: AbortSignal.timeout(10000),
        });
        if (res.ok) {
          if (!stopped) setReady(true);
          return;
        }
      } catch {
        // still asleep
      }
      if (!stopped) retry = setTimeout(ping, 3000);
    };

    ping();
    return () => {
      stopped = true;
      clearTimeout(retry);
    };
  }, []);

  useEffect(() => {
    if (ready) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ready]);

  // don't pull someone out of a game without asking
  if (ready && (!played || entered)) return children;
  if (seconds < 2 && !ready) return <PageLoader />;
  if (seconds >= TIMEOUT_SECONDS && !ready) return <Maintenance />;

  // an estimate: fills over about a minute and waits at 95%
  const progress = ready ? 100 : Math.min(95, (seconds / 60) * 100);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center">
        <h1 className="font-tektur text-3xl font-bold tracking-wide">
          <span className="text-logoleft">Easy</span>
          <span className="text-logoright">Judge</span>
        </h1>
        <p className="mt-4 text-lg font-semibold text-gray-900">
          👋 Welcome, glad you're here!
        </p>
        <p role="status" className="mt-1 text-sm text-gray-500">
          {ready
            ? "All set. Come on in."
            : "Our judge was taking a nap. It'll be up in about a minute."}
        </p>

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-gray-100">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${ready ? "bg-green-500" : "bg-red-500"}`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <BugGame onPlay={() => setPlayed(true)} />

        {ready ? (
          <button
            type="button"
            onClick={() => setEntered(true)}
            className="mt-6 w-full cursor-pointer rounded-lg bg-red-500 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Enter EasyJudge
          </button>
        ) : (
          <p className="mt-6 border-t border-gray-100 pt-4 text-xs text-gray-500">
            💡 {TIPS[Math.floor(seconds / 8) % TIPS.length]}
          </p>
        )}
      </div>
    </div>
  );
};

export default ServerGate;
