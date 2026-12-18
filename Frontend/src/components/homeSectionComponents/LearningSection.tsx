import {
  Code2,
  Calculator,
  Search,
  ArrowDownUp,
  Binary,
  ArrowLeftRight,
  Zap,
  Sigma,
  GitBranch,
  Network,
} from "lucide-react";
import { BsArrowRight } from "react-icons/bs";

const topics = [
  {
    name: "Implementation",
    icon: Code2,
    description:
      "Build your programming fundamentals through basic implementation problems.",
    lessons: 8,
    problem_count: 120,
    difficulty: 1,
    is_popular: false,
    tags: ["Basics", "Simulation"],
  },
  {
    name: "Math",
    icon: Calculator,
    description:
      "Explore number theory, arithmetic, combinatorics, and mathematical problem solving.",
    lessons: 12,
    problem_count: 180,
    difficulty: 1,
    is_popular: false,
    tags: ["Arithmetic", "Number Theory"],
  },
  {
    name: "Brute Force",
    icon: Search,
    description:
      "Explore all possible solutions and develop logical problem-solving approaches.",
    lessons: 7,
    problem_count: 100,
    difficulty: 1,
    is_popular: false,
    tags: ["Enumeration", "Logic"],
  },
  {
    name: "Sorting",
    icon: ArrowDownUp,
    description:
      "Master sorting techniques and their applications in competitive programming.",
    lessons: 6,
    problem_count: 85,
    difficulty: 2,
    is_popular: false,
    tags: ["Merge Sort", "Quick Sort"],
  },
  {
    name: "Binary Search",
    icon: Binary,
    description:
      "Master efficient searching techniques and binary search on answers.",
    lessons: 8,
    problem_count: 110,
    difficulty: 2,
    is_popular: false,
    tags: ["Lower Bound", "Search Space"],
  },
  {
    name: "Two Pointers",
    icon: ArrowLeftRight,
    description:
      "Solve array and string problems using efficient pointer-based techniques.",
    lessons: 6,
    problem_count: 75,
    difficulty: 2,
    is_popular: false,
    tags: ["Sliding Window", "Pair Sum"],
  },
  {
    name: "Greedy",
    icon: Zap,
    description:
      "Learn to make locally optimal decisions to construct efficient solutions.",
    lessons: 9,
    problem_count: 130,
    difficulty: 2,
    is_popular: false,
    tags: ["Optimization", "Scheduling"],
  },
  {
    name: "Prefix Sum",
    icon: Sigma,
    description:
      "Optimize range queries and subarray calculations with prefix techniques.",
    lessons: 5,
    problem_count: 65,
    difficulty: 3,
    is_popular: false,
    tags: ["Range Queries", "Subarrays"],
  },
  {
    name: "Dp",
    icon: Network,
    description:
      "Master state transitions, overlapping subproblems, and optimal substructure.",
    lessons: 18,
    problem_count: 250,
    difficulty: 3,
    is_popular: true,
    tags: ["Memoization", "Tabulation"],
  },
  {
    name: "Graph Theory",
    icon: GitBranch,
    description:
      "Explore graph traversal, connectivity, shortest paths, and graph algorithms.",
    lessons: 14,
    problem_count: 170,
    difficulty: 3,
    is_popular: false,
    tags: ["BFS", "DFS"],
  },
];

const LearningSection = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-10 lg:mt-10 mt-20 space-y-8">
      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-500 animate-fade-in">
          Learn
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 animate-fade-in animation-delay-100">
          Master the core topics
        </h2>
        <div className="mt-1 text-sm flex flex-col lg:flex-row lg:items-center lg:justify-between animate-fade-in animation-delay-200">
          <span className=" text-gray-500">
            Short guides, then practice problems picked for each topic.
          </span>
          <div className="flex items-center gap-4  text-[12px] font-sans text-gray-900 font-bold justify-end mt-5 lg:mt-0 lg:justify-normal">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span>Beginner</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-400" />
              <span>Intermediate</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              <span>Advanced</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:mt-5 animate-fade-in animation-delay-300">
          {topics.map((topic, index) => {
            const Color =
              topic.difficulty === 1
                ? "bg-green-400/40 text-green-700"
                : topic.difficulty === 2
                  ? "bg-orange-400/40 text-orange-700"
                  : "bg-red-400/40 text-red-700";

            const Icon = topic.icon;

            return (
              <div
                key={index}
                className={`${index % 2 == 1 ? "hidden lg:block" : "block"} w-full h-57 p-4 space-y-3 font-display ${topic.is_popular ? "border-2 border-red-500" : "border border-gray-200 hover:border-gray-300"} rounded-lg flex flex-col mt-5 relative hover:scale-105 cursor-pointer transition-all duration-200 ease-linear`}
              >
                {topic.is_popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-red-500 text-white px-2 py-1 rounded-2xl text-[12px]">
                    Popular
                  </div>
                )}
                <div className={`${Color} px-2 py-2 w-fit rounded-sm`}>
                  <Icon size={18} />
                </div>

                <div className="font-bold">{topic.name}</div>

                <div className="text-[12px] text-gray-500 flex-1">
                  {topic.description}
                </div>

                <div className="absolute text-[12px] flex gap-2 font-sans text-gray-800 top-4 right-4">
                  <span>{topic.lessons} lessons</span>·
                  <span>{topic.problem_count} problems</span>
                </div>

                <div className="flex gap-2 text-[10px] font-sans">
                  {topic.tags.map((tag, ind) => (
                    <div
                      key={ind}
                      className="border border-gray-300 rounded-2xl text-gray-800 px-2 py-1"
                    >
                      {tag}
                    </div>
                  ))}
                </div>

                <BsArrowRight className="absolute bottom-4 right-4" />
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-center animate-fade-in animation-delay-400">
        <button className="px-4 py-2 flex gap-2 items-center text-sm border border-gray-300 rounded-sm text-gray-700 cursor-pointer hover:bg-black hover:text-white transition-all duration-300 ease-out">
          <span>Browse all Topics</span>
          <BsArrowRight />
        </button>
      </div>
    </div>
  );
};

export default LearningSection;
