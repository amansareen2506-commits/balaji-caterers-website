import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { MapPin, Phone, MessageCircle, CheckCircle2 } from "@/components/icons";

export const metadata: Metadata = {
  title: "Catering Services in Delhi NCR | Verma Caterers & Events",
  description:
    "Catering and event management across Dwarka, West Delhi, South Delhi, Gurugram, Noida & Greater Noida (Delhi NCR). Veg and non-veg menus, with pure-veg, Jain and satvik options on request.",
  alternates: {
    canonical: "https://vermacaterersevents.com/catering-services-delhi-ncr",
  },
  openGraph: {
    title: "Catering Services in Delhi NCR | Verma Caterers & Events",
    description:
      "Catering and event management across Dwarka, West Delhi, South Delhi, Gurugram, Noida & Greater Noida (Delhi NCR). Veg and non-veg menus, with pure-veg, Jain and satvik options on request.",
    url: "https://vermacaterersevents.com/catering-services-delhi-ncr",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Best Catering Services Delhi NCR",
      },
    ],
  },
};

export default async function CateringServicesDelhiNcrPage() {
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
            "name": "Catering Services Delhi NCR",
            "item": "https://vermacaterersevents.com/catering-services-delhi-ncr"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Catering Services in Delhi NCR",
        "provider": {
          "@type": ["Caterer", "LocalBusiness"],
          "@id": "https://vermacaterersevents.com/#localbusiness",
          "name": "Verma Caterers & Events",
          "telephone": "+91-9810483544"
        },
        "areaServed": {
          "@type": "Place",
          "name": "Delhi NCR, India"
        },
        "description": "Comprehensive catering and event management services for weddings, corporate galas, family get-togethers, and religious events across Delhi NCR."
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
          <span className="text-stone-900 font-medium">Catering Services Delhi NCR</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Best Catering Services in Delhi NCR
            </h1>
            <p className="lead">
              Full-service catering solutions for weddings, corporate events, birthday bashes, and private parties across the entire Capital Region.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Catering%20Services%20in%20Delhi%20NCR."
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
                Delhi NCR’s Premier Multi-Cuisine Caterers
              </h2>
              <p className="body-sm mb-4">
                With over 15+ years of operational excellence, Shree Balaji / Verma Caterers is Delhi NCR's trusted catering brand.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Custom Multi-Cuisine Menus",
                "Live Tandoor, Chaat & International Counters",
                "Complete Buffet Equipment & Crockery Setup",
                "Professional Uniformed Hospitality Staff",
                "FSSAI Certified Kitchen & Hygiene Standards",
                "Event Management & Decor Integration"
              ].map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-stone-700">{feat}</span>
                </div>
              ))}
            </div>

            {/* Cross-Link Hub */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <h3 className="h3">
                Explore Catering Packages & Specific Locations
              </h3>
              <p className="body-sm">
                Looking for specialized regional menus? Check our per-plate estimates in{" "}
                <Link href="/packages" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Catering Packages
                </Link>
                , or view localized event solutions for{" "}
                <Link href="/wedding-catering-dwarka" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering in Dwarka
                </Link>
                ,{" "}
                <Link href="/wedding-catering-gurugram" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering in Gurugram
                </Link>
                , and{" "}
                <Link href="/puja-kirtan-catering-delhi-ncr" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Satvik Puja & Kirtan Catering
                </Link>.
              </p>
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
