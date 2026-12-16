"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { stripEmoji } from "@/lib/text";
import { HeroSectionData } from "@/types/hero";

interface HeroSectionProps {
  hero: HeroSectionData | null;
  phone?: string;
  whatsapp?: string;
}

export function HeroSection({
  hero,
  phone = "+91 98104 83544",
  whatsapp = "919810483544",
}: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Fallbacks if DB hero is null or disabled
  const isEnabled = hero?.isEnabled ?? true;
  const badgeShow = hero?.badgeShow ?? true;
  const badgeText = hero?.badgeText || "Weddings · Catering · Event Management";

  const rawHeading = hero?.heading || "Exceptional Events. Unforgettable Experiences.";
  let headlinePart1 = rawHeading;
  let headlinePart2 = hero?.headingHighlight || "";

  if (!headlinePart2 && rawHeading.includes(".")) {
    const parts = rawHeading.split(".");
    headlinePart1 = parts[0].trim() + ".";
    headlinePart2 = parts.slice(1).join(".").trim();
  }

  const subheading =
    hero?.subheading ||
    "Fine culinary artistry, authentic regional flavors, and bespoke event management for luxury weddings and grand celebrations across Delhi NCR.";
  const primaryBtnText = hero?.primaryBtnText || "Request Tasting & Quote";
  const primaryBtnLink = hero?.primaryBtnLink || "#contact";
  const secondaryBtnText = hero?.secondaryBtnText || "Explore Menus";
  const secondaryBtnLink = hero?.secondaryBtnLink || "/packages";

  // Statistics counters (strictly 3 stats: Events, Experience, Families - no 100% stat)
  const statistics =
    hero?.statistics && hero.statistics.length > 0
      ? hero.statistics.filter((s) => s.isEnabled && !s.title.toLowerCase().includes("satisfaction") && !s.number.includes("100%"))
      : [
          { id: "s1", icon: "", number: "500+", title: "Grand Events Executed", sortOrder: 1 },
          { id: "s2", icon: "", number: "15+", title: "Years Culinary Craft", sortOrder: 2 },
          { id: "s3", icon: "", number: "1,000+", title: "Delighted Families", sortOrder: 3 },
        ];

  const slides =
    hero?.images && hero.images.length > 0
      ? hero.images.filter((img) => img.isEnabled)
      : [
          {
            id: "i1",
            imageUrl: "/grand_wedding_decor/3dce2ebd-b344-485c-80e0-88cad120d299.webp",
            altText: "Grand Royal Wedding Mandap by Verma Caterers",
            caption: "Royal Wedding Mandap & Floral Decor",
          },
          {
            id: "i2",
            imageUrl: "/grand_wedding_decor/7b473ea8-3932-41ab-bac7-910973b59980.webp",
            altText: "Lavish Food Buffets & Live Counters",
            caption: "Lavish Food Buffets & Live Counters",
          },
          {
            id: "i3",
            imageUrl: "/grand_wedding_decor/93f97c61-cb64-4b24-b9ed-3cef9082b0f4.webp",
            altText: "Floral Stage Design & Ambient Lighting",
            caption: "Floral Stage Design & Ambient Lighting",
          },
          {
            id: "i4",
            imageUrl: "/grand_wedding_decor/fd3ad0c0-af52-4014-9461-a00f49abc506.webp",
            altText: "Luxury Event Seating & Reception Arrangement",
            caption: "Complete Event Management Execution",
          },
        ];

  const autoPlay = hero?.sliderAutoPlay ?? true;
  const speed = hero?.sliderSpeed || 5000;

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, speed);
    return () => clearInterval(interval);
  }, [autoPlay, speed, slides.length]);

  if (!isEnabled) return null;

  const slide = slides[currentSlide];

  return (
    <section className="bg-[#FBFAF7] text-stone-900 dark:bg-stone-950 dark:text-white">
      <div className="mx-auto w-full max-w-7xl px-6 pt-10 pb-10 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="rise text-4xl font-semibold leading-[1.06] tracking-tight text-balance sm:text-6xl">
            {stripEmoji(headlinePart1)}
            {headlinePart2 && <span className="block text-stone-400 dark:text-stone-500">{stripEmoji(headlinePart2)}</span>}
          </h1>

          <p className="rise mx-auto mt-5 max-w-xl text-lg leading-relaxed text-stone-600 dark:text-stone-300" style={{ animationDelay: "0.12s" }}>
            {stripEmoji(subheading)}
          </p>

          <div className="rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "0.24s" }}>
            <Link href={primaryBtnLink} className="btn-primary h-12 px-6 text-base">
              {stripEmoji(primaryBtnText)} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={secondaryBtnLink} className="btn-ghost h-12 text-base">
              {stripEmoji(secondaryBtnText)}
            </Link>
          </div>
        </div>

        <div className="reveal mt-12">
          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-3xl bg-stone-200 dark:bg-stone-800">
            {slides.map((s, i) => (
              <Image
                key={s.id || i}
                src={s.imageUrl}
                alt={s.altText || "Verma Caterers event"}
                fill
                priority={i === 0}
                sizes="(max-width: 1280px) 100vw, 1216px"
                className={`object-cover transition-opacity duration-700 ${i === currentSlide ? "opacity-100" : "opacity-0"}`}
                aria-hidden={i !== currentSlide}
              />
            ))}
          </div>
          {slide?.caption && <p className="mt-3 text-center text-sm text-stone-500 dark:text-stone-400">{stripEmoji(slide.caption)}</p>}
        </div>

        {statistics.length > 0 && (
          <dl className="rise mx-auto mt-10 grid max-w-3xl grid-cols-3 border-t border-stone-200 pt-8 text-center dark:border-stone-800" style={{ animationDelay: "0.6s" }}>
            {statistics.slice(0, 3).map((stat, sIdx) => (
              <div key={stat.id || sIdx} className="px-2">
                <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{stat.number}</dd>
                <dt className="mt-1 text-sm text-stone-500 dark:text-stone-400">{stripEmoji(stat.title)}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
