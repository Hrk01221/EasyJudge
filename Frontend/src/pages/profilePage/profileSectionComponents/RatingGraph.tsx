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
import { RANKS } from "../../../constants/ranks";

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

export function RatingGraph({ history }: { history: RatingChange[] }) {
  if (!history.length) {
    return <p className="text-sm text-gray-500">No rated contests yet.</p>;
  }

  const data = [...history].sort((a, b) => a.time - b.time);
  const ratings = data.map((h) => h.newRating);

  const min = Math.max(0, Math.floor((Math.min(...ratings) - 200) / 100) * 100);
  const max = Math.ceil((Math.max(...ratings) + 200) / 100) * 100;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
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
            padding={{ left: 12, right: 12 }}
            tick={{ fontSize: 12 }}
            tickFormatter={(t) =>
              new Date(t).toLocaleDateString("en-GB", {
                month: "short",
                year: "numeric",
              })
            }
          />
          <YAxis
            domain={[min, max]}
            allowDataOverflow
            tick={{ fontSize: 12 }}
            width={44}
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
                r={4}
                fill={rankOf(payload.newRating).color}
              />
            )}
            activeDot={{ r: 6, fill: "#111827" }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="mb-3 flex flex-wrap justify-end gap-x-3 text-xs text-gray-800">
        <span>Max: {Math.max(...ratings)}</span>
        <span>Contests: {data.length}</span>
      </div>
    </div>
  );
}
