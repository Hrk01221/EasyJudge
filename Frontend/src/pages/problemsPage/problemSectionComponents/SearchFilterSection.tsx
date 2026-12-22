import type { SetStateAction } from "react";
import { LuSearch, LuX } from "react-icons/lu";
import CpDropdown from "./CpDropdown";
import CpMultiDropdown from "./CpMultiDropdown";
import { useProblems, type ProblemFilters } from "../../../context/ProblemContext";

const difficulties = [
  { id: 1, name: "All", value: "Any", bg: "none" },
  { id: 2, name: "Easy", value: "Easy", bg: "bg-green-500" },
  { id: 3, name: "Medium", value: "Medium", bg: "bg-orange-500" },
  { id: 4, name: "Hard", value: "Hard", bg: "bg-red-500" },
];
const status = [
  { name: "Any", value: "Any" },
  { name: "Accepted", value: "Accepted" },
  { name: "Tried", value: "Tried" },
  { name: "Not Tried", value: "Not-Tried" },
];
export const tags = [
  { name: "Any", value: "any" },
  { name: "Implementation", value: "implementation" },
  { name: "Math", value: "math" },
  { name: "Greedy", value: "greedy" },
  { name: "Brute Force", value: "brute-force" },
  { name: "Data Structures", value: "data-structures" },
  { name: "Sortings", value: "sortings" },
  { name: "Binary Search", value: "binary-search" },
  { name: "Two Pointers", value: "two-pointers" },
  { name: "Strings", value: "strings" },
  { name: "Dynamic Programming", value: "dynamic-programming" },
  { name: "Graphs", value: "graphs" },
  { name: "Trees", value: "trees" },
  { name: "DFS and BFS", value: "dfs-and-bfs" },
  { name: "Number Theory", value: "number-theory" },
  { name: "Combinatorics", value: "combinatorics" },
  { name: "Geometry", value: "geometry" },
  { name: "Constructive Algorithms", value: "constructive-algorithms" },
  { name: "Bitmasks", value: "bitmasks" },
  { name: "Backtracking", value: "backtracking" },
];
const sortOptions = [
  { name: "Default", value: "default" },
  { name: "Newest First", value: "newest" },
  { name: "Oldest First", value: "oldest" },
  { name: "Most Solved", value: "most-solved" },
  { name: "Least Solved", value: "least-solved" },
  { name: "Rating: Low to High", value: "rating-asc" },
  { name: "Rating: High to Low", value: "rating-desc" },
  { name: "Alphabetical (A-Z)", value: "name-asc" },
  { name: "Alphabetical (Z-A)", value: "name-desc" },
];

const SearchFilterSection = () => {
  const { filters, setFilters } = useProblems();

  // updates one field and keeps the others
  const update = <K extends keyof ProblemFilters>(
    key: K,
    value: ProblemFilters[K],
  ) => setFilters((prev) => ({ ...prev, [key]: value }));

  // accepts an array or an updater function, like a useState setter
  const setTags = (action: SetStateAction<string[]>) =>
    setFilters((prev) => {
      const next = typeof action === "function" ? action(prev.tags) : action;
      // picking "Any" clears the tag selection
      return { ...prev, tags: next.includes("any") ? [] : next };
    });

  const removeTag = (tag: string) =>
    setTags((prev) => prev.filter((t) => t !== tag));

  return (
    <div className="flex flex-col gap-4 w-full mt-5">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="w-80 relative text-gray-700 text-sm">
          <input
            type="text"
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="Search by title,ID or tag"
            className="bg-transparent px-8 py-2 border w-full border-gray-300 rounded-lg "
          />
          <LuSearch className="absolute left-2 top-1/2 -translate-y-1/2" />
          {filters.search !== "" && (
            <LuX
              onClick={() => update("search", "")}
              className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
            />
          )}
        </div>
        <div className="w-80 flex items-center rounded-lg">
          <div className="flex gap-4 items-center">
            {difficulties.map((item, ind) => (
              <div
                onClick={() =>
                  update("difficulty", item.value as ProblemFilters["difficulty"])
                }
                key={item.id}
                className={`flex items-center gap-2 text-sm font-semibold ${filters.difficulty === item.value ? "bg-black text-white rounded-sm" : "bg-white text-black/80 rounded-sm"} px-2 py-2 cursor-pointer`}
              >
                {ind > 0 && (
                  <div className={`w-2 h-2 ${item.bg} rounded-full`} />
                )}
                <div>{item.name}</div>
              </div>
            ))}
          </div>
        </div>
        <CpDropdown
          title="Status"
          value={filters.status}
          options={status}
          onSelect={(value) =>
            update("status", value as ProblemFilters["status"])
          }
        />
        <CpMultiDropdown
          title="Tags"
          options={tags}
          selected={filters.tags}
          onSelect={setTags}
        />
        <CpDropdown
          title="Sort By"
          value={filters.sortBy}
          options={sortOptions}
          onSelect={(value) =>
            update("sortBy", value as ProblemFilters["sortBy"])
          }
        />
      </div>
      <div className="text-sm flex gap-2 text-gray-600 items-center flex-wrap w-full lg:w-[75%]">
        <span className="px-2 py-1 border border-white">Filters : </span>
        {filters.tags.length === 0 && (
          <span className="text-gray-400">Nothing selected!</span>
        )}
        {filters.tags.map((filter) => (
          <div key={filter} className={`flex items-center`}>
            <div className="animate-pop-in px-2 py-1 border border-gray-300 rounded-xl flex gap-1 items-center cursor-pointer">
              {tags.find((t) => t.value === filter)?.name ?? filter}
              <LuX
                onClick={() => removeTag(filter)}
                className="cursor-pointer"
              />
            </div>
          </div>
        ))}
        {filters.tags.length > 0 && (
          <span
            onClick={() => setTags([])}
            className="text-red-500 font-semibold px-2 py-1 border border-white cursor-pointer animate-pop-in"
          >
            clear all
          </span>
        )}
      </div>
    </div>
  );
};

export default SearchFilterSection;