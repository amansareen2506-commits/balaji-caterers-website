import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { MapPin, Phone, MessageCircle, CheckCircle2 } from "@/components/icons";

export const metadata: Metadata = {
  title: "Corporate Catering in Gurugram | Verma Caterers & Events",
  description:
    "Professional corporate catering in Gurugram Cyber City, Udyog Vihar & Golf Course Extension. Executive lunch boxes, corporate galas & seminar buffets.",
  alternates: {
    canonical: "https://vermacaterersevents.com/corporate-catering-gurugram",
  },
  openGraph: {
    title: "Corporate Catering in Gurugram | Verma Caterers & Events",
    description:
      "Professional corporate catering in Gurugram Cyber City, Udyog Vihar & Golf Course Extension. Executive lunch boxes, corporate galas & seminar buffets.",
    url: "https://vermacaterersevents.com/corporate-catering-gurugram",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Corporate Catering in Gurugram",
      },
    ],
  },
};

export default async function CorporateCateringGurugramPage() {
  let settings: any = null;
  let services: any[] = [];
  try {
    settings = await prisma.siteSetting.findUnique({ where: { id: "default" } });
    services = await prisma.service.findMany({ where: { isActive: true }, orderBy: { displayOrder: "asc" } });
  } catch (e) {}

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://vermacaterersevents.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Corporate Catering Gurugram",
            "item": "https://vermacaterersevents.com/corporate-catering-gurugram"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Corporate Catering in Gurugram",
        "provider": {
          "@type": ["Caterer", "LocalBusiness"],
          "@id": "https://vermacaterersevents.com/#localbusiness",
          "name": "Verma Caterers & Events",
          "telephone": "+91-9810483544"
        },
        "areaServed": {
          "@type": "Place",
          "name": "Gurugram, Cyber City, Udyog Vihar"
        },
        "description": "Executive corporate lunch buffets, seminar catering, annual day celebrations, and high-tea snacks in Gurugram business hubs."
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#FBFAF7] text-stone-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Header />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="wrap pt-6 text-sm text-stone-500"><div className="flex items-center gap-2">
          <Link href="/" className="hover:text-amber-700 transition-colors">Home</Link>
          <span className="text-stone-400">/</span>
          <span className="text-stone-900 font-medium">Corporate Catering Gurugram</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Corporate Catering & Event Dining in Gurugram
            </h1>
            <p className="lead">
              Professional corporate lunches, executive buffet spreads, annual company galas, and office high-tea boxes delivered with corporate precision across Gurugram.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Corporate%20Catering%20in%20Gurugram."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary h-12"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
              </a>
              <a
                href="tel:+919810483544"
                className="btn-secondary h-12"
              >
                <Phone className="w-4 h-4" /> Call +91 98104 83544
              </a>
            </div>
          </div>
        </section>

        <section className="wrap py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-stone-200">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="h2 mb-4">
                Punctual & High-Standard Dining Solutions for Businesses
              </h2>
              <p className="body-sm mb-4">
                Impress your clients and leadership team with gourmet spreads, live live counters, and sanitized packaging tailored for IT parks, MNC offices, and corporate conventions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Executive Packed Lunches & Bento Boxes",
                "Live Live Pasta & Mocktail Bar Stalls",
                "GST Invoice & Corporate Billing Support",
                "Uniformed Waitstaff & On-Site Setup",
                "Strict Hygiene & Temperature Maintenance",
                "Custom Menus for Board Meetings & Product Launches"
              ].map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-stone-700">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <PublicForm whatsappNumber="919810483544" availableServices={services} settings={settings} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
