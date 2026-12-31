import { useEffect, useMemo, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceArea,
  ResponsiveContainer,
  type TooltipContentProps,
} from "recharts";
import { RANKS } from "../../../../constants/ranks";
import { useAuth } from "../../../../context/AuthContext";
import { UseContestHistory } from "../../../../hooks/useContestHistory";

export type RatingChange = {
  contest: string;
  time: number;
  rank: number;
  oldRating: number;
  newRating: number;
};

const hex = (cls: string) => cls.slice(cls.indexOf("#"), -1);

const tiers = Object.values(RANKS).filter((r) => r.name !== "Unrated");

const bands = tiers.map((r, i) => ({
  name: r.name,
  color: hex(r.color),
  from: i === 0 ? 0 : r.min,
  to: tiers[i + 1]?.min ?? Infinity,
}));

const rankOf = (rating: number) => bands.find((b) => rating < b.to)!;

const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`);

const deltaColor = (n: number) =>
  n > 0 ? "#16a34a" : n < 0 ? "#dc2626" : "#6b7280";

function RatingTooltip({
  active,
  payload,
}: Partial<TooltipContentProps<number, string>>) {
  if (!active || !payload?.length) return null;

  const c = payload[0].payload as RatingChange;
  const delta = c.newRating - c.oldRating;
  const tier = rankOf(c.newRating);

  return (
    <div className="rounded-md border border-gray-200 bg-white px-3 py-2 text-[13px] text-gray-900">
      <div>
        <b>{c.newRating}</b>{" "}
        <span style={{ color: deltaColor(delta) }}>({signed(delta)})</span>
      </div>
      <div className="font-bold" style={{ color: tier.color }}>
        {tier.name}
      </div>
      <div>Rank: {c.rank}</div>
      <div className="text-gray-500">{c.contest}</div>
    </div>
  );
}

export function RatingGraph() {
  const { user } = useAuth();
  const {
    data: contestHistory,
    isLoading,
    isError,
  } = UseContestHistory(user?.id);

  const scrollRef = useRef<HTMLDivElement>(null);

  // API rows -> graph points (rated, finished contests only), oldest first
  const data: RatingChange[] = useMemo(
    () =>
      (contestHistory ?? [])
        .flatMap((c) =>
          c.rating_after === null || c.rank === null
            ? []
            : [
                {
                  contest: c.title,
                  time: new Date(c.start_time).getTime(),
                  rank: c.rank,
                  oldRating: c.rating_before ?? c.rating_after,
                  newRating: c.rating_after,
                },
              ],
        )
        .sort((a, b) => a.time - b.time),
    [contestHistory],
  );

  // start scrolled to the latest contest
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [data.length]);

  if (isLoading) {
    return <p className="text-sm text-gray-500">Loading...</p>;
  }

  if (isError) {
    return (
      <p className="text-sm text-red-500">Couldn't load rating history.</p>
    );
  }

  if (!data.length) {
    return <div className="text-sm text-black h-40 sm:h-55 border border-dashed border-gray-300 p-2 sm:p-4 rounded-lg flex justify-center items-center">
      <div className="flex flex-col justify-center items-center">
        <span>No rated contests yet.</span>
        <span className="text-xs lg:text-base font-bold text-red-500">Participate in your first rated contest to climb rating!</span>
      </div>
    </div>;
  }

  const ratings = data.map((h) => h.newRating);

  const min = Math.max(0, Math.floor((Math.min(...ratings) - 200) / 100) * 100);
  const max = Math.ceil((Math.max(...ratings) + 200) / 100) * 100;

  return (
    <div className="w-full min-w-0 rounded-lg border border-gray-200 bg-white p-2 sm:p-4">
      <div ref={scrollRef} className="overflow-x-auto">
        <div className="h-56 sm:h-75" style={{ minWidth: data.length * 48 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
            >
              {bands
                .filter((b) => b.to > min && b.from < max)
                .map((b) => (
                  <ReferenceArea
                    key={b.name}
                    y1={Math.max(b.from, min)}
                    y2={Math.min(b.to, max)}
                    fill={b.color}
                    fillOpacity={0.1}
                  />
                ))}

              <XAxis
                dataKey="time"
                type="number"
                domain={["dataMin", "dataMax"]}
                padding={{ left: 8, right: 8 }}
                tick={{ fontSize: 11 }}
                minTickGap={24}
                tickFormatter={(t) =>
                  new Date(t).toLocaleDateString("en-GB", {
                    month: "short",
                    year: "2-digit",
                  })
                }
              />
              <YAxis
                domain={[min, max]}
                allowDataOverflow
                tick={{ fontSize: 11 }}
                width={36}
              />
              <Tooltip content={<RatingTooltip />} />

              <Line
                dataKey="newRating"
                stroke="#111827"
                strokeWidth={1.5}
                isAnimationActive={false}
                dot={({ key, cx, cy, payload }) => (
                  <circle
                    key={key}
                    cx={cx}
                    cy={cy}
                    r={3.5}
                    fill={rankOf(payload.newRating).color}
                  />
                )}
                activeDot={{ r: 6, fill: "#111827" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap justify-end gap-x-3 text-xs text-gray-800">
        <span>Max: {Math.max(...ratings)}</span>
        <span>Contests: {data.length}</span>
      </div>
    </div>
  );
}