"use client";

import { useEffect, useState } from "react";
import { Building2 } from "@/components/icons";

export default function VenuePartnerMarquee() {
  const [venues, setVenues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/venues", { signal: AbortSignal.timeout(8000) })
      .then((res) => (res.ok ? res.json() : ({} as any)))
      .then((data) => {
        if (data.venues) setVenues(data.venues);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null; // optional section: render nothing until data exists (no skeleton that may never resolve)
  if (venues.length === 0) return null;

  const items = [...venues, ...venues]; // doubled for a seamless loop

  return (
    <section className="overflow-hidden border-t border-stone-200 py-10 dark:border-stone-800" aria-label="Venue partners">
      <div className="wrap">
        <h2 className="h3 text-xl">Our venue partners</h2>
      </div>
      <div className="mt-8 flex select-none">
        <div className="flex min-w-full items-center gap-14 whitespace-nowrap animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
          {items.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={item.websiteUrl || "#"}
              target={item.websiteUrl ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-3 text-stone-600 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
            >
              {item.logoUrl ? (
                <img src={item.logoUrl} alt="" className="h-9 w-auto max-w-[120px] object-contain" />
              ) : (
                <Building2 className="h-6 w-6" />
              )}
              <span className="text-sm font-medium">{item.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
