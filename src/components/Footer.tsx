"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  MessageCircle,
  Share2,
  MapPin,
  Phone,
  Mail,
  X,
} from "@/components/icons";

const DEFAULT_FOOTER = {
  aboutText:
    "Verma Caterers & Events offers premium wedding, corporate, and private party catering with veg and non-veg menus, with pure-veg, Jain and satvik options on request. Serving Dwarka, West Delhi, South Delhi, Gurugram, Noida & Greater Noida (Delhi NCR).",
  locationText: "Dwarka Sector 5, Madhu Vihar, New Delhi 110059",
  mapsUrl: "https://maps.google.com/?q=Verma+Caterers+Dwarka+Sector+5",
  phone: "+91 98104 83544",
  email: "bookings@vermacaterersevents.com",
  copyrightText: `© ${new Date().getFullYear()} Verma Caterers & Events. All rights reserved.`,
  privacyPolicy: "We respect your privacy and are committed to protecting your personal data.",
  termsOfService: "Terms and conditions apply to all catering bookings and event contracts.",
  refundPolicy: "Refunds are processed according to our cancellation and booking timeline.",
  cancellationPolicy: "Advance booking amounts are refundable up to 14 days before the event.",
  cookiePolicy: "We use essential cookies to maintain security and improve user experience.",
  disclaimer: "All event setups, menus, and equipment rentals are subject to booking availability.",
};

export function Footer() {
  const [footer, setFooter] = useState<any>(DEFAULT_FOOTER);
  const [socials, setSocials] = useState<any[]>([]);
  const [logoUrl, setLogoUrl] = useState<string>("/verma-logo-dark.webp");

  // Policy Modal state
  const [activePolicy, setActivePolicy] = useState<{ title: string; content: string } | null>(null);

  useEffect(() => {
    fetch("/api/footer")
      .then((res) => res.json())
      .then((data) => {
        if (data.footer) setFooter(data.footer);
        if (data.socialLinks) setSocials(data.socialLinks);
        if (data.siteSettings?.logoUrl) setLogoUrl(data.siteSettings.logoUrl);
      })
      .catch((err) => console.error("Footer fetch failed:", err));
  }, []);

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "facebook": return <Facebook className="w-4 h-4" />;
      case "instagram": return <Instagram className="w-4 h-4" />;
      case "youtube": return <Youtube className="w-4 h-4" />;
      case "linkedin": return <Linkedin className="w-4 h-4" />;
      case "x":
      case "twitter": return <Twitter className="w-4 h-4" />;
      case "whatsapp": return <MessageCircle className="w-4 h-4" />;
      default: return <Share2 className="w-4 h-4" />;
    }
  };

  const legalPolicies = [
    { name: "Privacy Policy", content: footer.privacyPolicy },
    { name: "Terms & Conditions", content: footer.termsOfService },
    { name: "Refund Policy", content: footer.refundPolicy },
    { name: "Cancellation Policy", content: footer.cancellationPolicy },
    { name: "Cookie Policy", content: footer.cookiePolicy },
    { name: "Disclaimer", content: footer.disclaimer },
  ];

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activePolicy) {
        setActivePolicy(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePolicy]);

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Packages", href: "/packages" },
    { label: "Gallery", href: "/gallery" },
    { label: "Portfolio", href: "/#portfolio" },
    { label: "Blog", href: "/blogs" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];
  const locationLinks = [
    { label: "Wedding catering, Dwarka", href: "/wedding-catering-dwarka" },
    { label: "Wedding catering, Gurugram", href: "/wedding-catering-gurugram" },
    { label: "Wedding catering, Noida", href: "/wedding-catering-noida" },
    { label: "Wedding catering, South Delhi", href: "/wedding-catering-south-delhi" },
    { label: "Wedding catering, West Delhi", href: "/wedding-catering-west-delhi" },
    { label: "Corporate catering, Noida", href: "/corporate-catering-noida" },
    { label: "Corporate catering, Gurugram", href: "/corporate-catering-gurugram" },
    { label: "Delhi NCR catering", href: "/catering-services-delhi-ncr" },
    { label: "Birthday catering, Dwarka", href: "/birthday-catering-dwarka" },
    { label: "Satvik and puja catering", href: "/puja-kirtan-catering-delhi-ncr" },
    { label: "Small gatherings", href: "/small-gathering-catering-dwarka" },
  ];
  const linkCls = "text-stone-400 hover:text-white transition-colors";
  const headCls = "text-sm font-medium text-white mb-4";

  return (
    <footer className="bg-stone-900 text-stone-400 text-sm">
      <div className="wrap py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <img src={logoUrl || "/verma-logo-dark.webp"} alt="Verma Caterers logo" className="h-14 w-auto max-w-[220px] object-contain object-left" />
            <p className="mt-5 max-w-sm leading-relaxed">{footer.aboutText}</p>
            {socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-5">
                {socials.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${link.platform} page`}
                    className={linkCls}
                  >
                    {getPlatformIcon(link.platform)}
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className={headCls}>Explore</h2>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Catering by location" className="md:col-span-3">
            <h2 className={headCls}>Catering by location</h2>
            <ul className="space-y-3">
              {locationLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className={headCls}>Contact</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <a href={footer.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${linkCls} leading-relaxed`}>
                  {footer.locationText}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" />
                <a href={`tel:${footer.phone.replace(/[^0-9+]/g, "")}`} className={linkCls}>{footer.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" />
                <a href={`mailto:${footer.email}`} className={`${linkCls} break-all`}>{footer.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-stone-800 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-stone-500">{footer.copyrightText}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {legalPolicies.map((policy) => (
              <button key={policy.name} onClick={() => setActivePolicy({ title: policy.name, content: policy.content })} className={linkCls}>
                {policy.name}
              </button>
            ))}
            <button onClick={() => window.dispatchEvent(new Event("open-cookie-preferences"))} className={linkCls}>
              Cookie preferences
            </button>
          </div>
        </div>
      </div>

      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePolicy.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4"
          onClick={(e) => e.target === e.currentTarget && setActivePolicy(null)}
        >
          <div className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white text-stone-800 shadow-xl dark:bg-stone-900 dark:text-stone-100">
            <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4 dark:border-stone-800">
              <h2 className="text-base font-semibold">{activePolicy.title}</h2>
              <button onClick={() => setActivePolicy(null)} aria-label="Close" className="-mr-2 p-2 text-stone-500 hover:text-stone-900 dark:hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3 overflow-y-auto px-6 py-5 text-sm leading-relaxed">
              {activePolicy.content.split("\n").map((line, i) => {
                if (line.startsWith("# ")) return <h3 key={i} className="mt-2 text-lg font-semibold">{line.replace("# ", "")}</h3>;
                if (line.startsWith("## ")) return <h4 key={i} className="mt-2 font-semibold">{line.replace("## ", "")}</h4>;
                if (!line.trim()) return null;
                return <p key={i} className="text-stone-600 dark:text-stone-300">{line}</p>;
              })}
            </div>
            <div className="flex justify-end border-t border-stone-200 px-6 py-4 dark:border-stone-800">
              <button onClick={() => setActivePolicy(null)} className="btn-primary">Close</button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
