import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { prisma } from "@/lib/prisma";
import { Sparkles, Phone, MessageCircle, CheckCircle2, MapPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "Wedding Catering in South Delhi | Verma Caterers & Events",
  description:
    "Luxury wedding catering across South Delhi, Chattarpur farmhouses, Vasant Kunj, Saket & Greater Kailash. Bespoke royal buffets, gourmet live counters & mandap decor.",
  alternates: {
    canonical: "https://vermacaterersevents.com/wedding-catering-south-delhi",
  },
  openGraph: {
    title: "Wedding Catering in South Delhi | Verma Caterers & Events",
    description:
      "Luxury wedding catering across South Delhi, Chattarpur farmhouses, Vasant Kunj, Saket & Greater Kailash. Bespoke royal buffets, gourmet live counters & mandap decor.",
    url: "https://vermacaterersevents.com/wedding-catering-south-delhi",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Wedding Catering in South Delhi",
      },
    ],
  },
};

export default async function WeddingCateringSouthDelhiPage() {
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
            "name": "Wedding Catering South Delhi",
            "item": "https://vermacaterersevents.com/wedding-catering-south-delhi"
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Wedding Catering in South Delhi",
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
          "name": "South Delhi, Chattarpur, Vasant Kunj, Saket, Greater Kailash"
        },
        "description": "Bespoke wedding and farmhouse banquet catering, gourmet live stations, luxury crockery, and floral decor in South Delhi."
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
          <span className="text-stone-900 font-medium">Wedding Catering South Delhi</span>
        </div>
      </nav>

      <main className="flex-grow pb-10">
        {/* Hero Banner */}
        <section className="wrap pt-6 pb-8 sm:pb-10"><div className="space-y-5 max-w-3xl">
            <h1 className="h1">
              Bespoke Wedding Catering Services in South Delhi
            </h1>
            <p className="lead">
              Elevating farmhouse weddings and luxury banquet receptions across Chattarpur, Vasant Kunj, and Greater Kailash. We combine gourmet multi-cuisine recipes with artistic presentation and seasoned banquet hospitality.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hello%20Verma%20Caterers!%20I%20want%20to%20enquire%20about%20Wedding%20Catering%20in%20South%20Delhi."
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
                Signature Farmhouse & Banquet Catering in South Delhi
              </h2>
              <p className="body-sm mb-4">
                South Delhi celebrations often feature expansive outdoor lawns, designer pavilions, and demanding guest palates. Verma Caterers brings 15+ years of wedding management expertise, deploying dedicated live kitchens, signature tandoors, and luxury dining presentation for weddings of every scale.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                "Chattarpur Farmhouses, Vasant Kunj & Saket Coverage",
                "Grand Multi-Cuisine Royal Buffets (Indian, Pan-Asian, Continental)",
                "Live Chaat Bazaar, Woodfired Pizza & Artisan Counters",
                "Luxury Chafing Dishes, Fine Bone China & Linen Styling",
                "Hygiene Certified Head Chefs & White-Glove Service Crew",
                "Complete Event Coordination, Mandap & Stage Decor Available"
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
                Popular South Delhi Wedding Menu Highlights
              </div>
              <ul className="text-sm text-stone-700 space-y-2 list-disc pl-5 leading-relaxed">
                <li><strong>Starters:</strong> Tandoori Malai Paneer, Avocado Chaat Tartlets, Galouti Kebab with Ulte Tawe Ka Paratha & Fruit Cocktails</li>
                <li><strong>Main Course:</strong> Slow-Cooked Dal Makhani, Paneer Lababdar, Subz Diwani Handi, Amritsari Kulcha & Zafrani Pulao</li>
                <li><strong>Desserts:</strong> Kesari Jalebi with Rabri, Baked Rasgulla, Moong Dal Halwa & Belgian Chocolate Live Waffle Station</li>
              </ul>
            </div>

            {/* Cross-Link Explore Packages & Guides */}
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <h3 className="h3">
                Explore Catering Menus & Regional Hubs
              </h3>
              <p className="body-sm">
                Check transparent prices in our{" "}
                <Link href="/packages" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Catering Packages
                </Link>
                , browse our regional wedding catering in{" "}
                <Link href="/wedding-catering-gurugram" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering Gurugram
                </Link>
                , or view{" "}
                <Link href="/wedding-catering-dwarka" className="font-medium underline underline-offset-2 hover:text-amber-700">
                  Wedding Catering Dwarka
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

