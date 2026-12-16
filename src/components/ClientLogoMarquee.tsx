"use client";

import { useEffect, useState } from "react";
import { Users } from "@/components/icons";

export default function ClientLogoMarquee() {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/clients", { signal: AbortSignal.timeout(8000) })
      .then((res) => (res.ok ? res.json() : ({} as any)))
      .then((data) => {
        if (data.clients) setClients(data.clients);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null; // optional section: render nothing until data exists (no skeleton that may never resolve)
  if (clients.length === 0) return null;

  const items = [...clients, ...clients, ...clients];

  return (
    <section className="overflow-hidden border-t border-stone-200 py-10 dark:border-stone-800" aria-label="Our clients">
      <div className="wrap">
        <h2 className="h3 text-xl">Trusted by corporate and private clients</h2>
      </div>
      <div className="mt-8 flex select-none">
        <div className="flex min-w-full items-center gap-16 whitespace-nowrap animate-[marquee_35s_linear_infinite] hover:[animation-play-state:paused]">
          {items.map((item, idx) =>
            item.logoUrl ? (
              <img
                key={`${item.id}-${idx}`}
                src={item.logoUrl}
                alt={item.name}
                className="h-10 w-auto max-w-[150px] shrink-0 object-contain opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0 dark:invert"
              />
            ) : (
              <span key={`${item.id}-${idx}`} className="shrink-0 text-sm font-medium text-stone-500">{item.name}</span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
