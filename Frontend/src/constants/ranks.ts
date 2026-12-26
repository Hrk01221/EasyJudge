export const RANKS = {
  Unrated: {
    name: "Unrated",
    color: "text-[#9CA3AF]",
    bg: "bg-[#9CA3AF1A]",
    min: 0,
    max: 0,
  },
  Coder: {
    name: "Coder",
    color: "text-[#8B929D]",
    bg: "bg-[#8B929D1A]",
    min: 1,
    max: 799,
  },
  Debugger: {
    name: "Debugger",
    color: "text-[#43A879]",
    bg: "bg-[#43A8791A]",
    min: 800,
    max: 999,
  },
  Solver: {
    name: "Solver",
    color: "text-[#20A6A6]",
    bg: "bg-[#20A6A61A]",
    min: 1000,
    max: 1199,
  },
  Strategist: {
    name: "Strategist",
    color: "text-[#4388E8]",
    bg: "bg-[#4388E81A]",
    min: 1200,
    max: 1399,
  },
  Architect: {
    name: "Architect",
    color: "text-[#9564D8]",
    bg: "bg-[#9564D81A]",
    min: 1400,
    max: 1599,
  },
  Virtuoso: {
    name: "Virtuoso",
    color: "text-[#C58A38]",
    bg: "bg-[#C58A381A]",
    min: 1600,
    max: 1799,
  },
  Overlord: {
    name: "Overlord",
    color: "text-[#D45B9A]",
    bg: "bg-[#D45B9A1A]",
    min: 1800,
    max: 1999,
  },
  Grandmaster: {
    name: "Grandmaster",
    color: "text-[#D94D4D]",
    bg: "bg-[#D94D4D1A]",
    min: 2000,
    max: 2199,
  },
  Singularity: {
    name: "Singularity",
    color: "text-[#E47A35]",
    bg: "bg-[#E47A351A]",
    min: 2200,
    max: 2499,
  },
  Omniscient: {
    name: "Omniscient",
    color: "text-[#D6AF38]",
    bg: "bg-[#D6AF381A]",
    min: 2500,
    max: Infinity,
  },
} as const;

export type RankName = keyof typeof RANKS;

export const getRank = (rating: number) => {
  return (
    Object.values(RANKS).find(
      (rank) => rating >= rank.min && rating <= rank.max,
    ) ?? RANKS.Unrated
  );
};
