import { TbArrowsCross } from "react-icons/tb";
import SearchFilterSection from "./problemSectionComponents/SearchFilterSection";
import ProblemTable from "./problemSectionComponents/ProblemTable";
import ProblemTableMobile from "./problemSectionComponents/ProblemTableMobile";
import YourProgressCard from "./problemSectionComponents/YourProgressCard";
import ProblemOfTheDay from "./problemSectionComponents/ProblemOfTheDay";
import PopularTopics from "./problemSectionComponents/PopularTopics";
import { RiMedalLine } from "react-icons/ri";

const upcomingContest = {
  type: "Rated · Div. 2",
  title: "EasyJudge Round #1",
  startTime: new Date("2026-12-31T20:50:00+06:00"),
  duration: "2h",
  problems: "6",
  min_rating: "2100",
  registered: "1,269",
};

const Problemset = () => {
  const getStartsIn = (startTime: Date) => {
    const diff = Math.max(0, startTime.getTime() - Date.now());

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    return `${days}d ${hours}h ${minutes}m`;
  };

  const contest = {
    startTime: new Date("2026-12-31T20:50:00+06:00"),
  };

  const starts_in = getStartsIn(contest.startTime);

  return (
    <div className="w-full">
      <div className="lg:bg-black/95 lg:text-white lg:pb-8 lg:shadow-xl">
        <section className="container mx-auto px-6 lg:px-10 pt-20 flex flex-col gap-2">
          <span className="text-red-500 font-bold font-display">
            Problemset
          </span>
          <span className="font-bold text-3xl">All Problems</span>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 lg:items-center justify-between">
            <div className="text-sm text-gray-400">
              Practice by topic & difficulty. Every problem is judged against
              hidden tests.
            </div>
            <div className="lg:hidden">
              <YourProgressCard />
            </div>
            <div className="lg:hidden">
              <ProblemOfTheDay />
            </div>
            <div className="flex flex-col lg:flex-row gap-4 text-sm">
              <button className="px-4 py-2 cursor-pointer text-gray-300 border border-gray-300 rounded-sm flex items-center gap-2">
                <TbArrowsCross />
                <span>Random Problem</span>
              </button>
              <button className="px-4 py-2 cursor-pointer bg-red-500 text-white font-bold rounded-sm">
                Submit a Problem
              </button>
            </div>
          </div>
        </section>
      </div>
      <section className="container mx-auto px-6 lg:px-10 flex gap-4">
        <div className="w-full lg:w-[77%]">
          <SearchFilterSection />
          <ProblemTable />
          <ProblemTableMobile />
        </div>
        <div className="w-full lg:w-[23%] h-20 mt-5 hidden lg:flex flex-col gap-4">
          <YourProgressCard />
          <ProblemOfTheDay />
          <PopularTopics />
          <div className="px-4 py-4 border border-dashed rounded-lg flex justify-between items-center">
            <div className="flex items-center gap-2 text-gray-600 font-sans">
              <RiMedalLine />
              <div className="flex flex-col text-sm">
                <span className="font-semibold">{upcomingContest.title}</span>
                <span className="text-[12px]">Starts in {starts_in}</span>
              </div>
            </div>
            <span className="text-red-500 text-[12px] font-bold cursor-pointer">
              Register
            </span>
          </div>
        </div>
      </section>
      <div className="lg:hidden container mx-auto px-6 lg:px-10 mt-5">
        <div className="px-4 py-4 border border-dashed rounded-lg flex justify-between items-center">
          <div className="flex items-center gap-2 text-gray-600 font-sans">
            <RiMedalLine />
            <div className="flex flex-col text-sm">
              <span className="font-semibold">{upcomingContest.title}</span>
              <span className="text-[12px]">Starts in {starts_in}</span>
            </div>
          </div>
          <span className="text-red-500 text-[12px] font-bold cursor-pointer">
            Register
          </span>
        </div>
      </div>
    </div>
  );
};

export default Problemset;
