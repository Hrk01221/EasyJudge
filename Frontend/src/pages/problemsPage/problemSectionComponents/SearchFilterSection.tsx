import { useState } from "react";
import { LuSearch, LuX } from "react-icons/lu";
import CpDropdown from "./CpDropdown";
import CpMultiDropdown from "./CpMultiDropdown";

const difficulties = [
  {
    id: 1,
    name: "All",
    bg: "none",
  },
  {
    id: 2,
    name: "Easy",
    bg: "bg-green-500",
  },
  {
    id: 3,
    name: "Medium",
    bg: "bg-orange-500",
  },
  {
    id: 4,
    name: "Hard",
    bg: "bg-red-500",
  },
];
const status = [
  { name: "Any", value: "any" },
  { name: "Accepted", value: "accepted" },
  { name: "Tried", value: "tried" },
  { name: "Not Tried", value: "not-tried" },
];
const tags = [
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
  { name: "Dynamic Programming", value: "dp" },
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
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<string[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState("any");
  const [selectedSortOptions, setSelectedSortOptions] = useState("default");

  const removeTag = (tag: string) => {
    setFilters((prev) => prev.filter((t) => t !== tag));
  };

  const clearAll = () => {
    setFilters([]);
  };
  // placeholder
  console.log(selectedStatus);
  console.log(selectedSortOptions);

  return (
    <section className="container mx-auto px-6 lg:px-10 mt-5">
      <div className="flex flex-col gap-4 w-full lg:w-[77%]">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="w-80 relative text-gray-700 text-sm">
            <input
              type="text"
              value={search}
              onChange={(e) => (setSearch(e.target.value))}
              placeholder="Search by title,ID or tag"
              className="bg-transparent px-8 py-2 border w-full border-gray-300 rounded-lg "
            />
            <LuSearch className="absolute left-2 top-1/2 -translate-y-1/2" />
            {search!="" && <LuX onClick={()=>setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"/>}
          </div>
          <div className="w-80 flex items-center rounded-lg">
            <div className="flex gap-4 items-center">
              {difficulties.map((item, ind) => (
                <div
                  onClick={() => setSelectedDifficulty(item.id)}
                  key={item.id}
                  className={`flex items-center gap-2 text-sm font-semibold ${selectedDifficulty == item.id ? "bg-black text-white rounded-sm" : "bg-white text-black/80 rounded-sm"} px-2 py-2 cursor-pointer`}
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
            options={status}
            onSelect={(value) => setSelectedStatus(value)}
          />
          <CpMultiDropdown
            title="Tags"
            options={tags}
            selected={filters}
            onSelect={setFilters}
          />
          <CpDropdown
            title="Sort By"
            options={sortOptions}
            onSelect={(value) => setSelectedSortOptions(value)}
          />
        </div>
        <div className="text-sm flex gap-2 text-gray-600 items-center flex-wrap w-full lg:w-[75%]">
          <span className="px-2 py-1 border border-white">Filters : </span>
          {filters.length == 0 && (
            <span className="text-gray-400">Nothing selected!</span>
          )}
          {filters.map((filter, ind) => (
            <div key={ind} className={`flex items-center`}>
              <div className="animate-pop-in px-2 py-1 border border-gray-300 rounded-xl flex gap-1 items-center cursor-pointer">
                {filter}
                <LuX
                  onClick={() => removeTag(filter)}
                  className="cursor-pointer"
                />
              </div>
            </div>
          ))}
          {filters.length > 0 && (
            <span
              onClick={() => clearAll()}
              className="text-red-500 font-semibold px-2 py-1 border border-white cursor-pointer animate-pop-in"
            >
              clear all
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchFilterSection;
