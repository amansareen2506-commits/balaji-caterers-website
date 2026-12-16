"use client";

import { useState, useEffect } from "react";
import { CategoryFilterBar } from "./CategoryFilterBar";
import { PortfolioSearchBar } from "./PortfolioSearchBar";
import { PortfolioGrid } from "./PortfolioGrid";
import { PortfolioCategoryData, PortfolioData } from "@/types/portfolio";

interface DynamicPortfolioSectionProps {
  initialCategories?: PortfolioCategoryData[];
  initialFeatured?: PortfolioData[];
  initialPortfolios?: PortfolioData[];
}

export function DynamicPortfolioSection({
  initialCategories = [],
  initialFeatured = [],
  initialPortfolios = [],
}: DynamicPortfolioSectionProps) {
  const [categories, setCategories] = useState<PortfolioCategoryData[]>(initialCategories);
  const [portfolios, setPortfolios] = useState<PortfolioData[]>(initialPortfolios);

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOption, setSortOption] = useState<string>("displayOrder");
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch categories client-side if missing
  useEffect(() => {
    if (initialCategories.length === 0) {
      fetch("/api/categories")
        .then((res) => res.json())
        .then((data) => {
          if (data.categories) setCategories(data.categories);
        })
        .catch(console.error);
    }
  }, [initialCategories]);

  // Fetch portfolios dynamically whenever category, search query, or sort option changes
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (activeCategory && activeCategory !== "all") params.set("category", activeCategory);
    if (searchQuery) params.set("search", searchQuery);
    if (sortOption) params.set("sort", sortOption);

    fetch(`/api/portfolios?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.portfolios) setPortfolios(data.portfolios);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeCategory, searchQuery, sortOption]);

  return (
    <div>
      <div className="max-w-2xl">
        <h2 className="h2">Our recent projects</h2>
        <p className="lead mt-4">Weddings, parties and corporate events we have catered and styled across Delhi NCR.</p>
      </div>

      <div className="mt-8 space-y-4">
        <CategoryFilterBar categories={categories} activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
        <PortfolioSearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} sortOption={sortOption} onSortChange={setSortOption} />
      </div>

      <div className="mt-10">
        <PortfolioGrid portfolios={portfolios} loading={loading} />
      </div>
    </div>
  );
}
