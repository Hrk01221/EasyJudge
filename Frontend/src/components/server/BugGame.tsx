import { useEffect, useState } from "react";

const randomCell = (not: number) =>
  (not + 1 + Math.floor(Math.random() * 8)) % 9;

const BugGame = ({ onPlay }: { onPlay: () => void }) => {
  const [bug, setBug] = useState(4);
  const [score, setScore] = useState(0);

  // the bug moves faster as your score goes up
  useEffect(() => {
    const id = setTimeout(
      () => setBug(randomCell),
      Math.max(500, 1100 - score * 30),
    );
    return () => clearTimeout(id);
  }, [bug, score]);

  const hit = (cell: number) => {
    if (cell !== bug) return;
    onPlay();
    setScore((s) => s + 1);
    setBug(randomCell(cell));
  };

  return (
    <div className="mt-6">
      <p className="mb-3 text-sm text-gray-500">
        {score === 0 ? (
          "While you wait, help us squash some bugs!"
        ) : (
          <>
            Bugs squashed:{" "}
            <span className="font-semibold text-gray-900">{score}</span>
            {score >= 10 && " 🔥"}
          </>
        )}
      </p>
      <div className="mx-auto grid w-60 grid-cols-3 gap-2">
        {Array.from({ length: 9 }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => hit(i)}
            aria-label={i === bug ? "Bug" : "Empty"}
            className="h-19 cursor-pointer select-none rounded-lg border border-gray-400 bg-white text-3xl hover:border-gray-500"
          >
            {i === bug ? "🐛" : ""}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BugGame;
