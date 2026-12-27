
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { getRank } from "../../../../constants/ranks";

const difficultyData = [
  { rating: "800", solved: 12 },
  { rating: "900", solved: 4 },
  { rating: "1000", solved: 0 },
  { rating: "1100", solved: 2 },
  { rating: "1200", solved: 2 },
  { rating: "1300", solved: 3 },
  { rating: "1400", solved: 0 },
  { rating: "1500", solved: 0 },
  { rating: "1600", solved: 1 },
  { rating: "1700", solved: 0 },
  { rating: "1800", solved: 0 },
  { rating: "1900", solved: 2 },
  { rating: "2000", solved: 0 },
  { rating: "2100", solved: 7 },
  { rating: "2200", solved: 0 },
  { rating: "2300", solved: 0 },
  { rating: "2400", solved: 0 },
  { rating: "2500", solved: 0 },
];

const getRatingColor = (rating: number) => {
  const rank = getRank(rating);
  return rank.color.match(/#[0-9A-Fa-f]{6}/)?.[0] ?? "#9CA3AF";
};


const DifficultyChart = () => {
  return (
    <div className="w-full min-w-0 p-3 sm:p-4 border border-gray-200 rounded-xl">
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <h3 className="font-bold text-sm">
          Problem Difficulty Distribution
        </h3>
        <p className="text-xs text-gray-500">
          Problems solved by rating
        </p>
      </div>

      {/* Horizontal scroll */}
      <div className="w-full overflow-x-auto">
        <div className="h-56 min-w-162.5 sm:min-w-0 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={difficultyData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
              barCategoryGap="20%"
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="rating"
                tick={{ fontSize: 11 }}
                interval={0}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fontSize: 10 }}
                allowDecimals={false}
                width={35}
                axisLine={false}
                tickLine={false}
              />

              <Bar
                dataKey="solved"
                radius={[4, 4, 0, 0]}
                maxBarSize={30}
              >
                {difficultyData.map((entry) => (
                  <Cell
                    key={entry.rating}
                    fill={getRatingColor(Number(entry.rating))}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};


export default DifficultyChart;
