import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { MapPin, Phone, MessageCircle, CheckCircle2 } from "@/components/icons";

export const metadata: Metadata = {
  title: "Puja & Kirtan Catering in Delhi NCR | Verma Caterers & Events",
  description:
    "Pure-veg and satvik catering for Mata Ki Chowki, Sundarkand, Griha Pravesh & Havans in Dwarka, Delhi NCR. No onion-garlic options with authentic prashad & thalis.",
  alternates: {
    canonical: "https://vermacaterersevents.com/puja-kirtan-catering-delhi-ncr",
  },
  openGraph: {
    title: "Puja & Kirtan Catering in Delhi NCR | Verma Caterers & Events",
    description:
      "Pure-veg and satvik catering for Mata Ki Chowki, Sundarkand, Griha Pravesh & Havans in Dwarka, Delhi NCR. No onion-garlic options with authentic prashad & thalis.",
    url: "https://vermacaterersevents.com/puja-kirtan-catering-delhi-ncr",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Puja & Kirtan Satvik Catering Delhi NCR",
      },
    ],
  },
};

export default async function PujaKirtanCateringDelhiNcrPage() {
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
            "name": "Puja & Kirtan Catering",
            "item": "https://vermacaterersevents.com/puja-kirtan-catering-delhi-ncr"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Puja & Kirtan Satvik Catering",
        "provider": {
          "@type": ["Caterer", "LocalBusiness"],
          "@id": "https://vermacaterersevents.com/#localbusiness",
          "name": "Verma Caterers & Events",
          "telephone": "+91-9810483544"
        },
        "areaServed": {
          "@type": "Place",
          "name": "Delhi NCR, Dwarka, Gurugram"
        },
        "description": "Specialized Satvik and pure vegetarian catering without onion and garlic for religious functions, Havans, and Kirtans."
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
          <span className="text-stone-900 font-medium">Puja & Kirtan Catering</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Satvik & Pure Veg Puja Catering in Delhi NCR
            </h1>
            <p className="lead">
              Specialized Satvik (No Onion, No Garlic) catering services for Mata Ki Chowki, Sundarkand, Griha Pravesh, Havan, and religious functions across Delhi, Gurgaon, & Dwarka.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Puja%20/%20Satvik%20Catering."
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
                100% Pure Satvik Meals Prepared with Devotion & Hygiene
              </h2>
              <p className="body-sm mb-4">
                We respect the spiritual sanctity of your religious ceremonies. Our specialized kitchen team prepares authentic prasadam and Satvik feast menus strictly without onion or garlic, using pure Ghee and premium spices.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Strict No Onion & No Garlic Satvik Recipes",
                "Pure Desi Ghee Halwa, Poori & Chana Prasadam",
                "Dedicated Pure Veg Utensils & Kitchen Vessel Setup",
                "Timely Delivery Before Puja Ritual Completion",
                "Buffet & Thali Packaging Options Available",
                "Warm & Respectful Service Staff"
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
