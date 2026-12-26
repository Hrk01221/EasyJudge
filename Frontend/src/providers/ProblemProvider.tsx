import { useMemo, useState, type ReactNode } from "react";
import ProblemContext, {
  type Problem,
  type ProblemFilters,
  type SortOption,
} from "../context/ProblemContext";
import { problems } from "../data/problems";

const initialFilters: ProblemFilters = {
  search: "",
  status: "Any",
  difficulty: "Any",
  tags: [],
  sortBy: "default",
};

// "Dynamic Programming" -> "dynamic-programming"
const toSlug = (tag: string) => tag.trim().toLowerCase().replace(/\s+/g, "-");

// null = keep the original order
const comparators: Record<
  SortOption,
  ((a: Problem, b: Problem) => number) | null
> = {
  default: null,
  newest: (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  oldest: (a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt),
  "most-solved": (a, b) => b.solved - a.solved,
  "least-solved": (a, b) => a.solved - b.solved,
  "rating-asc": (a, b) => a.rating - b.rating,
  "rating-desc": (a, b) => b.rating - a.rating,
  "name-asc": (a, b) => a.title.localeCompare(b.title),
  "name-desc": (a, b) => b.title.localeCompare(a.title),
};

export const ProblemProvider = ({ children }: { children: ReactNode }) => {
  const [filters, setFilters] = useState<ProblemFilters>(initialFilters);

  const filteredProblems = useMemo(() => {
    const search = filters.search.toLowerCase().trim();
    const selectedTags = filters.tags.map(toSlug);

    const result = problems.filter((problem) => {
      const matchesSearch =
        problem.title.toLowerCase().includes(search) ||
        problem.id.toLowerCase().includes(search) ||
        problem.tags.some((tag) => tag.toLowerCase().includes(search));

      const matchesStatus =
        filters.status === "Any" || problem.status === filters.status;

      const matchesDifficulty =
        filters.difficulty === "Any" ||
        problem.difficulty === filters.difficulty;

      const problemTags = problem.tags.map(toSlug);
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => problemTags.includes(tag));

      return matchesSearch && matchesStatus && matchesDifficulty && matchesTags;
    });

    const compare = comparators[filters.sortBy];
    // filter() already returned a copy, so sorting won't mutate `problems`
    return compare ? result.sort(compare) : result;
  }, [filters]);

  const clearFilters = () => setFilters(initialFilters);

  const difficultyCounts = useMemo(() => {
    return problems.reduce(
      (counts, problem) => {
        const difficulty = problem.difficulty.toLowerCase() as
          | "easy"
          | "medium"
          | "hard";
        counts[difficulty]++;
        return counts;
      },
      { easy: 0, medium: 0, hard: 0 },
    );
  }, []);

  return (
    <ProblemContext.Provider
      value={{ problems, difficultyCounts, filteredProblems, filters, setFilters, clearFilters }}
    >
      {children}
    </ProblemContext.Provider>
  );
};
