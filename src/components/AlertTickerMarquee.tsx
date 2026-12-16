"use client";

import { useEffect, useState } from "react";
import { X, ArrowRight } from "@/components/icons";

export function AlertTickerMarquee() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    fetch("/api/header")
      .then((res) => res.json())
      .then((data) => {
        if (data.alerts && data.alerts.length > 0) {
          setAlerts(data.alerts);
        }
      })
      .catch(console.error);
  }, []);

  if (closed || alerts.length === 0) return null;

  const scrollSpeed = (alerts[0].speed || 30) * (alerts.length * 0.8);
  const items = [...alerts, ...alerts, ...alerts]; // repeated for a seamless loop

  return (
    <div role="region" aria-label="Announcements" className="relative flex w-full items-center overflow-hidden border-b border-amber-200/70 bg-amber-50 text-sm text-stone-800 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200">
      <div className="relative flex h-9 flex-1 items-center overflow-hidden pr-12">
        <div className="inline-block whitespace-nowrap hover:[animation-play-state:paused]" style={{ animation: `marqueeAnim ${scrollSpeed}s linear infinite` }}>
          {items.map((item, idx) => {
            const content = (
              <span className="inline-flex items-center gap-1.5">
                {item.text}
                {item.redirectUrl && <ArrowRight className="h-3.5 w-3.5" />}
              </span>
            );
            return (
              <span key={`${item.id}-${idx}`} className="mx-10 inline-block">
                {item.redirectUrl ? (
                  <a href={item.redirectUrl} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </span>
            );
          })}
        </div>
      </div>

      <button
        onClick={() => setClosed(true)}
        aria-label="Dismiss announcements"
        className="absolute right-0 top-0 flex h-9 w-11 items-center justify-center bg-amber-50 text-stone-500 hover:text-stone-900 dark:bg-stone-900"
      >
        <X className="h-4 w-4" />
      </button>

      <style dangerouslySetInnerHTML={{ __html: "@keyframes marqueeAnim { 0% { transform: translate3d(0,0,0); } 100% { transform: translate3d(-33.33333%,0,0); } }" }} />
    </div>
  );
}
