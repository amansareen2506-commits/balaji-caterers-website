import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { MapPin, Phone, MessageCircle, CheckCircle2 } from "@/components/icons";

export const metadata: Metadata = {
  title: "Small Gathering Catering in Dwarka | Verma Caterers & Events",
  description:
    "Intimate family gathering catering in Dwarka, Delhi. Mini buffets, live snack counters, housewarmings, anniversary parties & get-togethers.",
  alternates: {
    canonical: "https://vermacaterersevents.com/small-gathering-catering-dwarka",
  },
  openGraph: {
    title: "Small Gathering Catering in Dwarka | Verma Caterers & Events",
    description:
      "Intimate family gathering catering in Dwarka, Delhi. Mini buffets, live snack counters, housewarmings, anniversary parties & get-togethers.",
    url: "https://vermacaterersevents.com/small-gathering-catering-dwarka",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Small Gathering Catering in Dwarka",
      },
    ],
  },
};

export default async function SmallGatheringCateringDwarkaPage() {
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
            "name": "Small Gathering Catering",
            "item": "https://vermacaterersevents.com/small-gathering-catering-dwarka"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Small Gathering & House Party Catering in Dwarka",
        "provider": {
          "@type": ["Caterer", "LocalBusiness"],
          "@id": "https://vermacaterersevents.com/#localbusiness",
          "name": "Verma Caterers & Events",
          "telephone": "+91-9810483544"
        },
        "areaServed": {
          "@type": "Place",
          "name": "Dwarka, New Delhi"
        },
        "description": "Customized mini-buffets, snack boxes, and home party catering packages for 20 to 100 guests in Dwarka."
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
          <span className="text-stone-900 font-medium">Small Gathering Catering</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Small Gathering & Home Party Catering in Dwarka
            </h1>
            <p className="lead">
              Hosting a house party, kitty party, or intimate family get-together in Dwarka? We deliver piping hot, fresh, restaurant-quality food boxes and live buffet setups starting from just 20 guests.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Small%20Gathering%20Catering%20in%20Dwarka."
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
                Hassle-Free Home Catering for 20 to 100 Guests
              </h2>
              <p className="body-sm mb-4">
                No party is too small for grand flavor. We handle cooking, delivery, warmers, and service staff so you can relax and enjoy your guests.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Minimum Order Starting from 20 Guests",
                "Hot Food Box Delivery or Mini Buffet Setup",
                "Customized Veg & Snack Menu Combinations",
                "Disposable Cutlery & Serving Utensils Included",
                "Prompt On-Time Delivery Across Dwarka",
                "Affordable Per-Plate Pricing"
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
