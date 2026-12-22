import { useProblems } from "../../../context/ProblemContext";

const levels = [
  { name: "Easy", color: "bg-green-500" },
  { name: "Medium", color: "bg-orange-500" },
  { name: "Hard", color: "bg-red-500" },
] as const;

// placeholder until the backend can tell us the real streak
const streak = 6;

const YourProgressCard = () => {
  // all problems, so the filters don't change your progress
  const { problems } = useProblems();

  const stats = levels.map((level) => {
    const inLevel = problems.filter((p) => p.difficulty === level.name);
    const solved = inLevel.filter((p) => p.status === "Accepted").length;
    const total = inLevel.length;
    const percent = total > 0 ? (solved / total) * 100 : 0;

    return { ...level, solved, total, percent };
  });

  const solved = stats.reduce((sum, s) => sum + s.solved, 0);

  return (
    <div className="border border-gray-300 rounded-lg px-4 py-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <span className="font-bold">Your Progress</span>
        <span className="text-[12px] text-gray-400">{streak}-day Streak</span>
      </div>

      <div className="font-mono">
        <span className="text-3xl font-bold">{solved}</span>
        <span className="text-sm text-gray-500"> / {problems.length} solved</span>
      </div>

      {stats.map((s) => (
        <div key={s.name} className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div className="flex gap-2 items-center">
              <div className={`w-2 h-2 rounded-full ${s.color}`} />
              <span>{s.name}</span>
            </div>
            <span className="font-mono">
              {s.solved} / {s.total}
            </span>
          </div>
          <div className="h-1 w-full rounded-2xl bg-gray-200">
            <div
              className={`h-1 rounded-2xl ${s.color}`}
              style={{ width: `${s.percent}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default YourProgressCard;