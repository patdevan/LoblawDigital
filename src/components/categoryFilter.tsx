"use client";

interface CategoryFilterProps {
  categories: readonly string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap items-center gap-2">
      {categories.map((category) => {
        const selected = category === selectedCategory;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelectCategory(category)}
            className={`rounded-full border px-4 py-2 text-sm font-medium capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
              selected
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {category}
          </button>
        );
      })}
      {selectedCategory !== null && (
        <button
          type="button"
          onClick={() => onSelectCategory(null)}
          className="rounded-full px-3 py-2 text-sm font-medium text-slate-700 underline underline-offset-2 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          Clear filter
        </button>
      )}
    </div>
  );
}
