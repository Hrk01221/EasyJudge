// LeaderboardTable.tsx
export type LeaderboardRow = {
  rank: number;
  handle: string;
  country: string;
  rating: number;
  change: number;
  solved: number;
};

type Props = {
  rows: LeaderboardRow[];
  className?: string;
};

// mobile = shown on phones too; others are hidden below the sm breakpoint
const COLUMNS = [
  { label: "Rank", width: "w-[18%] sm:w-[10%]", align: "", mobile: true },
  { label: "Handle", width: "w-[54%] sm:w-[42%]", align: "", mobile: true },
  { label: "Rating", width: "w-[28%] sm:w-[16%]", align: "text-right", mobile: true },
  { label: "Change", width: "sm:w-[14%]", align: "text-right", mobile: false },
  { label: "Solved", width: "sm:w-[18%]", align: "text-right", mobile: false },
];

const LeaderboardTable = ({ rows, className = "max-w-3xl" }: Props) => (
  <div
    className={`${className} mx-auto bg-white overflow-hidden sm:rounded-2xl sm:border sm:border-gray-200 animate-fade-in animation-delay-100`}
  >
    <div className="overflow-x-auto">
      <div className="max-h-120 overflow-y-auto">
        <table className="w-full sm:min-w-130 table-fixed border-separate border-spacing-0 text-sm">
          <colgroup>
            {COLUMNS.map((c) => (
              <col key={c.label} className={`${c.width} ${c.mobile ? "" : "hidden sm:table-column"}`} />
            ))}
          </colgroup>

          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-gray-500">
              {COLUMNS.map((c) => (
                <th
                  key={c.label}
                  className={`sticky top-0 z-10 bg-gray-50 px-3 h-10 font-semibold border-b border-gray-200 ${c.align} ${
                    c.mobile ? "" : "hidden sm:table-cell"
                  }`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="h-24 text-center text-gray-400">
                  No players yet
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.handle} className="hover:bg-red-50/40 transition-colors">
                  <td className="h-12 px-3 border-b border-gray-100 font-mono text-gray-500">#{r.rank}</td>

                  <td className="h-12 px-3 border-b border-gray-100">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 shrink-0 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold">
                        {r.handle[0]?.toUpperCase()}
                      </span>
                      <span className="truncate font-semibold text-red-600">{r.handle}</span>
                      <span className="hidden min-[400px]:inline shrink-0 text-[10px] text-gray-500 border border-gray-200 rounded px-1">
                        {r.country}
                      </span>
                    </div>
                  </td>

                  <td className="h-12 px-3 border-b border-gray-100 text-right font-bold tabular-nums">{r.rating}</td>

                  <td
                    className={`hidden sm:table-cell h-12 px-3 border-b border-gray-100 text-right font-semibold tabular-nums ${
                      r.change > 0 ? "text-green-600" : r.change < 0 ? "text-red-600" : "text-gray-400"
                    }`}
                  >
                    {r.change > 0 ? "▲" : r.change < 0 ? "▼" : "—"} {Math.abs(r.change)}
                  </td>

                  <td className="hidden sm:table-cell h-12 px-3 border-b border-gray-100 text-right text-gray-600 tabular-nums">
                    {r.solved.toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default LeaderboardTable;