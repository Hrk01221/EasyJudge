
export const RANKS = {
  Coder: {
    name: "Coder",
    color: "#8B929D",
    bg: "#8B929D1A",
  },
  Debugger: {
    name: "Debugger",
    color: "#43A879",
    bg: "#43A8791A",
  },
  Solver: {
    name: "Solver",
    color: "#20A6A6",
    bg: "#20A6A61A",
  },
  Strategist: {
    name: "Strategist",
    color: "#4388E8",
    bg: "#4388E81A",
  },
  Architect: {
    name: "Architect",
    color: "#9564D8",
    bg: "#9564D81A",
  },
  Virtuoso: {
    name: "Virtuoso",
    color: "#C58A38",
    bg: "#C58A381A",
  },
  Overlord: {
    name: "Overlord",
    color: "#D45B9A",
    bg: "#D45B9A1A",
  },
  Grandmaster: {
    name: "Grandmaster",
    color: "#D94D4D",
    bg: "#D94D4D1A",
  },
  Singularity: {
    name: "Singularity",
    color: "#E47A35",
    bg: "#E47A351A",
  },
  Omniscient: {
    name: "Omniscient",
    color: "#D6AF38",
    bg: "#D6AF381A",
  },
} as const;

export type RankName = keyof typeof RANKS;

export const getRank = (rank: RankName) => RANKS[rank];
