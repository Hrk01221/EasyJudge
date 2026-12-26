type Day = { date: string; count: number };

const color = (n: number) =>
  n === 0
    ? "bg-gray-100"
    : n < 3
      ? "bg-red-200"
      : n < 6
        ? "bg-red-400"
        : n < 10
          ? "bg-red-600"
          : "bg-red-800";

const Heatmap = ({ data }: { data: Day[] }) => {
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
    <div className="rounded-lg border border-gray-200 bg-white px-4 py-4">
      <div className="flex justify-between items-center">
        <p className="text-sm font-bold">Activity</p>
        <p className="mb-3 text-xs text-gray-500">
          {total} submissions in the last year
        </p>
      </div>
      <div className="overflow-x-auto flex items-center justify-center mt-4">
        <div className="grid w-max grid-flow-col grid-rows-7 gap-1">
          {days.map((d) => (
            <div
              key={d.date}
              title={`${d.date}: ${d.count} submissions`}
              className={`h-3 w-3 rounded-xs ${color(d.count)}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
