import { getRank } from "../../../../constants/ranks";
import { useProblems } from "../../../../context/ProblemContext";
import { TbFlame, TbFlameFilled } from "react-icons/tb";
import Heatmap from "./HeatMap";
import ProgressByTopic from "./ProgressByTopic";
import VerdictCount from "./VerdictCount";
import HardestProblemSolved from "./HardestProblemSolved";
import { RatingGraph } from "./RatingGraph";
import DifficultyChart from "./DifficultyChart";
import { useUserStatistics } from "../../../../hooks/useUserStatistics";
import { useAuth } from "../../../../context/AuthContext";

const history = [
  {
    contest: "Easy Judge Round #1",
    time: Date.UTC(2024, 9, 5),
    rank: 142,
    oldRating: 0,
    newRating: 750,
  },
  {
    contest: "Easy Judge Round #2",
    time: Date.UTC(2024, 9, 19),
    rank: 98,
    oldRating: 750,
    newRating: 820,
  },
  {
    contest: "Easy Judge Round #3",
    time: Date.UTC(2024, 10, 2),
    rank: 76,
    oldRating: 820,
    newRating: 910,
  },
  {
    contest: "Easy Judge Round #4",
    time: Date.UTC(2024, 10, 16),
    rank: 112,
    oldRating: 910,
    newRating: 860,
  },
  {
    contest: "Easy Judge Round #5",
    time: Date.UTC(2024, 11, 1),
    rank: 65,
    oldRating: 860,
    newRating: 980,
  },
  {
    contest: "Easy Judge Round #6",
    time: Date.UTC(2024, 11, 15),
    rank: 48,
    oldRating: 980,
    newRating: 1080,
  },
  {
    contest: "Easy Judge Round #7",
    time: Date.UTC(2025, 0, 5),
    rank: 82,
    oldRating: 1080,
    newRating: 1020,
  },
  {
    contest: "Easy Judge Round #8",
    time: Date.UTC(2025, 0, 19),
    rank: 39,
    oldRating: 1020,
    newRating: 1150,
  },
  {
    contest: "Easy Judge Round #9",
    time: Date.UTC(2025, 1, 2),
    rank: 28,
    oldRating: 1150,
    newRating: 1270,
  },
  {
    contest: "Easy Judge Round #10",
    time: Date.UTC(2025, 1, 16),
    rank: 54,
    oldRating: 1270,
    newRating: 1210,
  },

  {
    contest: "Easy Judge Round #11",
    time: Date.UTC(2025, 2, 2),
    rank: 31,
    oldRating: 1210,
    newRating: 1340,
  },
  {
    contest: "Easy Judge Round #12",
    time: Date.UTC(2025, 2, 16),
    rank: 19,
    oldRating: 1340,
    newRating: 1460,
  },
  {
    contest: "Easy Judge Round #13",
    time: Date.UTC(2025, 3, 6),
    rank: 42,
    oldRating: 1460,
    newRating: 1390,
  },
  {
    contest: "Easy Judge Round #14",
    time: Date.UTC(2025, 3, 20),
    rank: 16,
    oldRating: 1390,
    newRating: 1530,
  },
  {
    contest: "Easy Judge Round #15",
    time: Date.UTC(2025, 4, 4),
    rank: 12,
    oldRating: 1530,
    newRating: 1650,
  },
  {
    contest: "Easy Judge Round #16",
    time: Date.UTC(2025, 4, 18),
    rank: 35,
    oldRating: 1650,
    newRating: 1580,
  },
  {
    contest: "Easy Judge Round #17",
    time: Date.UTC(2025, 5, 1),
    rank: 21,
    oldRating: 1580,
    newRating: 1710,
  },
  {
    contest: "Easy Judge Round #18",
    time: Date.UTC(2025, 5, 15),
    rank: 9,
    oldRating: 1710,
    newRating: 1850,
  },
  {
    contest: "Easy Judge Round #19",
    time: Date.UTC(2025, 6, 6),
    rank: 27,
    oldRating: 1850,
    newRating: 1780,
  },
  {
    contest: "Easy Judge Round #20",
    time: Date.UTC(2025, 6, 20),
    rank: 14,
    oldRating: 1780,
    newRating: 1920,
  },

  {
    contest: "Easy Judge Round #21",
    time: Date.UTC(2025, 7, 3),
    rank: 18,
    oldRating: 1920,
    newRating: 1870,
  },
  {
    contest: "Easy Judge Round #22",
    time: Date.UTC(2025, 7, 17),
    rank: 8,
    oldRating: 1870,
    newRating: 2010,
  },
  {
    contest: "Easy Judge Round #23",
    time: Date.UTC(2025, 8, 7),
    rank: 25,
    oldRating: 2010,
    newRating: 1940,
  },
  {
    contest: "Easy Judge Round #24",
    time: Date.UTC(2025, 8, 21),
    rank: 11,
    oldRating: 1940,
    newRating: 2080,
  },
  {
    contest: "Easy Judge Round #25",
    time: Date.UTC(2025, 9, 5),
    rank: 6,
    oldRating: 2080,
    newRating: 2200,
  },
  {
    contest: "Easy Judge Round #26",
    time: Date.UTC(2025, 9, 19),
    rank: 19,
    oldRating: 2200,
    newRating: 2130,
  },
  {
    contest: "Easy Judge Round #27",
    time: Date.UTC(2025, 10, 2),
    rank: 13,
    oldRating: 2130,
    newRating: 2250,
  },
  {
    contest: "Easy Judge Round #28",
    time: Date.UTC(2025, 10, 16),
    rank: 4,
    oldRating: 2250,
    newRating: 2380,
  },
  {
    contest: "Easy Judge Round #29",
    time: Date.UTC(2025, 11, 7),
    rank: 16,
    oldRating: 2380,
    newRating: 2290,
  },
  {
    contest: "Easy Judge Round #30",
    time: Date.UTC(2025, 11, 21),
    rank: 9,
    oldRating: 2290,
    newRating: 2400,
  },

  {
    contest: "Easy Judge Round #31",
    time: Date.UTC(2026, 0, 4),
    rank: 22,
    oldRating: 2400,
    newRating: 2320,
  },
  {
    contest: "Easy Judge Round #32",
    time: Date.UTC(2026, 0, 18),
    rank: 14,
    oldRating: 2320,
    newRating: 2370,
  },
  {
    contest: "Easy Judge Round #33",
    time: Date.UTC(2026, 1, 1),
    rank: 31,
    oldRating: 2370,
    newRating: 2240,
  },
  {
    contest: "Easy Judge Round #34",
    time: Date.UTC(2026, 1, 15),
    rank: 18,
    oldRating: 2240,
    newRating: 2300,
  },
  {
    contest: "Easy Judge Round #35",
    time: Date.UTC(2026, 2, 1),
    rank: 27,
    oldRating: 2300,
    newRating: 2190,
  },
  {
    contest: "Easy Judge Round #36",
    time: Date.UTC(2026, 2, 15),
    rank: 12,
    oldRating: 2190,
    newRating: 2260,
  },
  {
    contest: "Easy Judge Round #37",
    time: Date.UTC(2026, 3, 5),
    rank: 35,
    oldRating: 2260,
    newRating: 2110,
  },
  {
    contest: "Easy Judge Round #38",
    time: Date.UTC(2026, 3, 19),
    rank: 21,
    oldRating: 2110,
    newRating: 2180,
  },
  {
    contest: "Easy Judge Round #39",
    time: Date.UTC(2026, 4, 3),
    rank: 29,
    oldRating: 2180,
    newRating: 2050,
  },
  {
    contest: "Easy Judge Round #40",
    time: Date.UTC(2026, 4, 17),
    rank: 16,
    oldRating: 2050,
    newRating: 2120,
  },

  {
    contest: "Easy Judge Round #41",
    time: Date.UTC(2026, 5, 7),
    rank: 38,
    oldRating: 2120,
    newRating: 1980,
  },
  {
    contest: "Easy Judge Round #42",
    time: Date.UTC(2026, 5, 21),
    rank: 25,
    oldRating: 1980,
    newRating: 2040,
  },
  {
    contest: "Easy Judge Round #43",
    time: Date.UTC(2026, 6, 5),
    rank: 41,
    oldRating: 2040,
    newRating: 1900,
  },
  {
    contest: "Easy Judge Round #44",
    time: Date.UTC(2026, 6, 19),
    rank: 19,
    oldRating: 1900,
    newRating: 1970,
  },
  {
    contest: "Easy Judge Round #45",
    time: Date.UTC(2026, 7, 2),
    rank: 32,
    oldRating: 1970,
    newRating: 1880,
  },
  {
    contest: "Easy Judge Round #46",
    time: Date.UTC(2026, 7, 16),
    rank: 23,
    oldRating: 1880,
    newRating: 1930,
  },
  {
    contest: "Easy Judge Round #47",
    time: Date.UTC(2026, 8, 6),
    rank: 45,
    oldRating: 1930,
    newRating: 1840,
  },
  {
    contest: "Easy Judge Round #48",
    time: Date.UTC(2026, 8, 20),
    rank: 28,
    oldRating: 1840,
    newRating: 1890,
  },
  {
    contest: "Easy Judge Round #49",
    time: Date.UTC(2026, 9, 4),
    rank: 37,
    oldRating: 1890,
    newRating: 1810,
  },
  {
    contest: "Easy Judge Round #50",
    time: Date.UTC(2026, 9, 18),
    rank: 24,
    oldRating: 1810,
    newRating: 1800,
  },
];
export const streakData = [
  { date: "2025-12-27", count: 0 },
  { date: "2025-12-28", count: 3 },
  { date: "2025-12-29", count: 7 },
  { date: "2025-12-30", count: 0 },
  { date: "2025-12-31", count: 2 },
  { date: "2026-01-01", count: 5 },
  { date: "2026-01-02", count: 0 },
  { date: "2026-01-03", count: 1 },
  { date: "2026-01-04", count: 9 },
  { date: "2026-01-05", count: 0 },
  { date: "2026-01-06", count: 4 },
  { date: "2026-01-07", count: 12 },
  { date: "2026-01-08", count: 0 },
  { date: "2026-01-09", count: 2 },
  { date: "2026-01-10", count: 6 },
  { date: "2026-01-11", count: 0 },
  { date: "2026-01-12", count: 3 },
  { date: "2026-01-13", count: 8 },
  { date: "2026-01-14", count: 1 },
  { date: "2026-01-15", count: 0 },
  { date: "2026-01-16", count: 5 },
  { date: "2026-01-17", count: 10 },
  { date: "2026-01-18", count: 0 },
  { date: "2026-01-19", count: 2 },
  { date: "2026-01-20", count: 4 },
  { date: "2026-01-21", count: 0 },
  { date: "2026-01-22", count: 7 },
  { date: "2026-01-23", count: 3 },
  { date: "2026-01-24", count: 0 },
  { date: "2026-01-25", count: 11 },
  { date: "2026-01-26", count: 2 },
  { date: "2026-01-27", count: 0 },
  { date: "2026-01-28", count: 6 },
  { date: "2026-01-29", count: 1 },
  { date: "2026-01-30", count: 0 },
  { date: "2026-01-31", count: 4 },
  { date: "2026-02-01", count: 9 },
  { date: "2026-02-02", count: 0 },
  { date: "2026-02-03", count: 3 },
  { date: "2026-02-04", count: 12 },
  { date: "2026-02-05", count: 0 },
  { date: "2026-02-06", count: 5 },
  { date: "2026-02-07", count: 2 },
  { date: "2026-02-08", count: 0 },
  { date: "2026-02-09", count: 8 },
  { date: "2026-02-10", count: 4 },
  { date: "2026-02-11", count: 0 },
  { date: "2026-02-12", count: 1 },
  { date: "2026-02-13", count: 6 },
  { date: "2026-02-14", count: 0 },
  { date: "2026-02-15", count: 3 },
  { date: "2026-02-16", count: 10 },
  { date: "2026-02-17", count: 0 },
  { date: "2026-02-18", count: 7 },
  { date: "2026-02-19", count: 2 },
  { date: "2026-02-20", count: 0 },
  { date: "2026-02-21", count: 5 },
  { date: "2026-02-22", count: 11 },
  { date: "2026-02-23", count: 0 },
  { date: "2026-02-24", count: 4 },
  { date: "2026-02-25", count: 1 },
  { date: "2026-02-26", count: 0 },
  { date: "2026-02-27", count: 8 },
  { date: "2026-02-28", count: 3 },
  { date: "2026-03-01", count: 0 },
  { date: "2026-03-02", count: 6 },
  { date: "2026-03-03", count: 2 },
  { date: "2026-03-04", count: 0 },
  { date: "2026-03-05", count: 9 },
  { date: "2026-03-06", count: 4 },
  { date: "2026-03-07", count: 0 },
  { date: "2026-03-08", count: 12 },
  // ... continue the same pattern for the remaining dates
];

