import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { Sparkles, Phone, MessageCircle, CheckCircle2, MapPin, Star } from "@/components/icons";

export const metadata: Metadata = {
  title: "Wedding Catering in Dwarka | Verma Caterers & Events",
  description:
    "Verma Caterers provides royal wedding catering in Dwarka Sector 1 to 24, Madhu Vihar, Palam & Delhi NCR. Live counters, authentic North/South Indian buffets & mandap decor.",
  alternates: {
    canonical: "https://vermacaterersevents.com/wedding-catering-dwarka",
  },
  openGraph: {
    title: "Wedding Catering in Dwarka | Verma Caterers & Events",
    description:
      "Verma Caterers provides royal wedding catering in Dwarka Sector 1 to 24, Madhu Vihar, Palam & Delhi NCR. Live counters, authentic buffets & mandap decor.",
    url: "https://vermacaterersevents.com/wedding-catering-dwarka",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Wedding Catering Dwarka",
      },
    ],
  },
};

export default async function WeddingCateringDwarkaPage() {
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
            "name": "Wedding Catering Dwarka",
            "item": "https://vermacaterersevents.com/wedding-catering-dwarka"
          }
        ]
      },
      {
        "@type": "FoodEstablishment",
        "@id": "https://vermacaterersevents.com/#business",
        "name": "Verma Caterers & Events",
        "url": "https://vermacaterersevents.com/",
        "logo": "https://vermacaterersevents.com/verma-logo-512.png",
        "image": "https://vermacaterersevents.com/verma-logo-512.png",
        "telephone": "+91-9810483544",
        "email": "bookings@vermacaterersevents.com",
        "priceRange": "₹₹",
        "servesCuisine": ["North Indian", "Continental", "Chinese", "Street Food", "Desserts"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Madhu Vihar, Dwarka Sector 5",
          "addressLocality": "New Delhi",
          "postalCode": "110059",
          "addressRegion": "Delhi",
          "addressCountry": "IN"
        },
        "areaServed": ["Dwarka", "West Delhi", "South Delhi", "Gurugram", "Noida", "Greater Noida"]
      },
      {
        "@type": "Service",
        "name": "Wedding Catering in Dwarka",
        "provider": {
          "@type": ["Caterer", "LocalBusiness"],
          "@id": "https://vermacaterersevents.com/#localbusiness",
          "name": "Verma Caterers & Events",
          "telephone": "+91-9810483544",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Dwarka Sector 5, Madhu Vihar",
            "addressLocality": "Dwarka, New Delhi",
            "postalCode": "110059",
            "addressCountry": "IN"
          }
        },
        "areaServed": {
          "@type": "Place",
          "name": "Dwarka, Delhi NCR"
        },
        "description": "Premium wedding catering services, live food counters, royal buffet menus, and grand mandap decorations across Dwarka Sectors 1-24."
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
          <span className="text-stone-900 font-medium">Wedding Catering Dwarka</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        {/* Hero Banner */}
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Royal Wedding Catering Services in Dwarka
            </h1>
            <p className="lead">
              Elevate your wedding celebration with Dwarka’s most trusted caterers. From authentic North & South Indian royal buffets to live chaat and fusion mocktail counters, we craft unforgettable culinary experiences for your special day.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Wedding%20Catering%20in%20Dwarka."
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

        {/* Content Section */}
        <section className="wrap py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-stone-200">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="h2 mb-4">
                Why Choose Verma Caterers for Marriage Functions in Dwarka?
              </h2>
              <p className="body-sm mb-4">
                Planning a wedding in Dwarka requires attention to authentic regional flavors, impeccable hygiene, and prompt service. Verma Caterers brings over 15 years of culinary expertise, offering tailormade vegetarian and multi-cuisine wedding packages across Dwarka Sectors 1 to 24, Palam, and Janakpuri.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "100% Pure Veg & Pure Desi Ghee Options",
                "Live Chaat, Dosa, & Global Fusion Stalls",
                "Complete Crockery, Service Staff & Buffet Setup",
                "Stage & Floral Decor Integration Available",
                "Hygiene Certified Chefs & Uniformed Servers",
                "Customized Menus for 50 to 2000+ Guests"
              ].map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-stone-700">{feat}</span>
                </div>
              ))}
            </div>

            {/* Menu Highlights */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <div className="h3">
                Popular Dwarka Wedding Menu Highlights
              </div>
              <ul className="text-sm text-stone-700 space-y-2 list-disc pl-5 leading-relaxed">
                <li><strong>Starters:</strong> Paneer Tikka, Hara Bhara Kabab, Spring Rolls, Dahi Ke Kebab & Mocktails</li>
                <li><strong>Main Course:</strong> Dal Makhani, Paneer Butter Masala, Malai Kofta, Mix Veg, Kashmiri Pulao & Assorted Naans</li>
                <li><strong>Desserts:</strong> Hot Gulab Jamun, Moong Dal Halwa, Rabri Jalebi & Live Ice Cream Counters</li>
              </ul>
            </div>

            {/* Cross-Link Explore Packages & Guides */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <h3 className="h3">
                Explore Catering Menus & Regional Guides
              </h3>
              <p className="body-sm">
                Planning your wedding across different venues in Delhi NCR? Review our per-plate pricing in our{" "}
                <Link href="/packages" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Catering Packages
                </Link>
                , read our expert{" "}
                <Link href="/blogs/wedding-catering-menu-guide-dwarka" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Dwarka Wedding Menu Guide
                </Link>
                , or view luxury setups for{" "}
                <Link href="/wedding-catering-gurugram" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering in Gurugram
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
