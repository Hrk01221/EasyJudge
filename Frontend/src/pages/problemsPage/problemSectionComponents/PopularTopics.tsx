const popularTopics = [
  { name: "Implementation", count: 450 },
  { name: "Math", count: 380 },
  { name: "Dp", count: 320 },
  { name: "Data Structures", count: 310 },
  { name: "Greedy", count: 290 },
  { name: "Graphs", count: 270 },
  { name: "Binary Search", count: 240 },
  { name: "Strings", count: 180 },
  { name: "Sorting", count: 160 },
  { name: "Two Pointers", count: 145 },
  { name: "Number Theory", count: 130 },
  { name: "Combinatorics", count: 110 },
];

const PopularTopics = () => {
  return (
    <div className="px-4 py-4 border border-gray-300 rounded-lg flex flex-col gap-2">
      <span className="text-lg font-bold">Popular tags</span>
      <div className="flex flex-wrap gap-2 text-[12px]">
        {popularTopics.map((popular, ind) => {
          return (
            <div
              key={ind}
              className="flex items-center border border-gray-400 gap-2 px-2 py-1 rounded-md"
            >
              <span className="text-black/90">{popular.name}</span>
              <span className="text-gray-400">{popular.count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PopularTopics;
