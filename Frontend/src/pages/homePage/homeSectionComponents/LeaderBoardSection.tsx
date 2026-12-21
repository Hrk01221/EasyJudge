import { useState } from "react";
import LeaderboardTable from "./LeaderBoardTable";
import { LuArrowUpRight } from "react-icons/lu";
import { Link } from "react-router-dom";

const toprankers = [
  {
    handle: "CodeNinja",
    country: "US",
    rank: 1,
    rating: 2450,
    change: 32,
    solved: 1240,
  },
  {
    handle: "Arjun_07",
    country: "IN",
    rank: 2,
    rating: 2380,
    change: 18,
    solved: 1105,
  },
  {
    handle: "hrk_dev",
    country: "BD",
    rank: 3,
    rating: 2315,
    change: 45,
    solved: 986,
  },
  {
    handle: "daniel_k",
    country: "KR",
    rank: 4,
    rating: 2250,
    change: -12,
    solved: 920,
  },
  {
    handle: "OliverCP",
    country: "GB",
    rank: 5,
    rating: 2190,
    change: 24,
    solved: 875,
  },
  {
    handle: "Kenji_01",
    country: "JP",
    rank: 6,
    rating: 2135,
    change: 8,
    solved: 812,
  },
  {
    handle: "LucasCode",
    country: "BR",
    rank: 7,
    rating: 2070,
    change: -5,
    solved: 765,
  },
  {
    handle: "Rohan_Pro",
    country: "IN",
    rank: 8,
    rating: 2010,
    change: 15,
    solved: 720,
  },
];
const monthlyRankers = [
  {
    handle: "ByteMaster",
    country: "US",
    rank: 1,
    rating: 2180,
    change: 125,
    solved: 142,
  },
  {
    handle: "Hridoy_CP",
    country: "BD",
    rank: 2,
    rating: 2145,
    change: 110,
    solved: 128,
  },
  {
    handle: "CodeArjun",
    country: "IN",
    rank: 3,
    rating: 2090,
    change: 95,
    solved: 116,
  },
  {
    handle: "KimCoder",
    country: "KR",
    rank: 4,
    rating: 2050,
    change: 82,
    solved: 103,
  },
  {
    handle: "LucasDev",
    country: "BR",
    rank: 5,
    rating: 1995,
    change: 76,
    solved: 97,
  },
  {
    handle: "Oliver_17",
    country: "GB",
    rank: 6,
    rating: 1960,
    change: 68,
    solved: 89,
  },
  {
    handle: "RohanX",
    country: "IN",
    rank: 7,
    rating: 1925,
    change: 54,
    solved: 82,
  },
  {
    handle: "AhmedPro",
    country: "EG",
    rank: 8,
    rating: 1890,
    change: 42,
    solved: 75,
  },
];
const LeaderBoardSection = () => {
  const [showTopPerformers, setShowTopPerformers] = useState(false);
  return (
    <>
      <div className="container mx-auto px-6 lg:px-10 mt-10">
        <div className="h-[0.5px] bg-linear-to-r from-gray-500 to-transparent" />
      </div>
      <div className="container mx-auto px-6 lg:px-10 mt-10 space-y-8">
        <div className="w-full items-center text-center font-sans flex flex-col gap-2 animate-fade-in">
          <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
            LeaderBoard
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-gray-900">
            Overall top performers & this months top performers
          </span>
          <span className="text-sm sm:text-base text-gray-500 max-w-lg">
            Solve more. Compete harder. Earn your place among the best problem
            solvers in the EasyJudge community.
          </span>
        </div>
        {showTopPerformers ? (
          <LeaderboardTable rows={toprankers} />
        ) : (
          <LeaderboardTable rows={monthlyRankers} />
        )}
        <div className="flex gap-8 text-sm justify-center animate-fade-in animation-delay-200">
          <button
            onClick={() => setShowTopPerformers((prev) => !prev)}
            className="cursor-pointer text-red-500 font-bold border-b border-white hover:border-logoright transition-all duration-300 ease-in-out"
          >
            Show {showTopPerformers ? "monthly" : "top"} ranks
          </button>
          <Link
            to={"/rank"}
            className="cursor-pointer flex items-center px-4 py-1 text-gray-500 border border-gray-500 rounded-sm hover:scale-105 transition-all duration-300 ease-in-out"
          >
            <span>see full ranks</span>
            <LuArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </>
  );
};

export default LeaderBoardSection;
