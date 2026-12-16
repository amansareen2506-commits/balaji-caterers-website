import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Scale, ArrowLeft, Mail, Phone, MapPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "Terms of Service | Verma Caterers & Events Delhi NCR",
  description:
    "Terms of Service for Verma Caterers & Events. Review our booking policy, guest count finalization, payment schedules, and cancellation terms in Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | Verma Caterers & Events Delhi NCR",
    description:
      "Terms of Service governing catering, floral décor, DJ sound setups, and event management bookings across Delhi NCR.",
    url: "https://vermacaterersevents.com/terms-of-service",
    siteName: "Verma Caterers & Events",
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header />

      <main className="flex-grow pt-6 pb-10">
        <div className="mx-auto w-full max-w-3xl px-6 py-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-stone-500 flex items-center gap-2">
            <Link href="/" className="hover:text-amber-700 transition-colors">Home</Link>
            <span className="text-stone-400">/</span>
            <span className="text-stone-800 dark:text-stone-200 font-semibold">Terms of Service</span>
          </nav>

          <div className=" space-y-8">
            <div className="border-b border-stone-200 dark:border-stone-800 pb-6">
              <h1 className="h1">
                Terms of Service
              </h1>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-2">
                Effective Date: January 1, 2026
              </p>
            </div>

            <div className="prose dark:prose-invert max-w-none space-y-6 text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
              <p>
                Welcome to <strong>Verma Caterers &amp; Events</strong> (owned and operated by Sandeep Verma). By contracting our wedding catering, birthday celebration, corporate party, floral decoration, sound and DJ setup, cooler rental, or complete event management services across Delhi NCR, you agree to comply with the terms and conditions outlined below.
              </p>

              <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white pt-4">
                1. Event Booking &amp; Advance Confirmation
              </h2>
              <p>
                All catering and event bookings require an advance token deposit to lock in calendar dates, secure culinary staff, and lock in raw ingredient rates. The reservation is considered confirmed only upon mutual agreement on the initial proposal and receipt of the booking advance.
              </p>

              <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white pt-4">
                2. Guest Count &amp; Menu Finalization
              </h2>
              <p>
                To maintain the highest hygiene, culinary quality, and fresh food preparation standards:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Final guaranteed guest counts must be confirmed at least 48 hours prior to the function date.</li>
                <li>Billing is calculated based on the guaranteed guest count or the actual guest count served, whichever is greater.</li>
                <li>Custom live counters, fusion stalls, and special menu adjustments should be finalized during the planning consultation.</li>
              </ul>

              <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white pt-4">
                3. Payment Schedule
              </h2>
              <p>
                Payment milestones are structured transparently:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Booking deposit upon contract signing.</li>
                <li>Intermediate payment prior to event commencement to fund vendor procurements (produce, dairy, floral inventory).</li>
                <li>Final settlement upon successful execution of the event on the same day.</li>
              </ul>

              <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white pt-4">
                4. Cancellation &amp; Rescheduling Policy
              </h2>
              <p>
                If an event must be rescheduled or cancelled due to unforeseen circumstances or emergencies, the host must notify Sandeep Verma as early as possible. While we make every effort to accommodate alternate dates without penalties, costs incurred for perishable supplies, non-refundable venue deposits, or customized decor setups already fabricated may be deducted from the advance.
              </p>

              <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white pt-4">
                5. Contact &amp; Grievance Redressal
              </h2>
              <p>
                For questions regarding contracts, bespoke agreements, or invoice settlements, please reach out directly:
              </p>
              <div className="bg-[#FBFAF7] dark:bg-stone-800/60 p-6 rounded-xl border border-stone-200/60 dark:border-stone-800 space-y-2.5 text-xs sm:text-sm">
                <p className="font-bold text-stone-900 dark:text-white text-base">Verma Caterers &amp; Events</p>
                <p className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
                  <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Dwarka Sector 5, Madhu Vihar, New Delhi, Delhi 110059</span>
                </p>
                <p className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
                  <Phone className="w-4 h-4 text-amber-700 shrink-0" />
                  <a href="tel:+919810483544" className="hover:text-amber-700 font-semibold">+91 98104 83544</a>
                </p>
                <p className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
                  <Mail className="w-4 h-4 text-amber-700 shrink-0" />
                  <a href="mailto:vermasandeep124@gmail.com" className="hover:text-amber-700 font-semibold">vermasandeep124@gmail.com</a>
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Return to Homepage
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}