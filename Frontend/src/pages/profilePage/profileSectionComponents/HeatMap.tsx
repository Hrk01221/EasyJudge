import { useEffect, useRef } from "react";

type Day = { date: string; count: number };

const color = (n: number) =>
  n === 0
    ? "bg-gray-100"
    : n < 3
      ? "bg-orange-200"
      : n < 6
        ? "bg-orange-400"
        : n < 10
          ? "bg-orange-600"
          : "bg-orange-800";

const Heatmap = ({ data }: { data: Day[] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // start scrolled to the latest week
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  const counts = new Map(data.map((d) => [d.date, d.count]));

  const today = new Date(
    new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" }),
  );
  const day = new Date(today);
  day.setUTCDate(day.getUTCDate() - 52 * 7 - day.getUTCDay());

  const days: Day[] = [];
  while (day <= today) {
    const date = day.toISOString().slice(0, 10);
    days.push({ date, count: counts.get(date) ?? 0 });
    day.setUTCDate(day.getUTCDate() + 1);
  }

  const total = days.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="w-full min-w-0 rounded-lg border border-gray-200 bg-white p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <p className="text-sm font-bold">Activity</p>
        <p className="text-xs text-gray-500">{total} submissions in the last year</p>
      </div>

      <div ref={scrollRef} className="mt-4 overflow-x-auto pb-2">
        <div className="mx-auto grid w-max grid-flow-col grid-rows-7 gap-0.75 sm:gap-1">
          {days.map((d) => (
            <div
              key={d.date}
              title={`${d.date}: ${d.count} submissions`}
              className={`h-2.5 w-2.5 rounded-xs sm:h-3 sm:w-3 ${color(d.count)}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Heatmap;