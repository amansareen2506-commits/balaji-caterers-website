"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "@/components/icons";
import { trackWhatsAppClick } from "@/lib/gtag";
import { PublicForm } from "@/components/PublicForm";

interface Package {
  id: string;
  name: string;
  category: string;
  pricePerPerson: number;
  discountType: string;
  discountValue: number;
  discountedPrice: number;
  description: string;
  features: string;
  isFeatured: boolean;
}

export function PackagesPageClient({
  packages,
  whatsapp = "919810483544",
  phone = "+91 98104 83544",
}: {
  packages: Package[];
  whatsapp?: string;
  phone?: string;
}) {
  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [guests, setGuests] = useState<number>(150);
  const [selectedPkgId, setSelectedPkgId] = useState<string>(packages[0]?.id || "");

  // Get unique categories from the packages list
  const categories = ["ALL", ...Array.from(new Set(packages.map((pkg) => pkg.category)))];

  const filteredPackages = activeTab === "ALL"
    ? packages
    : packages.filter((pkg) => pkg.category === activeTab);

  const activeCalcPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];
  const activeRate = activeCalcPkg
    ? (activeCalcPkg.discountedPrice || activeCalcPkg.pricePerPerson)
    : 750;
  const estimatedTotal = guests * activeRate;

  const cleanWa = (whatsapp || "919810483544").replace(/[^0-9]/g, "");
  const calcWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    `Hello Verma Caterers! I estimated our catering budget on your website:
• Package: ${activeCalcPkg?.name || "Catering Package"}
• Expected Guests: ${guests}
• Est. Rate per Plate: ₹${activeRate}
• Total Estimated Investment: ₹${estimatedTotal.toLocaleString("en-IN")}
Please send the complete customized menu options.`
  )}`;

  return (
    <div className="space-y-12">
      {/* Budget estimator */}
      <section aria-labelledby="estimator-title" className="grid gap-10 border-y border-stone-200 py-10 dark:border-stone-800 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="estimator-title" className="h2">Estimate your catering budget</h2>
          <p className="lead mt-3 max-w-xl">Choose a guest count and a menu tier to see an estimate that covers live counters, buffet setup and service staff.</p>

          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <label htmlFor="guest-range" className="text-sm font-medium">Guests</label>
              <span className="text-sm text-stone-500">{guests} guests</span>
            </div>
            <input
              id="guest-range"
              type="range"
              min="50"
              max="1500"
              step="25"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-stone-200 accent-stone-900 dark:bg-stone-800 dark:accent-white"
            />
            <div className="mt-4 flex flex-wrap gap-2">
              {[50, 100, 150, 200, 300, 500, 1000, 1500].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setGuests(num)}
                  aria-pressed={guests === num}
                  className={`h-9 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    guests === num
                      ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                      : "text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-900"
                  }`}
                >
                  {num}{num === 1500 ? "+" : ""}
                </button>
              ))}
            </div>
          </div>

          {packages.length > 0 && (
            <div className="mt-8">
              <p className="text-sm font-medium">Menu tier</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {packages.slice(0, 5).map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    aria-pressed={activeCalcPkg?.id === pkg.id}
                    className={`h-9 rounded-lg border px-3.5 text-sm font-medium transition-colors ${
                      activeCalcPkg?.id === pkg.id
                        ? "border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900"
                        : "border-stone-300 text-stone-700 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300"
                    }`}
                  >
                    {pkg.name} · ₹{pkg.discountedPrice || pkg.pricePerPerson}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-stone-200 lg:pl-10 dark:lg:border-stone-800">
          <p className="text-sm text-stone-500">Estimated total</p>
          <p className="mt-1 text-5xl font-semibold tracking-tight">₹{estimatedTotal.toLocaleString("en-IN")}</p>
          <p className="mt-2 text-sm text-stone-500">₹{activeRate} per plate for {guests} guests, plus GST as applicable.</p>
          <p className="body-sm mt-5">Includes live stalls, main buffet, sweet counter, premium crockery and uniformed service staff.</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={calcWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("package_calculator_handoff")}
              className="btn-primary flex-1"
            >
              <MessageCircle className="h-4 w-4" /> Get menu on WhatsApp
            </a>
            <a href="#packages-enquiry" className="btn-secondary">Enquire below</a>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section aria-label="Packages">
        <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-4 dark:border-stone-800" role="tablist" aria-label="Package categories">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeTab === cat}
              onClick={() => setActiveTab(cat)}
              className={`h-9 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                activeTab === cat
                  ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                  : "text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-900"
              }`}
            >
              {cat === "ALL" ? "All" : cat}
            </button>
          ))}
        </div>

        {filteredPackages.length === 0 ? (
          <p className="py-10 text-stone-500">No packages in this category yet.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => {
              const hasDiscount = pkg.discountType && pkg.discountType !== "none" && pkg.discountValue > 0;
              return (
                <article key={pkg.id} className="flex flex-col rounded-xl border border-stone-200 bg-white p-7 dark:border-stone-800 dark:bg-stone-900">
                  <h3 className="h3 text-xl">{pkg.name}</h3>
                  {pkg.isFeatured && <p className="mt-1 text-sm font-medium text-amber-700">Featured</p>}

                  <div className="mt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-semibold tracking-tight">₹{hasDiscount ? pkg.discountedPrice : pkg.pricePerPerson}</span>
                      {hasDiscount && <span className="text-sm text-stone-400 line-through">₹{pkg.pricePerPerson}</span>}
                      <span className="text-sm text-stone-500">per plate</span>
                    </div>
                    <p className="mt-1 text-sm text-stone-500">
                      {hasDiscount && (
                        <span className="font-medium text-amber-700">
                          {pkg.discountType === "percentage" ? `${pkg.discountValue}% off` : `₹${pkg.discountValue} off`}
                          {" · "}
                        </span>
                      )}
                      plus GST as applicable
                    </p>
                  </div>

                  <p className="body-sm mt-4">{pkg.description}</p>
                  <p className="mt-2 text-sm text-stone-500">Veg-only version available on request.</p>

                  {pkg.features && (
                    <ul className="mt-5 space-y-2 border-t border-stone-100 pt-5 dark:border-stone-800">
                      {pkg.features.split(",").map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-stone-600 dark:text-stone-300">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                          <span>{feature.trim()}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto pt-7">
                    <a href="#packages-enquiry" className="btn-secondary w-full">Request a quote</a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Enquiry */}
      <section id="packages-enquiry" className="scroll-mt-28 grid gap-10 border-t border-stone-200 pt-10 dark:border-stone-800 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2">Request a quote for {activeCalcPkg?.name || "your event"}</h2>
          <p className="lead mt-3">
            Estimated for {guests} guests at ₹{activeRate} per plate, about ₹{estimatedTotal.toLocaleString("en-IN")} in total.
          </p>
        </div>
        <div className="lg:col-span-7">
          <PublicForm
            whatsappNumber={whatsapp}
            availableServices={packages.map((p) => ({ id: p.id, title: p.name }))}
            settings={{
              formTitle: "Enquiry",
              formDescription: `Details for ${activeCalcPkg?.name || "our catering packages"} (${guests} guests).`,
              submitBtnText: "Send enquiry",
            }}
          />
        </div>
      </section>
    </div>
  );
}
