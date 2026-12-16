import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { MapPin, Phone, MessageCircle, CheckCircle2 } from "@/components/icons";

export const metadata: Metadata = {
  title: "Wedding Catering in Gurugram | Verma Caterers & Events",
  description:
    "Verma Caterers offers luxury wedding catering in Gurugram, DLF Phase 1-5, Golf Course Road, Sohna Road & Cyber City. Royal food buffets, live counters & decor.",
  alternates: {
    canonical: "https://vermacaterersevents.com/wedding-catering-gurugram",
  },
  openGraph: {
    title: "Wedding Catering in Gurugram | Verma Caterers & Events",
    description:
      "Verma Caterers offers luxury wedding catering in Gurugram, DLF Phase 1-5, Golf Course Road, Sohna Road & Cyber City. Royal food buffets, live counters & decor.",
    url: "https://vermacaterersevents.com/wedding-catering-gurugram",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Wedding Catering Gurugram",
      },
    ],
  },
};

export default async function WeddingCateringGurugramPage() {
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
            "name": "Wedding Catering Gurugram",
            "item": "https://vermacaterersevents.com/wedding-catering-gurugram"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Wedding Catering in Gurugram",
        "provider": {
          "@type": ["Caterer", "LocalBusiness"],
          "@id": "https://vermacaterersevents.com/#localbusiness",
          "name": "Verma Caterers & Events",
          "telephone": "+91-9810483544"
        },
        "areaServed": {
          "@type": "Place",
          "name": "Gurugram, Haryana, Delhi NCR"
        },
        "description": "Luxury wedding catering services for farmhouses, banquet halls, and outdoor venues in Gurugram, DLF, and Golf Course Road."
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
          <span className="text-stone-900 font-medium">Wedding Catering Gurugram</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Premium Wedding Catering in Gurugram
            </h1>
            <p className="lead">
              Serving Gurugram’s finest wedding venues, farmhouses, and banquet halls. Verma Caterers delivers executive presentation, rich traditional recipes, live international counters, and flawless hospitality.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Wedding%20Catering%20in%20Gurugram."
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
                Luxury Catering Solutions for Gurugram Weddings
              </h2>
              <p className="body-sm mb-4">
                Whether hosting a grand reception at a Sohna Road farmhouse or an intimate sangeet in DLF Phase 5, Verma Caterers tailors every detail to your vision. We specialize in royal Indian buffets, live pasta & Mexican stations, and premium presentation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "DLF Phase 1-5 & Golf Course Road Coverage",
                "Farmhouse & Outdoor Lawn Catering Setup",
                "Live International & Regional Food Counters",
                "Luxury Crockery & Fine Dining Tableware",
                "Trained Chefs & Uniformed Professional Service",
                "Complete Event Management & Mandap Decor"
              ].map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-stone-700">{feat}</span>
                </div>
              ))}
            </div>

            {/* Cross-Link Explore Packages & Locations */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <h3 className="h3">
                Explore Catering Packages & Regional Hubs
              </h3>
              <p className="body-sm">
                Review transparent pricing on our{" "}
                <Link href="/packages" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Catering Packages & Pricing
                </Link>
                , discover our dedicated services for{" "}
                <Link href="/corporate-catering-gurugram" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Corporate Catering in Gurugram
                </Link>
                , or view{" "}
                <Link href="/wedding-catering-dwarka" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering in Dwarka
                </Link>{" "}
                and{" "}
                <Link href="/catering-services-delhi-ncr" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Delhi NCR Catering Services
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
