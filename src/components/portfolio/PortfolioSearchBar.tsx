"use client";

import { Search, X } from "@/components/icons";

interface Props {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortOption: string;
  onSortChange: (sort: string) => void;
}

export function PortfolioSearchBar({ searchQuery, onSearchChange, sortOption, onSortChange }: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="relative sm:max-w-sm sm:flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input
          id="portfolio-search-input"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects"
          aria-label="Search projects"
          className="field pl-10 pr-10"
        />
        {searchQuery && (
          <button onClick={() => onSearchChange("")} aria-label="Clear search" className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-stone-400 hover:text-stone-700">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <select
        id="portfolio-sort-select"
        value={sortOption}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort projects"
        className="field sm:w-48"
      >
        <option value="displayOrder">Default order</option>
        <option value="featured">Featured first</option>
        <option value="latest">Latest first</option>
        <option value="oldest">Oldest first</option>
        <option value="title">A to Z</option>
      </select>
    </div>
  );
}
