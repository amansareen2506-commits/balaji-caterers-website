"use client";

import { PortfolioCategoryData } from "@/types/portfolio";

interface Props {
  categories: PortfolioCategoryData[];
  activeCategory: string; // slug or "all"
  onSelectCategory: (slug: string) => void;
}

export function CategoryFilterBar({ categories, activeCategory, onSelectCategory }: Props) {
  const valid = categories.filter((c) => (c._count?.portfolios !== undefined ? c._count.portfolios > 0 : true));
  const tabs = [{ id: "all", slug: "all", categoryName: "All" }, ...valid];

  return (
    <div className="-mx-6 overflow-x-auto px-6 scrollbar-hide" role="tablist" aria-label="Project categories">
      <div className="flex min-w-max gap-2">
        {tabs.map((cat) => {
          const selected = activeCategory === cat.slug;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={selected}
              onClick={() => onSelectCategory(cat.slug)}
              className={`h-9 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                selected
                  ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                  : "text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-900"
              }`}
            >
              {cat.categoryName}
            </button>
          );
        })}
      </div>
    </div>
  );
}
