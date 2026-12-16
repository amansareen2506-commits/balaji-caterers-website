import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { MapPin, Phone, MessageCircle, CheckCircle2 } from "@/components/icons";

export const metadata: Metadata = {
  title: "Birthday Party Catering in Dwarka | Verma Caterers & Events",
  description:
    "Specialized birthday catering services in Dwarka, Delhi. Delicious finger foods, live burger/pizza stalls, pasta counters, mocktails & custom birthday menus.",
  alternates: {
    canonical: "https://vermacaterersevents.com/birthday-catering-dwarka",
  },
  openGraph: {
    title: "Birthday Party Catering in Dwarka | Verma Caterers & Events",
    description:
      "Specialized birthday catering services in Dwarka, Delhi. Live counters, finger foods & custom birthday party buffets.",
    url: "https://vermacaterersevents.com/birthday-catering-dwarka",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Birthday Party Catering in Dwarka",
      },
    ],
  },
};

export default async function BirthdayCateringDwarkaPage() {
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
            "name": "Birthday Catering Dwarka",
            "item": "https://vermacaterersevents.com/birthday-catering-dwarka"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Birthday Party Catering in Dwarka",
        "provider": {
          "@type": ["Caterer", "LocalBusiness"],
          "@id": "https://vermacaterersevents.com/#localbusiness",
          "name": "Verma Caterers & Events",
          "telephone": "+91-9810483544"
        },
        "areaServed": {
          "@type": "Place",
          "name": "Dwarka, Delhi NCR"
        },
        "description": "Fun, high-energy birthday party catering with live counters, finger foods, and dessert bars across Dwarka."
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
          <span className="text-stone-900 font-medium">Birthday Catering Dwarka</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Birthday Party Catering Services in Dwarka
            </h1>
            <p className="lead">
              Make birthday celebrations memorable with fun live food stalls, kids-special snack platters, live pasta counters, and royal dinner buffets across Dwarka.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Birthday%20Party%20Catering."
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
                Exciting Food Counters & Menus for All Ages
              </h2>
              <p className="body-sm mb-4">
                From 1st birthday milestones to 50th jubilee celebrations, we customize party menus with kids' favorite finger foods, mocktails, and decadent dessert spreads.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Live Pizza, Pasta & Noodle Stalls",
                "Kid-Friendly Finger Food Platters",
                "Live Popcorn & Chocolate Fountain Setup",
                "Theme Balloon & Stage Decoration Packages",
                "Compact House Party & Banquet Buffets",
                "Attentive Waiters & Quick Service Setup"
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
