import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "@/components/icons";

export const metadata: Metadata = {
  title: "Cookie Policy | Verma Caterers & Events",
  description:
    "Explanation of cookie usage, preferences, and tracking policy on Verma Caterers & Events.",
  alternates: {
    canonical: "https://vermacaterersevents.com/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-10 sm:py-14 space-y-8">
        <div>
          <h1 className="h1">
            Cookie Policy
          </h1>
          <p className="text-xs text-stone-500 mt-2">Last updated: {new Date().toLocaleDateString("en-IN")}</p>
        </div>

        <div className=" space-y-6 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="h3">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files placed on your device to ensure basic site navigation, remember your theme preference, and help us analyze aggregated website performance.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="h3">2. Essential Cookies</h2>
            <p>
              These cookies are necessary for core security, session handling, and authentication in administrative interfaces. They cannot be disabled.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="h3">3. Analytics & Measurement (GA4)</h2>
            <p>
              With your explicit consent, we may collect anonymous website interaction statistics via Google Analytics 4 to understand which catering packages and locations interest visitors most. No direct personal identification is stored.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="h3">4. Managing Your Preferences</h2>
            <p>
              You may review or reset your cookie consent at any time by clicking the &ldquo;Cookie Preferences&rdquo; link in the website footer.
            </p>
          </section>

          <div className="pt-6 border-t border-stone-200 dark:border-stone-800">
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 hover:text-amber-700">
              <ArrowLeft className="w-4 h-4" /> Return to Homepage
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
