import Link from "next/link";
import { PortfolioData } from "@/types/portfolio";

export function PortfolioCard({ portfolio }: { portfolio: PortfolioData }) {
  let coverUrl = (portfolio.coverImage || "/new-logo.webp").replace(/\.(jpg|jpeg|png)$/i, ".webp");
  if (coverUrl.includes("/api/media/")) coverUrl += "?w=600";

  return (
    <Link href={`/portfolio/${portfolio.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800">
        <img
          src={coverUrl}
          alt={portfolio.altText || portfolio.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4">
        {portfolio.category && <p className="text-sm text-stone-500">{portfolio.category.categoryName}</p>}
        <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight line-clamp-2 transition-colors group-hover:text-amber-700">
          {portfolio.title}
        </h3>
        <p className="body-sm mt-2 line-clamp-2">{portfolio.shortDescription}</p>
      </div>
    </Link>
  );
}
