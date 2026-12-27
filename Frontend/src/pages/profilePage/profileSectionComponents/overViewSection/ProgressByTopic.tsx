export const topicProgress = [
  { topic: "implementation", total: 120, solved: 85 },
  { topic: "math", total: 80, solved: 42 },
  { topic: "greedy", total: 65, solved: 31 },
  { topic: "dp", total: 40, solved: 12 },
  { topic: "data structures", total: 75, solved: 38 },
  { topic: "graphs", total: 55, solved: 21 },
  { topic: "sorting", total: 45, solved: 32 },
  { topic: "binary search", total: 50, solved: 29 },
  { topic: "two pointers", total: 35, solved: 18 },
  { topic: "strings", total: 60, solved: 41 },
  { topic: "number theory", total: 45, solved: 16 },
  { topic: "combinatorics", total: 30, solved: 9 },
  { topic: "bitmasks", total: 35, solved: 14 },
  { topic: "constructive algorithms", total: 50, solved: 23 },
  { topic: "brute force", total: 70, solved: 52 },
  { topic: "backtracking", total: 25, solved: 8 },
  { topic: "trees", total: 45, solved: 19 },
  { topic: "geometry", total: 20, solved: 6 },
  { topic: "games", total: 25, solved: 11 },
  { topic: "probabilities", total: 20, solved: 5 },
  { topic: "matrices", total: 30, solved: 17 },
  { topic: "divide and conquer", total: 25, solved: 10 },
  { topic: "hashing", total: 30, solved: 22 },
  { topic: "interactive", total: 15, solved: 4 },
  { topic: "flows", total: 15, solved: 3 },
  { topic: "shortest paths", total: 30, solved: 12 },
  { topic: "dsu", total: 25, solved: 14 },
  { topic: "strings algorithms", total: 20, solved: 7 },
  { topic: "meet-in-the-middle", total: 15, solved: 5 },
  { topic: "fft", total: 10, solved: 2 },
];
const ProgressByTopic = () => {
  return (
    <div className="w-full p-4 border border-gray-200 rounded-lg">
      <div className="flex items-center justify-between">
        <span className="font-bold text-sm">Progress by topic</span>
        <span className="text-red-500 text-xs font-bold">All topics</span>
      </div>
      <div className="grid lg:grid-cols-2 mt-4 lg:place-items-center">
        {topicProgress.slice(0, 8).map((item) => {
          const percentage = (item.solved / item.total) * 100;
          return (
            <div key={item.topic} className="lg:w-[80%] text-xs flex flex-col gap-2">
              <div className="flex justify-between items-center mt-2">
                <span className="capitalize text-black">{item.topic}</span>
                <span className="text-gray-500">
                  {item.solved}/{item.total}
                </span>
              </div>

              <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-600 rounded-full transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressByTopic;
