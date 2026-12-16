import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { Sparkles, Phone, MessageCircle, CheckCircle2, MapPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "Wedding Catering in Noida & Greater Noida | Verma Caterers & Events",
  description:
    "Verma Caterers offers luxury wedding catering across Noida Sector 15 to 137, Expressway & Greater Noida. Authentic multi-cuisine royal buffets, live counters & decor.",
  alternates: {
    canonical: "https://vermacaterersevents.com/wedding-catering-noida",
  },
  openGraph: {
    title: "Wedding Catering in Noida & Greater Noida | Verma Caterers & Events",
    description:
      "Verma Caterers offers luxury wedding catering across Noida Sector 15 to 137, Expressway & Greater Noida. Authentic multi-cuisine royal buffets, live counters & decor.",
    url: "https://vermacaterersevents.com/wedding-catering-noida",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Wedding Catering in Noida",
      },
    ],
  },
};

export default async function WeddingCateringNoidaPage() {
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
            "name": "Wedding Catering Noida",
            "item": "https://vermacaterersevents.com/wedding-catering-noida"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Wedding Catering in Noida & Greater Noida",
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
          "name": "Noida, Greater Noida, Expressway, Uttar Pradesh"
        },
        "description": "Premium marriage catering, live fusion stations, grand banquet dining, and mandap decor across Noida Sectors 18, 50, 62, 137, and Greater Noida."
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
          <span className="text-stone-900 font-medium">Wedding Catering Noida</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        {/* Hero Banner */}
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Wedding Catering in Noida & Greater Noida
            </h1>
            <p className="lead">
              Crafting unforgettable wedding dining experiences across Noida banquets, farmhouses, and luxury societies. From authentic North & South Indian multi-course feasts to live interactive culinary stalls, we ensure complete hospitality and hygiene excellence.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Wedding%20Catering%20in%20Noida."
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
                Why Choose Verma Caterers for Noida Weddings?
              </h2>
              <p className="body-sm mb-4">
                Weddings in Noida and Greater Noida demand grand presentation, diverse regional flavours, and flawless logistics. Verma Caterers brings over 15 years of experience delivering authentic pure vegetarian feasts, live tandoor and chaat counters, and bespoke food styling tailored for Noida’s premier residential communities and wedding venues.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Coverage Across Noida Sector 15-137 & Greater Noida",
                "100% Pure Veg & Pure Desi Ghee Preparation",
                "Live Chaat, Pasta, Dim Sum & Regional Stalls",
                "Complete Buffet Setup, Luxury Crockery & Chafing Dishes",
                "FSSAI Certified Hygiene & Trained Uniformed Servers",
                "Customized Menus for 100 to 2000+ Guests"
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
                Popular Noida Wedding Menu Highlights
              </div>
              <ul className="text-sm text-stone-700 space-y-2 list-disc pl-5 leading-relaxed">
                <li><strong>Welcome Drinks & Starters:</strong> Blue Lagoon Mocktail, Paneer Tikka Shashlik, Dahi Ke Kebab, Veg Kurkure & Crispy Corn</li>
                <li><strong>Main Course:</strong> Dal Bukhara, Shahi Paneer, Dum Aloo Kashmiri, Pindi Chana, Peas Pulao & Tandoori Breads</li>
                <li><strong>Dessert Buffet:</strong> Hot Gulab Jamun, Moong Dal Halwa, Rabri Malpua & Gourmet Ice Cream Counters</li>
              </ul>
            </div>

            {/* Cross-Link Explore Packages & Guides */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <h3 className="h3">
                Explore Catering Menus & Regional Hubs
              </h3>
              <p className="body-sm">
                Review transparent per-plate pricing on our{" "}
                <Link href="/packages" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Catering Packages & Pricing
                </Link>
                , discover corporate options on{" "}
                <Link href="/corporate-catering-noida" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Corporate Catering in Noida
                </Link>
                , or view our regional services in{" "}
                <Link href="/wedding-catering-dwarka" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering Dwarka
                </Link>{" "}
                and{" "}
                <Link href="/wedding-catering-gurugram" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering Gurugram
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

