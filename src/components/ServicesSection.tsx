"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ServiceGlyph } from "@/components/icons";
import { stripEmoji } from "@/lib/text";

// Semantic landing page mapping for key catering & event services
const SERVICE_PAGE_MAP: Record<string, string> = {
  "catering services": "/catering-services-delhi-ncr",
  "wedding host": "/wedding-catering-dwarka",
  "wedding": "/wedding-catering-dwarka",
  "birthday party": "/birthday-catering-dwarka",
  "birthday": "/birthday-catering-dwarka",
  "puja & kirtan": "/puja-kirtan-catering-delhi-ncr",
  "puja": "/puja-kirtan-catering-delhi-ncr",
  "floral decoration": "/services/floral-decoration",
  "floral": "/services/floral-decoration",
  "sound & dj setup": "/services/sound-dj-lighting",
  "sound": "/services/sound-dj-lighting",
  "dj": "/services/sound-dj-lighting",
  "small gathering": "/small-gathering-catering-dwarka",
  "corporate catering": "/corporate-catering-gurugram",
  "corporate": "/corporate-catering-gurugram",
  "stall booking": "/services/add-ons",
  "stall": "/services/add-ons",
  "event anchoring": "/services/add-ons",
  "anchoring": "/services/add-ons",
  "cooler rental": "/services/add-ons",
  "cooler": "/services/add-ons",
  "mattress rental": "/services/add-ons",
  "mattress": "/services/add-ons",
  "event management": "/services",
};

function getServiceLandingUrl(title: string): string {
  const lower = title.toLowerCase();
  for (const [key, url] of Object.entries(SERVICE_PAGE_MAP)) {
    if (lower.includes(key)) return url;
  }
  return "/services";
}

export function ServicesSection({
  services,
  onSelectService,
}: {
  services: any[];
  onSelectService?: (serviceTitle: string) => void;
}) {
  const handleEnquireService = (title: string) => {
    // 1. Trigger custom event or callback to preselect in form
    const event = new CustomEvent("select-service-enquiry", { detail: title });
    window.dispatchEvent(event);

    if (onSelectService) {
      onSelectService(title);
    }

    // 2. Smooth scroll to contact section
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="section scroll-mt-24 border-t border-stone-200 dark:border-stone-800">
      <div className="wrap">
        <div className="max-w-2xl">
          <h2 className="h2">Catering and event services</h2>
          <p className="lead mt-4">
            From multi-cuisine menus and live counters to floral décor and sound, everything for your event under one team.
          </p>
        </div>

        <div className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const landingUrl = getServiceLandingUrl(service.title);
            return (
              <div key={service.id} className="flex flex-col border-t border-stone-200 pt-6 dark:border-stone-800">
                <ServiceGlyph title={service.title} className="h-6 w-6 text-amber-700" />
                <h3 className="h3 mt-4">
                  <Link href={landingUrl} className="hover:text-amber-700 transition-colors">
                    {service.title}
                  </Link>
                </h3>
                <p className="body-sm mt-2 mb-5">{stripEmoji(service.description)}</p>
                <a
                  href={`/#contact?service=${encodeURIComponent(service.title)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleEnquireService(service.title);
                  }}
                  aria-label={`Enquire about ${service.title}`}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-stone-900 hover:text-amber-700 dark:text-white transition-colors"
                >
                  Enquire <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
