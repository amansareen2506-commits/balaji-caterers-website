import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { Briefcase, Phone, MessageCircle, CheckCircle2, MapPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "Corporate Catering in Noida & Greater Noida | Verma Caterers & Events",
  description:
    "Professional corporate catering services across Noida Sector 62, 125, 135 & Expressway. Executive buffets, conference lunches, high-tea & annual corporate meets.",
  alternates: {
    canonical: "https://vermacaterersevents.com/corporate-catering-noida",
  },
  openGraph: {
    title: "Corporate Catering in Noida & Greater Noida | Verma Caterers & Events",
    description:
      "Professional corporate catering services across Noida Sector 62, 125, 135 & Expressway. Executive buffets, conference lunches, high-tea & corporate galas.",
    url: "https://vermacaterersevents.com/corporate-catering-noida",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Corporate Catering in Noida",
      },
    ],
  },
};

export default async function CorporateCateringNoidaPage() {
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
            "name": "Corporate Catering Noida",
            "item": "https://vermacaterersevents.com/corporate-catering-noida"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Corporate Catering in Noida",
        "provider": {
          "@type": ["Caterer", "LocalBusiness"],
          "@id": "https://vermacaterersevents.com/#localbusiness",
          "name": "Verma Caterers & Events",
          "telephone": "+91-9810483544",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Dwarka Sector 5, Madhu Vihar",
            "addressLocality": "New Delhi",
            "postalCode": "110059",
            "addressCountry": "IN"
          }
        },
        "areaServed": {
          "@type": "Place",
          "name": "Noida, Sector 62, Sector 125, Expressway, IT Parks"
        },
        "description": "Executive corporate lunch buffets, seminar catering, conference high-tea, and annual corporate day dining across Noida IT and corporate sectors."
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
          <span className="text-stone-900 font-medium">Corporate Catering Noida</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        {/* Hero Banner */}
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Corporate Event & Buffet Catering in Noida
            </h1>
            <p className="lead">
              Serving MNCs, tech hubs, and corporate offices across Sector 62, Expressway, and Advant Navis. From executive packed meal boxes to multi-course leadership buffets and annual galas, we deliver punctual and hygienic food services.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Corporate%20Catering%20in%20Noida."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary h-12"
              >
                <MessageCircle className="w-4 h-4" /> Corporate WhatsApp Desk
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

        {/* Content Section */}
        <section className="wrap py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-stone-200">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="h2 mb-4">
                Tailored Corporate Dining Solutions for Noida Businesses
              </h2>
              <p className="body-sm mb-4">
                Corporate events require prompt timing, dietary customization, and immaculate presentation. Verma Caterers partners with corporate event planners across Noida to provide executive lunch setups, seminar tea breaks, and festive office celebrations with flexible menu configurations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Coverage Across Noida Sector 62, 125, 135 & Expressway",
                "Executive Buffets, Box Lunches & High-Tea Breaks",
                "Continental, Pan-Asian & Indian Multi-Cuisine Menus",
                "Punctual Delivery & Quick Professional Tear-Down",
                "FSSAI Certified Commercial Kitchen Hygiene",
                "Corporate Invoicing & Customized Service SLA"
              ].map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-stone-700">{feat}</span>
                </div>
              ))}
            </div>

            {/* Popular Corporate Formats */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <div className="h3">
                Popular Noida Corporate Catering Menus
              </div>
              <ul className="text-sm text-stone-700 space-y-2 list-disc pl-5 leading-relaxed">
                <li><strong>Executive High-Tea:</strong> Freshly brewed Filter Coffee & Tea, Cocktail Samosas, Assorted Finger Sandwiches, Blueberry Muffins & Cookies</li>
                <li><strong>Conference Lunch Buffet:</strong> Paneer Lababdar, Dal Makhani, Seasonal Subz, Jeera Rice, Tandoori Breads, Fresh Garden Salad & Gulab Jamun</li>
                <li><strong>Live Office Stalls:</strong> Live Pasta Counters, Street Chaat Counters & Mocktail Bars for Annual Meets</li>
              </ul>
            </div>

            {/* Cross-Link Explore Packages & Locations */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <h3 className="h3">
                Explore Catering Packages & Locations
              </h3>
              <p className="body-sm">
                Review per-plate estimates in our{" "}
                <Link href="/packages" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Catering Packages
                </Link>
                , explore our MNC catering in{" "}
                <Link href="/corporate-catering-gurugram" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Corporate Catering in Gurugram
                </Link>
                , or view wedding options in{" "}
                <Link href="/wedding-catering-noida" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering in Noida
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

