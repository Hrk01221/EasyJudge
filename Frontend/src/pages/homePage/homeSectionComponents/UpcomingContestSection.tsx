import { useEffect, useState } from "react";
import { LuCalendar, LuClock, LuBell, LuArrowRight } from "react-icons/lu";
import { AiOutlineRedo } from "react-icons/ai";
import { Link } from "react-router-dom";

const upcomingContest = {
  type: "Rated · Div. 2",
  title: "EasyJudge Round #1",
  startTime: new Date("2026-12-31T20:50:00+06:00"),
  duration: "2h",
  problems: "6",
  min_rating: "2100",
  registered: "1,269",
};

const nextThreeContest = [
  {
    name: "EasyJudge Round #2",
    startTime: new Date("2027-02-25T20:50:00+06:00"),
    duration: "2h",
    rated: true,
  },
  {
    name: "EasyJudge Round #3",
    startTime: new Date("2027-02-26T20:00:00+06:00"),
    duration: "2h",
    rated: false,
  },
  {
    name: "EJ Global Round #1",
    startTime: new Date("2027-03-12T19:00:00+06:00"),
    duration: "2h",
    rated: true,
  },
];

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeLeft = (target: Date): TimeLeft => {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const fmtTime = (d: Date) =>
  d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const UpcomingContestSection = () => {
  // start with the real value so the boxes don't show 00 for the first second
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(upcomingContest.startTime),
  );

  useEffect(() => {
    const timer = setInterval(
      () => setTimeLeft(getTimeLeft(upcomingContest.startTime)),
      1000,
    );
    return () => clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: "days" },
    { value: timeLeft.hours, label: "hours" },
    { value: timeLeft.minutes, label: "min" },
    { value: timeLeft.seconds, label: "sec" },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-10 mt-16 sm:mt-20 flex flex-col items-center">
      <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
        Contests
      </span>
      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 text-center">
        Upcoming Contests
      </h2>
      <p className="mt-1 text-gray-500 text-sm text-center">
        Register early. Ratings update right after each round.
      </p>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 mt-8 gap-6 lg:gap-8">
        {/* ---------- featured contest ---------- */}
        <div className="w-full border border-gray-700 bg-black/90 p-4 sm:p-6 space-y-5 rounded-2xl">
          <div className="flex justify-between items-center gap-3 text-[12px]">
            <span className="bg-red-500 px-2.5 py-1 rounded-xl text-white font-display">
              Next Up
            </span>
            <span className="text-gray-400 font-bold">
              {upcomingContest.type}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <div className="text-lg sm:text-xl text-white font-bold font-display">
              {upcomingContest.title}
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-gray-400 text-[12px] items-center">
              <span className="flex items-center gap-1">
                <LuCalendar />
                {upcomingContest.startTime.toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}{" "}
                · {fmtTime(upcomingContest.startTime)}
              </span>
              <span className="flex items-center gap-1">
                <LuClock />
                {upcomingContest.duration}
              </span>
            </div>
          </div>

          {/* countdown: 4 equal columns that shrink to fit any width */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 text-white">
            {units.map((u) => (
              <div
                key={u.label}
                className="bg-gray-600/25 flex flex-col justify-center items-center rounded-xl h-16 sm:h-20"
              >
                <span className="font-bold font-mono text-xl sm:text-2xl tabular-nums">
                  {String(u.value).padStart(2, "0")}
                </span>
                <span className="text-[11px] sm:text-xs text-gray-400">
                  {u.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[12px] text-gray-200">
            <span className="bg-gray-600/25 px-3 py-1 rounded-2xl">
              {upcomingContest.problems} problems
            </span>
            <span className="bg-gray-600/25 px-3 py-1 rounded-2xl">
              For rating &lt; {upcomingContest.min_rating}
            </span>
            <span className="bg-gray-600/25 px-3 py-1 rounded-2xl">
              {upcomingContest.registered} registered
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 text-white pt-1">
            <button
              type="button"
              className="flex-1 py-2.5 bg-red-500 rounded-lg font-semibold cursor-pointer hover:bg-red-600 transition-colors"
            >
              Register
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 border px-4 py-2.5 border-white/60 rounded-lg cursor-pointer hover:bg-white hover:text-black transition-all duration-200 ease-in-out"
            >
              <LuBell />
              <span>Remind Me</span>
            </button>
          </div>
        </div>
        
        <div className="lg:hidden text-base text-gray-500">next contests</div>
        {/* ---------- next contests ---------- */}
        <div className="flex flex-col text-white gap-3 sm:gap-4">
          {nextThreeContest.map((contest, index) => (
            <div
              key={contest.name}
              className="bg-black/90 p-3 rounded-xl flex items-center justify-between gap-3"
            >
              <div className="flex gap-3 items-center min-w-0">
                <span
                  className={`w-12 h-12 shrink-0 flex flex-col justify-center items-center text-[12px] font-display ${
                    index > 1
                      ? "text-green-700 bg-green-200"
                      : "text-red-600 bg-red-200"
                  } rounded-xl font-bold leading-tight`}
                >
                  <span>
                    {contest.startTime.toLocaleDateString("en-US", {
                      month: "short",
                    })}
                  </span>
                  <span className="text-sm">{contest.startTime.getDate()}</span>
                </span>

                <div className="flex flex-col min-w-0 font-sans">
                  <span className="font-semibold truncate">{contest.name}</span>
                  <span className="text-[12px] text-gray-300">
                    {fmtTime(contest.startTime)} · {contest.duration} ·{" "}
                    {contest.rated ? "Rated" : "Unrated"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="shrink-0 px-3 py-1.5 border border-gray-400 rounded-md text-[12px] text-gray-200 cursor-pointer hover:bg-white hover:text-black transition-colors"
              >
                Register
              </button>
            </div>
          ))}

          <Link
            to="/contest?virtual=1"
            className="p-3 sm:py-4 border border-dashed border-black/40 text-gray-700 flex items-center justify-between gap-2 rounded-xl hover:border-black/70 transition-colors"
          >
            <span className="flex items-center gap-2 text-sm min-w-0">
              <AiOutlineRedo className="shrink-0" />
              <span>Missed one? Solve past rounds in virtual mode</span>
            </span>
            <LuArrowRight className="shrink-0" />
          </Link>

          <Link
            to="/contest"
            className="self-center lg:self-end text-gray-900 text-sm mt-5"
          >
            <span className="flex items-center gap-1 border-b border-transparent hover:border-gray-900 transition-all duration-200 ease-linear">
              <span>View all contests</span>
              <LuArrowRight />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UpcomingContestSection;
