import { createContext, useContext } from "react";

export interface Problem {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  rating: number;
  solved: number;
  totalSubmissions: number;
  status: "Accepted" | "Tried" | "Not-Tried";
  tags: string[];
  createdAt: string;
}
export type SortOption =
  | "default"
  | "newest"
  | "oldest"
  | "most-solved"
  | "least-solved"
  | "rating-asc"
  | "rating-desc"
  | "name-asc"
  | "name-desc";

export type StatusOption = "Any" | "Accepted" | "Tried" | "Not-Tried";

export type DifficultyOption = "Any" | "Easy" | "Medium" | "Hard";

export interface ProblemFilters {
  search: string;
  status: StatusOption;
  difficulty: DifficultyOption;
  tags: string[];
  sortBy: SortOption;
}
export interface DifficultyCounts {
  easy: number;
  medium: number;
  hard: number;
}
export interface ProblemContextType {
  problems: Problem[];
  filteredProblems: Problem[];
  filters: ProblemFilters;
  setFilters: React.Dispatch<React.SetStateAction<ProblemFilters>>;
  clearFilters: () => void;
  difficultyCounts: DifficultyCounts;
}

const ProblemContext = createContext<ProblemContextType | null>(null);

export const useProblems = () => {
  const context = useContext(ProblemContext);

  if (!context) {
    throw new Error("useProblems must be used inside ProblemProvider");
  }

  return context;
};

export default ProblemContext;
