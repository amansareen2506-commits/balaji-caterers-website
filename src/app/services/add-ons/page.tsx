import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { Sparkles, CheckCircle2, MessageCircle, Phone, Snowflake, Mic, Layers, ShieldCheck } from "@/components/icons";
import { BUSINESS_CONFIG, isOwnerValueSet } from "@/lib/config";

export const metadata: Metadata = {
  title: "Event Add-Ons & Rentals | Verma Caterers & Events",
  description:
    "Event infrastructure add-ons: cooler rentals, professional event anchors/emcees, mattress seating setups, and custom food stalls across Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/services/add-ons",
  },
};

export default function EventAddOnsPage() {
  const addOns = [
    {
      title: "Commercial Cooler & Misting Fan Rentals",
      desc: "High-capacity jumbo evaporative coolers and misting fans to keep guests cool during summer outdoor weddings and lawn events.",
      price: "{{OWNER: starting price cooler rental}}",
      icon: Snowflake,
    },
    {
      title: "Professional Event Anchoring & Emcees",
      desc: "Charismatic bilingual anchors to coordinate sangeet ceremonies, couple entries, games, and announcements.",
      price: "{{OWNER: starting price anchoring}}",
      icon: Mic,
    },
    {
      title: "Gadda & Mattress Floor Seating Setups",
      desc: "Traditional Indian seating arrangements with premium white linen, bolsters, and masnads for Mehendi, Haldi, or Kirtan gatherings.",
      price: "{{OWNER: starting price mattress setup}}",
      icon: Layers,
    },
    {
      title: "Custom Food Stalls & Canopy Booking",
      desc: "Branded live counters, wooden carts, and decorative food stalls fabricated to match your event theme.",
      price: "{{OWNER: starting price stalls}}",
      icon: Sparkles,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FBFAF7] dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col justify-between">
      <JsonLd crumbs={[["Services", "/services"], ["Event Add-Ons & Rentals", "/services/add-ons"]]} service="Event anchoring, cooler rentals, mattress rentals and other event add-ons across Delhi NCR." />
      <Header />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-10 sm:py-14 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-stone-500 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-700">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-amber-700">Services</Link>
          <span>/</span>
          <span className="text-stone-800 dark:text-stone-200 font-bold">Event Add-Ons</span>
        </nav>

        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl font-semibold text-stone-900 dark:text-white">
            Event Add-Ons & Equipment Rentals
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            From temperature management and traditional seating to engaging anchors, we supply essential event rentals to make your celebration seamless across Delhi NCR.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {addOns.map((item, idx) => {
            const Icon = item.icon;
            const hasPrice = isOwnerValueSet(item.price);
            return (
              <div
                key={idx}
                className="bg-white dark:bg-stone-900 rounded-xl p-8 border border-stone-200 dark:border-stone-800 flex flex-col justify-between group hover:border-amber-500/40 transition-all"
              >
                <div className="space-y-4">
                  <Icon className="h-6 w-6 text-amber-700" />
                  <h2 className="text-xl font-bold text-stone-900 dark:text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                  {hasPrice ? (
                    <div>
                      <span className="text-xs text-stone-400 uppercase font-bold">Starts from</span>
                      <p className="text-lg font-bold text-amber-700">₹{item.price}</p>
                    </div>
                  ) : (
                    <span className="text-xs text-stone-500 font-medium">Custom quotation upon request</span>
                  )}
                  <a
                    href="#contact"
                    className="btn-primary"
                  >
                    Get a Free Quote
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Form */}
        <section id="contact" className="bg-white dark:bg-stone-900 rounded-xl p-8 sm:p-12 border border-stone-200 dark:border-stone-800">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                Enquire for Add-Ons & Rentals
              </h2>
              <p className="text-xs text-stone-500">
                Specify your rental dates, quantities, and delivery location.
              </p>
            </div>
            <PublicForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
