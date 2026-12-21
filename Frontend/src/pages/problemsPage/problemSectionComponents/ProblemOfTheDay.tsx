import { useEffect, useState } from "react";
const potd = {
  id: "EJ-001",
  title: "Two Sum",
  difficulty: "Medium",
  rating: 1700,
  solved: 1200,
  totalSubmissions: 1850,
  status: "Accepted",
  tags: ["Implementation", "Math", "Greedy"],
};

const getTimeRemaining = () => {
  const now = new Date();
  const midnight = new Date();

  midnight.setDate(midnight.getDate() + 1);
  midnight.setHours(0, 0, 0, 0);

  const diff = midnight.getTime() - now.getTime();

  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};
const ProblemOfTheDay = () => {
  const [time, setTime] = useState(getTimeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const bg =
    potd.difficulty == "Easy"
      ? "bg-green-500 text-green-500"
      : potd.difficulty == "Medium"
        ? "bg-orange-500 text-orange-500"
        : "bg-red-500 text-red-500";
  const color =
    potd.difficulty == "Easy"
      ? "text-green-500"
      : potd.difficulty == "Medium"
        ? "text-orange-500"
        : "text-red-500";
  return (
    <div className="flex flex-col gap-2 px-4 py-4 border border-gray-300 rounded-lg">
      <span className="text-red-500 text-sm font-bold">PROBLEM OF THE DAY</span>
      <span className="text-lg font-bold">{potd.title}</span>
      <span className="flex items-center gap-2 text-[12px]">
        <span className={`${bg} w-2 h-2 rounded-full`} />
        <span className={`${color} font-bold`}>{potd.rating}</span>
      </span>
      <div className="flex items-center gap-2 text-[12px] text-gray-600">
        {potd.tags.map((tag, ind) => {
          return <div key={ind}>{tag}</div>;
        })}
      </div>
      <span className="text-sm text-gray-800">
        <span className="font-bold">{potd.solved}</span> people solved it.
      </span>
      <div className="flex gap-2 text-sm text-gray-800">
        <span>Resets in</span>
        <div className="flex gap-2 font-mono">
          <span>{String(time.hours).padStart(2, "0")}</span>:
          <span>{String(time.minutes).padStart(2, "0")}</span>:
          <span>{String(time.seconds).padStart(2, "0")}</span>
        </div>
      </div>
      <button className="px-4 py-2 bg-red-500 mt-2 rounded-lg text-white cursor-pointer">
        Solve now
      </button>
    </div>
  );
};

export default ProblemOfTheDay;
