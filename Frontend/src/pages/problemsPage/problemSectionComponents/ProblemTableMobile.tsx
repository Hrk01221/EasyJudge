import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useProblems } from "../../../context/ProblemContext";


const ProblemTableMobile = () => {

  const { filteredProblems, filters } = useProblems();

  const [currentPage, setCurrentPage] = useState(1);

  // go back to page 1 whenever the search, filters or sort change
  const [prevFilters, setPrevFilters] = useState(filters);
  if (filters !== prevFilters) {
    setPrevFilters(filters);
    setCurrentPage(1);
  }

  const problemsPerPage = 10;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProblems.length / problemsPerPage),
  );

  const startIndex = (currentPage - 1) * problemsPerPage;

  const currentProblems = filteredProblems.slice(
    startIndex,
    startIndex + problemsPerPage,
  );
  return (
    <div className="lg:hidden mt-5">
      <div className="flex flex-col border border-gray-300 rounded-sm">
        {filteredProblems.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-gray-400">
            No problems match these filters.
          </p>
        )}
        {currentProblems.map((problem, index) => {
          const color =
            problem.difficulty === "Easy"
              ? "text-green-500"
              : problem.difficulty === "Medium"
                ? "text-yellow-500"
                : "text-red-500";

          const acceptanceRate =
            problem.totalSubmissions > 0
              ? `${((problem.solved / problem.totalSubmissions) * 100).toFixed(1)}%`
              : "—";

          return (
            <div
              key={problem.id}
              className={`flex justify-between items-center px-2 py-4 ${index > 0 ? "border-t border-gray-300" : ""}`}
            >
              <div className="flex gap-4 items-center">
                {problem.status === "Accepted" ? (
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-green-600 text-xs font-semibold leading-none text-green-600">
                    ✓
                  </span>
                ) : problem.status === "Tried" ? (
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-yellow-600 text-xs font-semibold leading-none text-yellow-600">
                    !
                  </span>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
                <div className="flex flex-col">
                  <span className="text-base font-display">
                    {problem.title}
                  </span>
                  <div className="flex items-center flex-wrap text-[9px] gap-2">
                    <span className="text-gray-500">{problem.id}</span>
                    {problem.tags.map((tag, tagind) => {
                      return (
                        <span
                          key={tagind}
                          className="px-2 py-1 rounded-xl bg-gray-100"
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex flex-col text-[14px] items-end">
                <span className={`${color} font-bold`}>{problem.rating}</span>
                <span className="text-gray-400 text-[10px]">
                  {acceptanceRate}
                </span>
              </div>
            </div>
          );
        })}
        <div className="flex items-center justify-between w-full px-5 py-5 border-t border-gray-300">
          <span className="text-sm text-gray-500 text-wrap">
            Showing {filteredProblems.length === 0 ? 0 : startIndex + 1} -{" "}
            {Math.min(startIndex + problemsPerPage, filteredProblems.length)} of{" "}
            {filteredProblems.length} problems
          </span>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="px-3 py-2 border rounded-lg text-sm disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft size={14}/>
            </button>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="px-3 py-2 border rounded-lg text-sm disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight size={14}/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemTableMobile;