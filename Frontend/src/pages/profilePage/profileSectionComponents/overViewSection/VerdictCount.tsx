const verdicts = {
  AC: { count: 112, color: "#22c55e" },
  WA: { count: 80, color: "#ef4444" },
  TLE: { count: 14, color: "#eab308" },
  RE: { count: 12, color: "#a855f7" },
  CE: { count: 5, color: "#6b7280" },
};
const mul = "C++";

const VerdictCount = () => {
  const total = Object.values(verdicts).reduce(
    (sum, verdict) => sum + verdict.count,
    0,
  );

  return (
    <div className="w-full p-4 border border-gray-200 rounded-lg">
      <span className="font-bold text-sm">Verdicts</span>

      <div className="flex flex-col gap-2 mt-3">
        {Object.entries(verdicts).map(([name, data]) => (
          <div key={name} className="space-y-1.5 text-sm">
            <div className="flex items-center gap-4">
              <span className="w-4 text-xs font-bold">{name}</span>
              <div className="h-1.5 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${(data.count / total) * 100}%`,
                    backgroundColor: data.color,
                  }}
                />
              </div>
              <span className="text-gray-500 w-4">{data.count}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="h-px bg-gray-200 mt-3" />

      <div className="mt-3 text-xs text-gray-600">
        Most Used Language : {mul}
      </div>
    </div>
  );
};

export default VerdictCount;
