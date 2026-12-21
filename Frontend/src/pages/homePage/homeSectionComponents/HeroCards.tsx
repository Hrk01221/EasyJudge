import { LuTrophy, LuCheck, LuClock, LuDatabase, LuArrowUp } from "react-icons/lu";

const board = [
  { rank: 1, name: "touwist", rating: 1610, cls: "text-violet-600" },
  { rank: 2, name: "saitama", rating: 1575, cls: "text-blue-600" },
  { rank: 3, name: "hrk", rating: 1522, cls: "text-red-500 font-bold", you: true },
  { rank: 4, name: "yfar", rating: 1518, cls: "text-blue-600" },
];

// shared look for every card in the stack
const cardCls =
  "absolute bg-white rounded-2xl border border-gray-200 transition-all duration-500 ease-out hover:rotate-0 hover:-translate-y-2 hover:z-30 hover:shadow-[0_30px_60px_-20px_rgba(16,24,40,0.35)]";

const HeroCards = () => (
  <div className="relative h-110 w-full max-w-135 mx-auto">
    <style>{`@keyframes ej-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}`}</style>

    {/* soft brand glow behind the stack */}
    <div className="absolute inset-12 rounded-full bg-logoright/25 blur-3xl pointer-events-none" />

    {/* back: leaderboard */}
    <div className={`${cardCls} top-2 right-0 w-70 rotate-6 z-0 shadow-[0_10px_30px_-12px_rgba(16,24,40,0.2)]`}>
      <div className="p-4 animate-[ej-float_7s_ease-in-out_infinite] [animation-delay:-3s]">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-3">
          <LuTrophy className="text-amber-500" /> Weekly leaderboard
        </div>
        <div className="space-y-1.5 text-xs">
          {board.map((r) => (
            <div
              key={r.rank}
              className={`grid grid-cols-[1.25rem_1fr_auto] items-center gap-2 px-2 py-1 rounded-md ${
                r.you ? "bg-red-50 ring-1 ring-red-200" : ""
              }`}
            >
              <span className="text-gray-400">{r.rank}</span>
              <span className={`truncate ${r.cls}`}>{r.name}</span>
              <span className="text-gray-700 tabular-nums flex items-center gap-1">
                {r.rating}
                {r.you && (
                  <span className="text-green-600 flex items-center">
                    <LuArrowUp size={11} />3
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* middle: problem card */}
    <div className={`${cardCls} top-20 left-0 w-[320px] -rotate-3 z-10 border-gray-300 shadow-[0_20px_40px_-15px_rgba(16,24,40,0.25)]`}>
      <div className="p-5 animate-[ej-float_6s_ease-in-out_infinite]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-gray-400">EJ-101</span>
          <span className="text-[11px] font-medium bg-green-50 text-green-700 px-2 py-0.5 rounded-full">Easy</span>
        </div>
        <h3 className="mt-1.5 text-lg font-semibold text-gray-900">Sum of Array</h3>
        <p className="mt-1 text-xs text-gray-500 leading-relaxed">
          Given n integers, print their sum. Watch out for overflow.
        </p>
        <div className="mt-3 flex gap-1.5">
          {["math", "implementation"].map((t) => (
            <span key={t} className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
              {t}
            </span>
          ))}
        </div>
        <pre className="mt-4 rounded-lg bg-[#0F1117] px-3 py-2.5 text-[11px] leading-5 text-gray-300 font-mono overflow-hidden">
          <span className="text-sky-400">long long</span> sum = <span className="text-lime-300">0</span>;{"\n"}
          <span className="text-sky-400">for</span> (<span className="text-sky-400">auto</span> x : a) sum += x;{"\n"}
          <span className="text-yellow-200">cout</span> &lt;&lt; sum;
        </pre>
      </div>
    </div>

    {/* front: verdict */}
    <div className={`${cardCls} bottom-4 right-8 w-67.5 rotate-2 z-20 border-green-200 shadow-[0_25px_50px_-15px_rgba(16,24,40,0.3)]`}>
      <div className="p-4 animate-[ej-float_5s_ease-in-out_infinite] [animation-delay:-1.5s]">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-green-400/30 animate-ping animation-duration-[2.5s]" />
            <LuCheck size={18} className="relative" />
          </div>
          <div>
            <div className="text-sm font-bold text-green-600">Accepted</div>
            <div className="text-[11px] text-gray-400">10/10 tests passed</div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <LuClock size={13} /> 46 ms
          </span>
          <span className="flex items-center gap-1">
            <LuDatabase size={13} /> 3.1 MB
          </span>
          <span className="ml-auto font-semibold text-green-600">+42 rating</span>
        </div>
      </div>
    </div>
  </div>
);

export default HeroCards;