import { TbArrowsCross } from "react-icons/tb";
import SearchFilterSection from "./problemSectionComponents/SearchFilterSection";
import ProblemTable from "./problemSectionComponents/ProblemTable";
import ProblemTableMobile from "./problemSectionComponents/ProblemTableMobile";

const Problemset = () => {
  return (
    <div className="w-full">
      <section className="container mx-auto px-6 lg:px-10 pt-20 flex flex-col gap-2">
          <span className="text-red-600 font-bold font-display">Problemset</span>
          <span className="font-bold text-3xl">All Problems</span>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 lg:items-center justify-between">
            <div className="text-sm text-gray-500">Practice by topic & difficulty. Every problem is judged against hidden tests.</div>
            <div className="flex flex-col lg:flex-row gap-4 text-sm">
              <button className="px-4 py-2 cursor-pointer text-gray-800 border border-gray-300 rounded-sm flex items-center gap-2">
                <TbArrowsCross/>
                <span>Random Problem</span>
              </button>
              <button className="px-4 py-2 cursor-pointer bg-red-500 text-white font-bold rounded-sm">Submit a Problem</button>
            </div>
          </div>
      </section>
      <SearchFilterSection/>
      <ProblemTable/>
      <ProblemTableMobile/>
    </div>
  );
};

export default Problemset;
