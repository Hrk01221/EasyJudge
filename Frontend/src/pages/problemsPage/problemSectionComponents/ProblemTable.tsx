import { useState } from "react";

const problems = [
  {
    id: "EJ-001",
    title: "Two Sum",
    difficulty: "Easy",
    rating: 800,
    solved: 1200,
    totalSubmissions: 1850,
    status: "Accepted",
    tags: ["Implementation", "Math"],
  },
  {
    id: "EJ-002",
    title: "Binary Search",
    difficulty: "Medium",
    rating: 1200,
    solved: 850,
    totalSubmissions: 1920,
    status: "Tried",
    tags: ["Binary Search", "Arrays"],
  },
  {
    id: "EJ-003",
    title: "Beautiful Matrix",
    difficulty: "Easy",
    rating: 800,
    solved: 2400,
    totalSubmissions: 3150,
    status: "Not Tried",
    tags: ["Implementation", "Math"],
  },
  {
    id: "EJ-004",
    title: "Team",
    difficulty: "Easy",
    rating: 800,
    solved: 3100,
    totalSubmissions: 3980,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-005",
    title: "Maximum Subarray Sum",
    difficulty: "Medium",
    rating: 1200,
    solved: 950,
    totalSubmissions: 2150,
    status: "Tried",
    tags: ["Dynamic Programming", "Arrays"],
  },
  {
    id: "EJ-006",
    title: "Books",
    difficulty: "Medium",
    rating: 1200,
    solved: 780,
    totalSubmissions: 1890,
    status: "Not Tried",
    tags: ["Two Pointers", "Binary Search"],
  },
  {
    id: "EJ-007",
    title: "Shortest Path",
    difficulty: "Hard",
    rating: 1800,
    solved: 420,
    totalSubmissions: 1650,
    status: "Tried",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-008",
    title: "String Matching",
    difficulty: "Medium",
    rating: 1400,
    solved: 670,
    totalSubmissions: 1580,
    status: "Accepted",
    tags: ["Strings", "Hashing"],
  },
  {
    id: "EJ-009",
    title: "Coin Combinations",
    difficulty: "Medium",
    rating: 1500,
    solved: 560,
    totalSubmissions: 1420,
    status: "Not Tried",
    tags: ["Dynamic Programming", "Combinatorics"],
  },
  {
    id: "EJ-010",
    title: "Distinct Numbers",
    difficulty: "Easy",
    rating: 900,
    solved: 1800,
    totalSubmissions: 2540,
    status: "Accepted",
    tags: ["Sorting", "Data Structures"],
  },
  {
    id: "EJ-011",
    title: "Range Queries",
    difficulty: "Hard",
    rating: 1900,
    solved: 380,
    totalSubmissions: 1490,
    status: "Tried",
    tags: ["Segment Tree", "Data Structures"],
  },
  {
    id: "EJ-012",
    title: "Counting Rooms",
    difficulty: "Medium",
    rating: 1200,
    solved: 1100,
    totalSubmissions: 2450,
    status: "Not Tried",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-013",
    title: "Palindrome Reorder",
    difficulty: "Easy",
    rating: 1000,
    solved: 1450,
    totalSubmissions: 2210,
    status: "Accepted",
    tags: ["Strings", "Greedy"],
  },
  {
    id: "EJ-014",
    title: "Increasing Subsequence",
    difficulty: "Hard",
    rating: 1700,
    solved: 490,
    totalSubmissions: 1780,
    status: "Tried",
    tags: ["Dynamic Programming", "Binary Search"],
  },
  {
    id: "EJ-015",
    title: "Bitwise Operations",
    difficulty: "Medium",
    rating: 1300,
    solved: 720,
    totalSubmissions: 1680,
    status: "Not Tried",
    tags: ["Bitmasks", "Math"],
  },
  {
    id: "EJ-016",
    title: "Tree Diameter",
    difficulty: "Medium",
    rating: 1500,
    solved: 630,
    totalSubmissions: 1510,
    status: "Accepted",
    tags: ["Trees", "DFS and BFS"],
  },
  {
    id: "EJ-017",
    title: "Josephus Problem",
    difficulty: "Hard",
    rating: 1800,
    solved: 350,
    totalSubmissions: 1420,
    status: "Tried",
    tags: ["Math", "Recursion"],
  },
  {
    id: "EJ-018",
    title: "Nested Ranges",
    difficulty: "Hard",
    rating: 1900,
    solved: 310,
    totalSubmissions: 1280,
    status: "Not Tried",
    tags: ["Sorting", "Data Structures"],
  },
  {
    id: "EJ-019",
    title: "Grid Paths",
    difficulty: "Medium",
    rating: 1400,
    solved: 880,
    totalSubmissions: 2040,
    status: "Accepted",
    tags: ["Dynamic Programming", "Combinatorics"],
  },
  {
    id: "EJ-020",
    title: "Convex Hull",
    difficulty: "Hard",
    rating: 2100,
    solved: 190,
    totalSubmissions: 980,
    status: "Not Tried",
    tags: ["Geometry", "Sorting"],
  },
  {
    id: "EJ-021",
    title: "Convex Hull 2",
    difficulty: "Hard",
    rating: 2400,
    solved: 10,
    totalSubmissions: 980,
    status: "Not Tried",
    tags: ["Geometry", "Sorting"],
  },
  {
    id: "EJ-022",
    title: "Add and Search Word",
    difficulty: "Medium",
    rating: 1500,
    solved: 769,
    totalSubmissions: 2026,
    status: "Not Tried",
    tags: ["Strings", "Hashing"],
  },
  {
    id: "EJ-023",
    title: "Boolean Parenthesization",
    difficulty: "Easy",
    rating: 900,
    solved: 2319,
    totalSubmissions: 4036,
    status: "Not Tried",
    tags: ["Dynamic Programming", "Binary Search"],
  },
  {
    id: "EJ-024",
    title: "Required Remainder",
    difficulty: "Hard",
    rating: 2400,
    solved: 478,
    totalSubmissions: 1447,
    status: "Accepted",
    tags: ["Math", "Recursion"],
  },
  {
    id: "EJ-025",
    title: "Unique Paths",
    difficulty: "Medium",
    rating: 1500,
    solved: 782,
    totalSubmissions: 1743,
    status: "Not Tried",
    tags: ["Dynamic Programming", "Combinatorics"],
  },
  {
    id: "EJ-026",
    title: "Valid Parentheses",
    difficulty: "Hard",
    rating: 2200,
    solved: 475,
    totalSubmissions: 1447,
    status: "Not Tried",
    tags: ["Strings", "Hashing"],
  },
  {
    id: "EJ-027",
    title: "Palindrome Partitioning",
    difficulty: "Hard",
    rating: 2200,
    solved: 681,
    totalSubmissions: 1953,
    status: "Accepted",
    tags: ["Dynamic Programming", "Arrays"],
  },
  {
    id: "EJ-028",
    title: "Anton and Letters",
    difficulty: "Hard",
    rating: 2400,
    solved: 120,
    totalSubmissions: 1343,
    status: "Accepted",
    tags: ["Implementation", "Math"],
  },
  {
    id: "EJ-029",
    title: "Cyclic Components",
    difficulty: "Medium",
    rating: 1500,
    solved: 823,
    totalSubmissions: 1956,
    status: "Tried",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-030",
    title: "Bridges in Graph",
    difficulty: "Hard",
    rating: 2400,
    solved: 204,
    totalSubmissions: 816,
    status: "Tried",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-031",
    title: "Twins",
    difficulty: "Medium",
    rating: 1200,
    solved: 659,
    totalSubmissions: 1741,
    status: "Accepted",
    tags: ["Bitmasks", "Math"],
  },
  {
    id: "EJ-032",
    title: "Fermat's Little Theorem",
    difficulty: "Medium",
    rating: 1600,
    solved: 890,
    totalSubmissions: 1777,
    status: "Not Tried",
    tags: ["Bitmasks", "Math"],
  },
  {
    id: "EJ-033",
    title: "Area of Union of Rectangles",
    difficulty: "Medium",
    rating: 1600,
    solved: 1055,
    totalSubmissions: 2235,
    status: "Not Tried",
    tags: ["Geometry", "Sorting"],
  },
  {
    id: "EJ-034",
    title: "Delaunay Triangulation",
    difficulty: "Easy",
    rating: 1000,
    solved: 2774,
    totalSubmissions: 4098,
    status: "Accepted",
    tags: ["Geometry", "Sorting"],
  },
  {
    id: "EJ-035",
    title: "Valid Square",
    difficulty: "Hard",
    rating: 1800,
    solved: 257,
    totalSubmissions: 1067,
    status: "Accepted",
    tags: ["Geometry", "Sorting"],
  },
  {
    id: "EJ-036",
    title: "Median of Data Stream",
    difficulty: "Hard",
    rating: 2100,
    solved: 103,
    totalSubmissions: 1948,
    status: "Accepted",
    tags: ["Sorting", "Data Structures"],
  },
  {
    id: "EJ-037",
    title: "Games",
    difficulty: "Easy",
    rating: 900,
    solved: 2182,
    totalSubmissions: 3012,
    status: "Accepted",
    tags: ["Implementation", "Math"],
  },
  {
    id: "EJ-038",
    title: "Queue at the School",
    difficulty: "Easy",
    rating: 900,
    solved: 1821,
    totalSubmissions: 2762,
    status: "Not Tried",
    tags: ["Implementation", "Math"],
  },
  {
    id: "EJ-039",
    title: "Sum of Divisors",
    difficulty: "Hard",
    rating: 1900,
    solved: 313,
    totalSubmissions: 1230,
    status: "Not Tried",
    tags: ["Math", "Recursion"],
  },
  {
    id: "EJ-040",
    title: "Minimum Path Sum",
    difficulty: "Hard",
    rating: 2100,
    solved: 365,
    totalSubmissions: 1116,
    status: "Accepted",
    tags: ["Dynamic Programming", "Arrays"],
  },
  {
    id: "EJ-041",
    title: "Way Too Long Words",
    difficulty: "Medium",
    rating: 1300,
    solved: 728,
    totalSubmissions: 2044,
    status: "Not Tried",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-042",
    title: "Lowest Common Ancestor",
    difficulty: "Hard",
    rating: 2100,
    solved: 170,
    totalSubmissions: 1308,
    status: "Not Tried",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-043",
    title: "Mobius Function",
    difficulty: "Hard",
    rating: 2000,
    solved: 270,
    totalSubmissions: 879,
    status: "Accepted",
    tags: ["Number Theory", "Math"],
  },
  {
    id: "EJ-044",
    title: "Z-Algorithm",
    difficulty: "Hard",
    rating: 1900,
    solved: 422,
    totalSubmissions: 1425,
    status: "Not Tried",
    tags: ["Strings", "Hashing"],
  },
  {
    id: "EJ-045",
    title: "Longest Common Subsequence",
    difficulty: "Easy",
    rating: 800,
    solved: 2555,
    totalSubmissions: 4203,
    status: "Accepted",
    tags: ["Dynamic Programming", "Arrays"],
  },
  {
    id: "EJ-046",
    title: "Soft Drinking",
    difficulty: "Medium",
    rating: 1600,
    solved: 979,
    totalSubmissions: 1919,
    status: "Tried",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-047",
    title: "Rabin Karp",
    difficulty: "Easy",
    rating: 800,
    solved: 1603,
    totalSubmissions: 1972,
    status: "Accepted",
    tags: ["Strings", "Greedy"],
  },
  {
    id: "EJ-048",
    title: "Line Segment Intersection",
    difficulty: "Easy",
    rating: 900,
    solved: 1417,
    totalSubmissions: 1944,
    status: "Accepted",
    tags: ["Geometry", "Sorting"],
  },
  {
    id: "EJ-049",
    title: "Knapsack 0-1",
    difficulty: "Hard",
    rating: 2100,
    solved: 156,
    totalSubmissions: 1847,
    status: "Not Tried",
    tags: ["Dynamic Programming", "Arrays"],
  },
  {
    id: "EJ-050",
    title: "A and B and Compilation Errors",
    difficulty: "Medium",
    rating: 1600,
    solved: 680,
    totalSubmissions: 1290,
    status: "Accepted",
    tags: ["Strings", "Hashing"],
  },
  {
    id: "EJ-051",
    title: "Round Trip II",
    difficulty: "Hard",
    rating: 1900,
    solved: 119,
    totalSubmissions: 1683,
    status: "Not Tried",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-052",
    title: "License Key Formatting",
    difficulty: "Hard",
    rating: 1800,
    solved: 280,
    totalSubmissions: 1055,
    status: "Accepted",
    tags: ["Strings", "Greedy"],
  },
  {
    id: "EJ-053",
    title: "Palindrome Pairs",
    difficulty: "Hard",
    rating: 2100,
    solved: 250,
    totalSubmissions: 1468,
    status: "Accepted",
    tags: ["Strings", "Hashing"],
  },
  {
    id: "EJ-054",
    title: "Way Too Long",
    difficulty: "Medium",
    rating: 1400,
    solved: 1063,
    totalSubmissions: 2061,
    status: "Tried",
    tags: ["Strings", "Hashing"],
  },
  {
    id: "EJ-055",
    title: "Even Array",
    difficulty: "Hard",
    rating: 1700,
    solved: 349,
    totalSubmissions: 1631,
    status: "Accepted",
    tags: ["Math", "Recursion"],
  },
  {
    id: "EJ-056",
    title: "Divisor Count",
    difficulty: "Medium",
    rating: 1400,
    solved: 1136,
    totalSubmissions: 2080,
    status: "Not Tried",
    tags: ["Math", "Recursion"],
  },
  {
    id: "EJ-057",
    title: "Anton and Polyhedrons",
    difficulty: "Hard",
    rating: 2200,
    solved: 311,
    totalSubmissions: 1704,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-058",
    title: "Buy a Shovel",
    difficulty: "Medium",
    rating: 1300,
    solved: 946,
    totalSubmissions: 2549,
    status: "Tried",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-059",
    title: "Centroid Decomposition",
    difficulty: "Easy",
    rating: 1000,
    solved: 1851,
    totalSubmissions: 2462,
    status: "Accepted",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-060",
    title: "Floor Number",
    difficulty: "Medium",
    rating: 1200,
    solved: 451,
    totalSubmissions: 1250,
    status: "Not Tried",
    tags: ["Implementation", "Math"],
  },
  {
    id: "EJ-061",
    title: "Floyd Warshall",
    difficulty: "Hard",
    rating: 2200,
    solved: 520,
    totalSubmissions: 1648,
    status: "Tried",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-062",
    title: "Calculating Function",
    difficulty: "Hard",
    rating: 2300,
    solved: 199,
    totalSubmissions: 1618,
    status: "Not Tried",
    tags: ["Implementation", "Math"],
  },
  {
    id: "EJ-063",
    title: "Network Flow",
    difficulty: "Easy",
    rating: 1100,
    solved: 1995,
    totalSubmissions: 3241,
    status: "Not Tried",
    tags: ["Graphs", "DFS and BFS"],
  },
  {
    id: "EJ-064",
    title: "Inclusion Exclusion",
    difficulty: "Easy",
    rating: 900,
    solved: 2363,
    totalSubmissions: 3783,
    status: "Not Tried",
    tags: ["Number Theory", "Math"],
  },
  {
    id: "EJ-065",
    title: "Booth's Algorithm",
    difficulty: "Medium",
    rating: 1200,
    solved: 1324,
    totalSubmissions: 2841,
    status: "Tried",
    tags: ["Strings", "Greedy"],
  },
  {
    id: "EJ-066",
    title: "Presents",
    difficulty: "Hard",
    rating: 2200,
    solved: 326,
    totalSubmissions: 1833,
    status: "Not Tried",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-067",
    title: "Bear and Big Brother",
    difficulty: "Medium",
    rating: 1300,
    solved: 1539,
    totalSubmissions: 2723,
    status: "Tried",
    tags: ["Implementation", "Math"],
  },
  {
    id: "EJ-068",
    title: "Merge K Sorted Lists",
    difficulty: "Medium",
    rating: 1600,
    solved: 1506,
    totalSubmissions: 2768,
    status: "Tried",
    tags: ["Sorting", "Data Structures"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
  {
    id: "EJ-069",
    title: "Petya and Strings",
    difficulty: "Medium",
    rating: 1600,
    solved: 775,
    totalSubmissions: 2100,
    status: "Accepted",
    tags: ["Greedy", "Implementation"],
  },
];

const ProblemTable = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const problemsPerPage = 10;

  const totalPages = Math.ceil(problems.length / problemsPerPage);

  const startIndex = (currentPage - 1) * problemsPerPage;

  const currentProblems = problems.slice(
    startIndex,
    startIndex + problemsPerPage,
  );

  const changePage = (page: number) => setCurrentPage(page);

  return (
    <div
      className="hidden lg:block container mx-auto px-6 lg:px-10 mt-5 scroll-smooth"
    >
      <div className="w-[77%] rounded-xl border border-gray-300 overflow-hidden">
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
                ((problem.solved / problem.totalSubmissions) * 100).toFixed(1) +
                "%";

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
            Showing {startIndex + 1} -{" "}
            {Math.min(startIndex + problemsPerPage, problems.length)} of{" "}
            {problems.length} problems
          </span>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => changePage(currentPage - 1)}
              className="px-3 py-2 border rounded-lg text-sm disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>

            {Array.from(
              { length: Math.min(3, totalPages) },
              (_, i) => Math.min(currentPage, totalPages - 2) + i,
            ).map((page) => (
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

            {totalPages > 3 && currentPage + 2 < totalPages && (
              <span className="px-1 text-gray-400">...</span>
            )}

            {totalPages > 3 && currentPage + 2 < totalPages && (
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
