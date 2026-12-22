import { useProblems } from "../../../context/ProblemContext";

const toSlug = (tag: string) => tag.trim().toLowerCase().replace(/\s+/g, "-");

const PopularTopics = () => {
  const { problems, filters, setFilters } = useProblems();

  const counts = new Map<string, number>();
  for (const tag of problems.flatMap((p) => p.tags)) {
    counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }

  // 12 most used tags
  const popular = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 12);

  const toggleTag = (slug: string) =>
    setFilters((prev) => ({
      ...prev,
      tags: prev.tags.includes(slug)
        ? prev.tags.filter((t) => t !== slug)
        : [...prev.tags, slug],
    }));

  return (
    <div className="px-4 py-4 border border-gray-300 rounded-lg flex flex-col gap-2">
      <span className="text-lg font-bold">Popular tags</span>
      <div className="flex flex-wrap gap-2 text-[12px]">
        {popular.map(([name, count]) => {
          const slug = toSlug(name);
          const active = filters.tags.includes(slug);

          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => toggleTag(slug)}
              className={`flex items-center border gap-2 px-2 py-1 rounded-md cursor-pointer ${
                active
                  ? "border-black bg-gray-100"
                  : "border-gray-300 hover:bg-gray-50"
              }`}
            >
              <span className="text-black/90">{name}</span>
              <span className="text-gray-400">{count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PopularTopics;