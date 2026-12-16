"use client";

import { useEffect, useState } from "react";
import { Search, ChevronDown } from "@/components/icons";

export default function FaqSection() {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/faqs", { signal: AbortSignal.timeout(8000) })
      .then((res) => (res.ok ? res.json() : ({} as any)))
      .then((data) => {
        if (data.faqs) setFaqs(data.faqs);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null; // optional section: render nothing until data exists (no skeleton that may never resolve)
  if (faqs.length === 0) return null;

  // Extract active unique categories
  const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category)))];

  // Filtering
  const filtered = faqs.filter((f) => {
    const matchesCategory = activeCategory === "All" || f.category === activeCategory;
    const matchesSearch =
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="section border-t border-stone-200 dark:border-stone-800">
      <div className="wrap max-w-3xl">
        <h2 className="h2">Frequently asked questions</h2>
        <p className="lead mt-4">Catering packages, menu options, décor services and booking terms.</p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <div className="relative sm:flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions"
              aria-label="Search frequently asked questions"
              className="field pl-10"
            />
          </div>
        </div>

        {categories.length > 2 && (
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenId(null);
                }}
                className={`h-9 rounded-lg px-3.5 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                    : "text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <p className="mt-8 text-stone-500">No questions match your search. Try another keyword.</p>
        ) : (
          <div className="mt-8 divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
            {filtered.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-medium text-stone-900 dark:text-white">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-stone-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && <p className="pb-6 pr-9 leading-relaxed text-stone-600 dark:text-stone-300">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
