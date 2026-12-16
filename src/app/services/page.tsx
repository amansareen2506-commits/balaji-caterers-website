import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { Utensils, Sparkles, Music, ArrowRight } from "@/components/icons";
import { BUSINESS_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Catering & Event Management Services | Verma Caterers & Events",
  description:
    "Explore our complete range of catering, wedding planning, floral decor, DJ sound systems, and event rentals across Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/services",
  },
};

export default function ServicesPage() {
  const serviceList = [
    {
      title: "Wedding Catering",
      desc: "Lavish multi-course wedding banquets with live interactive chaat, pasta, and tandoor counters.",
      link: "/wedding-catering-dwarka",
      icon: Utensils,
    },
    {
      title: "Floral Decoration & Stage Mandap",
      desc: "Bespoke floral arches, candle-lit mandaps, bridal pathways, and luxury designer stage themes.",
      link: "/services/floral-decoration",
      icon: Sparkles,
    },
    {
      title: "Sound, DJ & Event Lighting",
      desc: "Concert-grade sound reinforcement, intelligent truss lighting, haze effects, and premium DJ consoles.",
      link: "/services/sound-dj-lighting",
      icon: Music,
    },
    {
      title: "Corporate Catering",
      desc: "Punctual executive buffets, conference tea spreads, and corporate cocktail gala dining in Delhi & Gurugram.",
      link: "/corporate-catering-gurugram",
      icon: Utensils,
    },
    {
      title: "Birthday & Private Gatherings",
      desc: "Lively themed children and adult birthday parties with live snack counters, sliders, and dessert spreads.",
      link: "/birthday-catering-dwarka",
      icon: Sparkles,
    },
    {
      title: "Event Add-Ons & Rentals",
      desc: "Cooler rentals, event anchoring, mattress seating, and professional stall booking services.",
      link: "/services/add-ons",
      icon: Sparkles,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd crumbs={[["Services", "/services"]]} service="Catering, decoration, sound, lighting and end-to-end event management across Delhi NCR." />
      <Header />
      <main className="flex-1">
        <section className="wrap pt-10 pb-8 sm:pt-14">
          <h1 className="h1 max-w-3xl">Catering and event services</h1>
          <p className="lead mt-4 max-w-2xl">
            {BUSINESS_CONFIG.foodPositioning} Serving {BUSINESS_CONFIG.canonicalServiceAreas}.
          </p>
        </section>

        <section className="wrap pb-10 sm:pb-14">
          <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {serviceList.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="flex flex-col border-t border-stone-200 pt-6 dark:border-stone-800">
                  <Icon className="h-6 w-6 text-amber-700" />
                  <h2 className="h3 mt-4">
                    <Link href={s.link} className="hover:text-amber-700 transition-colors">{s.title}</Link>
                  </h2>
                  <p className="body-sm mt-2 mb-5">{s.desc}</p>
                  <Link href={s.link} className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-stone-900 hover:text-amber-700 dark:text-white transition-colors">
                    View details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        <section id="contact" className="section scroll-mt-24 border-t border-stone-200 dark:border-stone-800">
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="h2">Request a custom quote</h2>
              <p className="lead mt-4">Share your event details and our event manager will get back to you with options.</p>
            </div>
            <div className="lg:col-span-7">
              <PublicForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
