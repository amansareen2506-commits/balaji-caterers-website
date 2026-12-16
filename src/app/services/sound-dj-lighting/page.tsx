import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Footer } from "@/components/Footer";
import { PublicForm } from "@/components/PublicForm";
import { Music, CheckCircle2, Phone, MessageCircle, ArrowRight } from "@/components/icons";
import { BUSINESS_CONFIG, isOwnerValueSet } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sound, DJ & Concert Lighting Services | Verma Caterers & Events",
  description:
    "Professional JBL line-array sound systems, live event DJs, intelligent truss lighting, and stage acoustics for weddings, sangeets, and corporate galas in Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/services/sound-dj-lighting",
  },
};

export default function SoundDjLightingPage() {
  const startingPrice = "{{OWNER: starting price dj sound}}";
  const hasPrice = isOwnerValueSet(startingPrice);

  const inclusions = [
    "High-fidelity JBL line-array speaker setups & powered subwoofers",
    "Professional wedding and sangeet DJs with curated multi-genre playlists",
    "Sharpy moving-head beam lights, LED par washes, and truss staging",
    "Wireless microphones for event anchoring, toasts, and live vocalists",
    "Dedicated sound engineer and technician present throughout the event",
  ];

  return (
    <div className="min-h-screen bg-[#FBFAF7] dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col justify-between">
      <JsonLd crumbs={[["Services", "/services"], ["Sound, DJ & Lighting", "/services/sound-dj-lighting"]]} service="Sound systems, DJs and event lighting for weddings, sangeets and corporate events across Delhi NCR." />
      <Header />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-10 sm:py-14 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-stone-500 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-700">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-amber-700">Services</Link>
          <span>/</span>
          <span className="text-stone-800 dark:text-stone-200 font-bold">Sound, DJ & Lighting</span>
        </nav>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-5xl font-semibold text-stone-900 dark:text-white leading-tight">
              Sound Reinforcement, DJ & Event Lighting
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              Elevate your wedding sangeet, cocktail party, or corporate event with pristine acoustics and intelligent ambient illumination. We deploy professional line arrays and intelligent lighting for unforgettable celebrations.
            </p>

            {hasPrice && (
              <div className="inline-block">
                <span className="text-xs text-stone-500 uppercase font-bold">Packages start from:</span>
                <p className="text-2xl font-semibold text-amber-700">₹{startingPrice}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://wa.me/919810483544?text=Hi%2C%20I%20am%20interested%20in%20sound%2C%20DJ%20and%20lighting%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
              <a
                href="#contact"
                className="btn-primary"
              >
                Get a Free Quote
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-stone-900 p-6 rounded-xl border border-stone-200 dark:border-stone-800 space-y-4">
            <h2 className="text-sm font-bold text-stone-900 dark:text-white">
              Equipment & Service Inclusions
            </h2>
            <ul className="space-y-3">
              {inclusions.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-stone-600 dark:text-stone-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-stone-100 dark:border-stone-800">
              <Link
                href="/portfolio/jbl-line-array-concert-dj-lighting"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline"
              >
                View Featured Project: JBL Line Array Concert DJ Setup <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        <section id="contact" className="bg-white dark:bg-stone-900 rounded-xl p-8 sm:p-12 border border-stone-200 dark:border-stone-800">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                Book DJ & Sound Setup
              </h2>
              <p className="text-xs text-stone-500">
                Let us know your event venue and expected gathering to tailor the sound system.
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