const RankCard = ({
  rating,
  max_rating,
  best_rank,
}: {
  rating: number;
  max_rating: number;
  best_rank: number;
}) => {
  const rankinfo = getRank(rating);
  return (
    <div className="border border-gray-300 px-4 py-4 rounded-sm flex flex-col gap-2">
      <span className="text-gray-500 text-xs">Contest rating</span>
      {rating === 0 ? (
        <span className="font-bold text-xl">Unrated</span>
      ) : (
        <div className="flex items-center gap-2">
          <span className={`font-bold text-xl ${rankinfo.color}`}>
            {rating}
          </span>
          [<span className={`text-lg ${rankinfo.color}`}>{rankinfo.name}</span>]
        </div>
      )}
      <div className="h-px bg-gray-200 w-full" />
      {rating != 0 ? (
        <span className="text-gray-500 text-xs">
          Max <span className="text-black">{max_rating}</span> · best rank{" "}
          <span className="text-black">{best_rank}</span>
        </span>
      ) : (
        <span className="text-gray-500 text-xs text-wrap">
          Participate in a contest to increase your rating!
        </span>
      )}
    </div>
  );
};
const SolveCard = ({
  solved_by_difficulty,
}: {
  solved_by_difficulty: number[];
}) => {
  const { difficultyCounts } = useProblems();
  const total_solves =
    solved_by_difficulty[0] + solved_by_difficulty[1] + solved_by_difficulty[2];
  // it depends on the count from problem provider
  const total =
    difficultyCounts.easy + difficultyCounts.medium + difficultyCounts.hard;
  return (
    <div className="border border-gray-300 px-4 py-4 rounded-sm flex flex-col gap-2">
      <span className="text-gray-500 text-xs">Problem Solved</span>
      <span className="text-xs text-gray-500">
        <span className="text-lg font-bold text-black">{total_solves}</span> /{" "}
        {total}
      </span>
      <div className="h-1.5 w-full bg-gray-200 rounded-lg overflow-hidden">
        <div className="flex h-full">
          <div
            className="h-full bg-green-500"
            style={{
              width: `${(solved_by_difficulty[0] / difficultyCounts.easy) * 100}%`,
            }}
          />
          <div
            className="h-full bg-orange-500"
            style={{
              width: `${(solved_by_difficulty[1] / difficultyCounts.medium) * 100}%`,
            }}
          />
          <div
            className="h-full bg-red-500"
            style={{
              width: `${(solved_by_difficulty[2] / difficultyCounts.hard) * 100}%`,
            }}
          />
        </div>
      </div>
      <div className="flex items-center text-xs text-gray-500 gap-2 mt-1">
        <span>Easy {solved_by_difficulty[0]}</span>·
        <span>Medium {solved_by_difficulty[1]}</span>·
        <span>Hard {solved_by_difficulty[2]}</span>
      </div>
    </div>
  );
};
const StreakCard = ({
  streak,
  best_streak,
}: {
  streak: number;
  best_streak: number;
}) => {
  const tmp = [0, 0, 0, 0, 0, 0, 0];
  return (
    <div className="border border-gray-300 px-4 py-4 rounded-sm flex flex-col gap-4">
      <div className="text-gray-500 text-xs flex justify-between items-center">
        <span>
          Solve streak{" "}
          <span className="text-red-500 font-bold text-sm ">{streak}</span> days
        </span>
        <span>
          best{" "}
          <span className="text-red-500 font-bold text-sm">{best_streak}</span>
        </span>
      </div>
      <div className="h-px bg-gray-200 w-full" />
      {streak > 0 ? (
        <div className="flex justify-evenly">
          {tmp.map((_, ind) => (
            <div
              key={ind}
              className={`px-2 py-2 rounded-full ${ind < streak ? "bg-black/90 text-red-500" : "bg-black/90 text-white"}`}
            >
              {ind >= streak ? <TbFlame /> : <TbFlameFilled />}
            </div>
          ))}
        </div>
      ):(
        <div className="text-xs flex flex-wrap text-gray-600 h-full justify-center items-center">Solve some problems to increase your streak!</div>
      )}
      
    </div>
  );
};

const OverviewSection = () => {
  const { user } = useAuth();
  const { data: userStatistics } = useUserStatistics(user?.id);
  const rating = userStatistics?.rating || 0;
  const max_rating = userStatistics?.max_rating || 0;
  const best_rank = userStatistics?.best_rank || 0;
  const solved_by_difficulty = [
    userStatistics?.easy_solved || 0,
    userStatistics?.medium_solved || 0,
    userStatistics?.hard_solved || 0,
  ];
  const streak = userStatistics?.current_streak || 0;
  const best_streak = userStatistics?.max_streak || 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <RankCard
          rating={rating}
          max_rating={max_rating}
          best_rank={best_rank}
        />
        <SolveCard solved_by_difficulty={solved_by_difficulty} />
        <StreakCard streak={streak} best_streak={best_streak} />
      </div>

      <RatingGraph history={history} />
      <Heatmap data={streakData} />
      <DifficultyChart />
      <ProgressByTopic />
      <div className="grid lg:grid-cols-2 gap-4 lg:gap-8">
        <VerdictCount />
        <HardestProblemSolved />
      </div>
    </div>
  );
};

export default OverviewSection;
