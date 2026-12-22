import { useState } from "react";
import { useProblems } from "../../../context/ProblemContext";

const ProblemTable = () => {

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

  const changePage = (page: number) => setCurrentPage(page);

  // up to 3 page numbers, never below 1 or above totalPages
  const firstPage = Math.max(1, Math.min(currentPage, totalPages - 2));
  const pageNumbers = Array.from(
    { length: Math.min(3, totalPages) },
    (_, i) => firstPage + i,
  );
  const lastShown = firstPage + pageNumbers.length - 1;

  return (
    <div
      className="hidden lg:block mt-5 scroll-smooth"
    >
      <div className="w-full rounded-xl border border-gray-300 overflow-hidden">
        <table className="w-full table-fixed text-left">
          <colgroup>
            <col className="w-[8%]" />
            <col className="w-[12%]" />
            <col className="w-[50%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
          </colgroup>

          <thead className="text-gray-400 text-[12px] font-display">
            <tr>
              <th className="px-4 py-3">STATUS</th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">PROBLEM</th>
              <th className="px-4 py-3">DIFFICULTY</th>
              <th className="px-4 py-3">ACCEPTANCE</th>
              <th className="px-4 py-3">SOLVED BY</th>
            </tr>
          </thead>

          <tbody>
            {filteredProblems.length === 0 && (
              <tr className="border-t border-gray-200">
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-gray-400">
                  No problems match these filters.
                </td>
              </tr>
            )}
            {currentProblems.map((problem) => {
              const bg =
                problem.difficulty === "Easy"
                  ? "bg-green-500"
                  : problem.difficulty === "Medium"
                    ? "bg-yellow-500"
                    : "bg-red-500";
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

              const total_solves =
                problem.solved >= 1000
                  ? `${(problem.solved / 1000).toFixed(1).replace(/\.0$/, "")}k`
                  : String(problem.solved);

              return (
                <tr
                  key={problem.id}
                  className="border-t border-gray-200 text-sm hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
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
                  </td>

                  <td className="px-4 py-3 text-gray-500 font-mono">
                    {problem.id}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-2">
                      <span className="text-lg font-black font-display">
                        {problem.title}
                      </span>
                      <div className="text-[10px] flex gap-1 flex-wrap">
                        {problem.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 rounded-xl"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 font-bold">
                      <div className={`w-2 h-2 rounded-full ${bg}`} />
                      <span className={`px-2 py-1 rounded-lg text-xs ${color}`}>
                        {problem.rating}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-3 text-gray-800">{acceptanceRate}</td>
                  <td className="px-6 py-3 text-gray-800">{total_solves}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="flex items-center justify-between w-full px-5 py-5 border-t border-gray-300">
          <span className="text-sm text-gray-500">
            Showing {filteredProblems.length === 0 ? 0 : startIndex + 1} -{" "}
            {Math.min(startIndex + problemsPerPage, filteredProblems.length)} of{" "}
            {filteredProblems.length} problems
          </span>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => changePage(currentPage - 1)}
              className="px-3 py-2 border rounded-lg text-sm disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>

            {pageNumbers.map((page) => (
              <button
                key={page}
                onClick={() => changePage(page)}
                className={`w-9 h-9 rounded-lg text-sm cursor-pointer transition-colors ${
                  currentPage === page
                    ? "bg-red-500 text-white"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                {page}
              </button>
            ))}

            {lastShown < totalPages - 1 && (
              <span className="px-1 text-gray-400">...</span>
            )}

            {lastShown < totalPages && (
              <button
                onClick={() => changePage(totalPages)}
                className="w-9 h-9 rounded-lg text-sm cursor-pointer hover:bg-gray-100 text-gray-600"
              >
                {totalPages}
              </button>
            )}

            <button
              disabled={currentPage === totalPages}
              onClick={() => changePage(currentPage + 1)}
              className="px-3 py-2 border rounded-lg text-sm disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemTable;