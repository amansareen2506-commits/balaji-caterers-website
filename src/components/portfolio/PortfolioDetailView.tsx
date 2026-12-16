"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Share2,
  Calendar,
  Tag,
  MessageSquare,
  Phone,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "@/components/icons";
import { PortfolioData } from "@/types/portfolio";
import { PortfolioGalleryLightbox } from "./PortfolioGalleryLightbox";
import { PortfolioCard } from "./PortfolioCard";
import { PublicForm } from "@/components/PublicForm";

interface PortfolioDetailViewProps {
  portfolio: PortfolioData;
  relatedPortfolios?: PortfolioData[];
  navigation?: {
    prev?: { title: string; slug: string; coverImage: string } | null;
    next?: { title: string; slug: string; coverImage: string } | null;
  };
  whatsappNumber?: string;
  phone?: string;
}

export function PortfolioDetailView({
  portfolio,
  relatedPortfolios = [],
  navigation,
  whatsappNumber = "919810483544",
  phone = "+91 98104 83544",
}: PortfolioDetailViewProps) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: portfolio.seoTitle || portfolio.title,
        text: portfolio.shortDescription,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard");
    }
  };

  return (
    <div className="space-y-8">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-stone-500">
        <Link href="/" className="hover:text-amber-700">Home</Link>
        <span>/</span>
        <a href="/#portfolio" className="hover:text-amber-700">Portfolio</a>
        {portfolio.category && (
          <>
            <span>/</span>
            <span className="text-stone-900 font-medium">{portfolio.category.categoryName}</span>
          </>
        )}
      </nav>

      {/* Title + cover */}
      <section>
        <div className="max-w-3xl">
          {portfolio.featured && <p className="text-sm font-medium text-amber-700">Featured event</p>}
          <h1 className="h1 mt-1">{portfolio.title}</h1>
          <p className="lead mt-4">{portfolio.shortDescription}</p>
          <button onClick={handleShare} className="btn-secondary mt-6 h-10">
            <Share2 className="h-4 w-4" /> Share project
          </button>
        </div>
        <div className="mt-8 aspect-[16/8] overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800">
          <img
            src={portfolio.coverImage || "/new-logo.png"}
            alt={portfolio.altText || portfolio.title}
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Main Grid Content: Gallery & Description */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Details & Gallery */}
        <div className="lg:col-span-8 space-y-10">
          {/* Detailed Overview */}
          <div className="space-y-4">
            <h2 className="h2">
              Project overview
            </h2>
            <div className="max-w-none text-stone-600 leading-relaxed whitespace-pre-line">
              {portfolio.longDescription}
            </div>

            {/* Tags Badges */}
            {portfolio.tags && portfolio.tags.length > 0 && (
              <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center gap-2">
                <p className="text-sm text-stone-500">{portfolio.tags.join(" · ")}</p>
              </div>
            )}
          </div>

          {/* Photo Gallery Showcase */}
          {portfolio.galleryImages && portfolio.galleryImages.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold tracking-tight text-stone-900">
                  Photo gallery
                </h3>
                <span className="text-xs font-semibold text-stone-500">
                  {portfolio.galleryImages.length} Photos available
                </span>
              </div>
              <PortfolioGalleryLightbox
                images={portfolio.galleryImages}
                title={portfolio.title}
              />
            </div>
          )}

          {/* Priority 3: Case Study Conversion Block */}
          <div className="border-t border-stone-200 dark:border-stone-800 pt-8 space-y-6 mt-8">
            <div className="max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-white mt-2">
                Love this setup? Let&apos;s create something similar for your event.
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
                Connect directly with our culinary masters and event designers to customize this exact catering menu, floral décor, and theme for your celebration in Delhi NCR.
              </p>
            </div>

            <PublicForm
              whatsappNumber={whatsappNumber}
              settings={{
                formTitle: `Book Experience: ${portfolio.title}`,
                formDescription: "Share your date and estimated guests to receive our tailored proposal.",
                submitBtnText: "Book This Experience"
              }}
            />
          </div>
        </div>

        {/* Right Sidebar: Booking CTA Card */}
        <div className="lg:col-span-4 sticky top-28 space-y-6">
          <div className="rounded-xl border border-stone-200 bg-white p-6 space-y-5 dark:border-stone-800 dark:bg-stone-900">
            <div>
              <span className="text-xs font-semibold text-amber-400">
                Planning a Similar Event?
              </span>
              <h3 className="font-bold text-2xl text-white mt-1">
                Book Verma Caterers
              </h3>
              <p className="text-stone-300 text-xs mt-2 leading-relaxed">
                Get a customized quote for catering, floral decor, sound & full event management tailored to your budget.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hi%20Verma%20Caterers,%20I%20saw%20your%20project%20"${encodeURIComponent(
                  portfolio.title
                )}"%20and%20want%20a%20quote.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                <MessageSquare className="w-5 h-5" /> Chat on WhatsApp
              </a>

              <a
                href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                className="btn-secondary w-full"
              >
                <Phone className="w-5 h-5" /> Call {phone}
              </a>
            </div>

            <div className="pt-4 border-t border-stone-800 space-y-2 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-700 flex-shrink-0" />
                <span>15+ Years Trust in Delhi NCR</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-700 flex-shrink-0" />
                <span>100% Customized Menus & Themes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prev & Next Project Navigation */}
      {navigation && (navigation.prev || navigation.next) && (
        <div className="pt-8 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {navigation.prev ? (
            <Link
              href={`/portfolio/${navigation.prev.slug}`}
              className="py-4 border-t border-stone-200 hover:text-amber-700 flex items-center gap-4 transition-colors group"
            >
              <ChevronLeft className="w-6 h-6 text-stone-400 group-hover:text-amber-700 group-hover:-translate-x-1 transition-transform" />
              <div>
                <span className="text-xs font-bold text-stone-400 uppercase">Previous Project</span>
                <p className="font-bold text-stone-900 text-sm group-hover:text-amber-700 line-clamp-1">
                  {navigation.prev.title}
                </p>
              </div>
            </Link>
          ) : <div />}

          {navigation.next ? (
            <Link
              href={`/portfolio/${navigation.next.slug}`}
              className="py-4 border-t border-stone-200 hover:text-amber-700 flex items-center justify-between text-right transition-colors group"
            >
              <div>
                <span className="text-xs font-bold text-stone-400 uppercase">Next Project</span>
                <p className="font-bold text-stone-900 text-sm group-hover:text-amber-700 line-clamp-1">
                  {navigation.next.title}
                </p>
              </div>
              <ChevronRight className="w-6 h-6 text-stone-400 group-hover:text-amber-700 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : <div />}
        </div>
      )}

      {/* Related Projects Showcase */}
      {relatedPortfolios.length > 0 && (
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-stone-900">
              Related Projects You May Like
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPortfolios.map((item) => (
              <PortfolioCard key={item.id} portfolio={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
