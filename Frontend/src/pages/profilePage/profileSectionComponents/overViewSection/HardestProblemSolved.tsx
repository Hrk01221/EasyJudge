const hardestProblem = {
  name: "Shortest Path Query",
  rating: 2100,
  color: "text-orange-500",
  tags: ["dp", "graph", "rmq"],
};
const HardestProblemSolved = () => {
  return (
    <div className="w-full p-4 border border-gray-200 rounded-lg">
      <span className="font-bold text-sm">Hardest Problem Solved</span>
      {!hardestProblem && (
        <div className="h-full flex justify-center items-center text-gray-500">
          N/A
        </div>
      )}
      {hardestProblem && (
        <div className="h-full flex flex-col mt-3 gap-2">
          <span className="text-red-500 font-bold">{hardestProblem.name}</span>
          <span className="text-sm">
            Rating :{" "}
            <span className={`${hardestProblem.color} font-bold`}>
              {hardestProblem.rating}
            </span>
          </span>
          <div className="flex flex-wrap gap-4 mt-3 text-xs">
            {hardestProblem.tags.map((tag) => {
              return (
                <div
                  key={tag}
                  className="bg-gray-100 px-4 py-1 rounded-lg w-fit"
                >
                  {tag}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center mt-5 text-sm">
            <button className="bg-red-500 w-fit px-4 py-2 rounded-xl text-white cursor-pointer">
              Go to Problem
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HardestProblemSolved;
