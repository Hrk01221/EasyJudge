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

      <RatingGraph/>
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
