"use client";

import { PortfolioCard } from "./PortfolioCard";
import { PortfolioData } from "@/types/portfolio";

const GRID = "grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3";

export function PortfolioGrid({ portfolios, loading = false }: { portfolios: PortfolioData[]; loading?: boolean }) {
  if (loading && portfolios.length === 0) {
    return (
      <div className={GRID} aria-busy="true">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <div className="skeleton aspect-[4/3] rounded-xl" />
            <div className="skeleton mt-4 h-4 w-24" />
            <div className="skeleton mt-2 h-6 w-4/5" />
            <div className="skeleton mt-2 h-4 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (!portfolios || portfolios.length === 0) {
    return <p className="py-10 text-stone-500">No projects match your search. Try another keyword or category.</p>;
  }

  return (
    <div className={`${GRID} transition-opacity ${loading ? "opacity-60" : ""}`}>
      {portfolios.map((p) => (
        <PortfolioCard key={p.id} portfolio={p} />
      ))}
    </div>
  );
}
