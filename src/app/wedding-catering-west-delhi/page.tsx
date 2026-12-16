import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { Sparkles, Phone, MessageCircle, CheckCircle2, MapPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "Wedding Catering in West Delhi | Verma Caterers & Events",
  description:
    "Top wedding and marriage caterers across West Delhi, Janakpuri, Rajouri Garden, Punjabi Bagh & Paschim Vihar. Grand royal multi-cuisine buffets, live stalls & decor.",
  alternates: {
    canonical: "https://vermacaterersevents.com/wedding-catering-west-delhi",
  },
  openGraph: {
    title: "Wedding Catering in West Delhi | Verma Caterers & Events",
    description:
      "Top wedding and marriage caterers across West Delhi, Janakpuri, Rajouri Garden, Punjabi Bagh & Paschim Vihar. Grand royal multi-cuisine buffets, live stalls & decor.",
    url: "https://vermacaterersevents.com/wedding-catering-west-delhi",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Wedding Catering in West Delhi",
      },
    ],
  },
};

export default async function WeddingCateringWestDelhiPage() {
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
            "name": "Wedding Catering West Delhi",
            "item": "https://vermacaterersevents.com/wedding-catering-west-delhi"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Wedding Catering in West Delhi",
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
          "name": "West Delhi, Janakpuri, Rajouri Garden, Punjabi Bagh, Paschim Vihar"
        },
        "description": "Authentic wedding banquet catering, live Old Delhi chaat counters, pure desi ghee wedding buffets, and stage decor across West Delhi."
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
          <span className="text-stone-900 font-medium">Wedding Catering West Delhi</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        {/* Hero Banner */}
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Grand Wedding Catering Services in West Delhi
            </h1>
            <p className="lead">
              Bringing royal culinary heritage to marriage functions in Janakpuri, Rajouri Garden, Punjabi Bagh, and Paschim Vihar. Famous for our pure desi ghee North Indian wedding buffets and bustling live street-food counters.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Wedding%20Catering%20in%20West%20Delhi."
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
                Authentic Taste & Royal Presentation in West Delhi
              </h2>
              <p className="body-sm mb-4">
                West Delhi weddings celebrate rich North Indian flavours, lavish chaat spreads, and heart-warming hospitality. Verma Caterers has served hundreds of families across Janakpuri, Rajouri Garden, and Punjabi Bagh community halls, banquets, and farmhouses with pristine hygiene and authentic spices.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Full Coverage across Janakpuri, Rajouri Garden & Punjabi Bagh",
                "100% Pure Desi Ghee & Fresh Dairy Ingredients",
                "Live Chandni Chowk Style Chaat & Golgappa Counters",
                "Comprehensive Chafing Dish & Crockery Service Setup",
                "Strict FSSAI Certified Kitchen & Uniformed Staff",
                "Custom Menus for 100 to 2500+ Wedding Guests"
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
                Popular West Delhi Wedding Menu Highlights
              </div>
              <ul className="text-sm text-stone-700 space-y-2 list-disc pl-5 leading-relaxed">
                <li><strong>Live Chaat & Starters:</strong> Aloo Tikki with Chhole, Dahi Bhalla Papdi, Paneer Tikka Tandoori, Chilly Paneer & Mocktail Station</li>
                <li><strong>Royal Main Course:</strong> Dal Makhani, Paneer Tikka Masala, Malai Kofta, Mix Veg, Stuffed Naan, Laccha Paratha & Pulao</li>
                <li><strong>Halwai Desserts:</strong> Hot Desi Ghee Jalebi with Rabri, Moong Dal Halwa, Gulab Jamun & Kesar Kulfi Falooda</li>
              </ul>
            </div>

            {/* Cross-Link Explore Packages & Guides */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <h3 className="h3">
                Explore Catering Menus & Regional Hubs
              </h3>
              <p className="body-sm">
                Review transparent pricing on our{" "}
                <Link href="/packages" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Catering Packages & Pricing
                </Link>
                , discover our adjacent services in{" "}
                <Link href="/wedding-catering-dwarka" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering in Dwarka
                </Link>
                , or view{" "}
                <Link href="/wedding-catering-gurugram" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering Gurugram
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

