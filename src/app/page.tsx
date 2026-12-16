import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { stripEmoji } from "@/lib/text";
import { PublicForm } from "@/components/PublicForm";
import { ServicesSection } from "@/components/ServicesSection";
import { DynamicPortfolioSection } from "@/components/portfolio/DynamicPortfolioSection";
import { HeroSection } from "@/components/HeroSection";
import { Header } from "@/components/Header";
import { VideoGallerySection } from "@/components/VideoGallerySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PhotoGallerySection } from "@/components/PhotoGallerySection";
import { AdvertisementBanner } from "@/components/AdvertisementBanner";
import { Footer } from "@/components/Footer";
import VenuePartnerMarquee from "@/components/VenuePartnerMarquee";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";
import FaqSection from "@/components/FaqSection";
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Star,
  ShieldCheck,
  Award,
  HeartHandshake,
  CheckCircle2,
  BookOpen,
  ArrowRight,
} from "@/components/icons";

import { ensureDefaultHeroStatistics } from "@/lib/hero-stats";

export const revalidate = 0; // Fresh content on each request

export default async function HomePage() {
  let siteFaqs: any[] = [];
  try {
    siteFaqs = await prisma.faq.findMany({
      where: { isActive: true },
      orderBy: { priority: "asc" },
      take: 6,
    });
  } catch (e) {}

  const faqSchema = siteFaqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": siteFaqs.map((f: any) => ({
      "@type": "Question",
      "name": f.question.trim(),
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer.trim()
      }
    }))
  } : null;
  // Fetch dynamic content from Prisma DB
  let services: any[] = [];
  let packages: any[] = [];
  let categories: any[] = [];
  let featuredPortfolios: any[] = [];
  let initialPortfolios: any[] = [];
  let settings: any = null;
  let hero: any = null;
  let homeSections: any[] = [];
  let videos: any[] = [];
  let testimonials: any[] = [];
  let galleryItems: any[] = [];
  let contactSettings: any = null;
  let advertisements: any[] = [];
  let homepageOffers: any[] = [];
  let dbBlogs: any[] = [];

  try {
    dbBlogs = await prisma.blogPost.findMany({
      where: { isActive: true },
      orderBy: { publishDate: "desc" },
      take: 3,
    });

    hero = await prisma.heroSection.findUnique({
      where: { id: "default" },
      include: {
        statistics: { where: { isEnabled: true }, orderBy: { sortOrder: "asc" } },
        images: { where: { isEnabled: true }, orderBy: { displayOrder: "asc" } },
        floatingCards: { where: { isEnabled: true }, orderBy: { sortOrder: "asc" } },
      },
    });

    if (hero && (!hero.statistics || hero.statistics.length === 0)) {
      try {
        const defaultStats = await ensureDefaultHeroStatistics();
        hero.statistics = defaultStats.filter((s: any) => s.isEnabled);
      } catch (e) {
        // Fallback handled in HeroSection
      }
    }

    services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: "asc" },
    });

    packages = await prisma.package.findMany({
      where: { isFeatured: true, isActive: true },
      orderBy: { createdAt: "desc" },
    });

    categories = await prisma.portfolioCategory.findMany({
      where: { active: true },
      orderBy: { displayOrder: "asc" },
      include: {
        _count: {
          select: { portfolios: { where: { active: true } } },
        },
      },
    });

    const rawFeatured = await prisma.portfolio.findMany({
      where: { active: true, featured: true },
      orderBy: { displayOrder: "asc" },
      include: { category: true },
    });
    featuredPortfolios = rawFeatured.map((p) => ({
      ...p,
      galleryImages: JSON.parse(p.galleryImages || "[]"),
      tags: JSON.parse(p.tags || "[]"),
    }));

    const rawPortfolios = await prisma.portfolio.findMany({
      where: { active: true },
      orderBy: { displayOrder: "asc" },
      include: { category: true },
    });
    initialPortfolios = rawPortfolios.map((p) => ({
      ...p,
      galleryImages: JSON.parse(p.galleryImages || "[]"),
      tags: JSON.parse(p.tags || "[]"),
    }));

    settings = await prisma.siteSetting.findUnique({
      where: { id: "default" },
    });

    contactSettings = await prisma.enquiryFormSetting.findUnique({
      where: { id: "default" },
    });

    if (!contactSettings) {
      const DEFAULT_FIELDS = [
        { id: "name", name: "name", label: "Your Name", placeholder: "Peeyush Kanth", required: true, isEnabled: true, displayOrder: 0, type: "text" },
        { id: "phone", name: "phone", label: "Mobile Number", placeholder: "+91 98765 43210", required: true, isEnabled: true, displayOrder: 1, type: "text" },
        { id: "email", name: "email", label: "Email Address", placeholder: "you@example.com", required: false, isEnabled: true, displayOrder: 2, type: "email" },
        { id: "eventType", name: "eventType", label: "Event Type", placeholder: "Select Event", required: true, isEnabled: true, displayOrder: 3, type: "select" },
        { id: "service", name: "service", label: "Service Needed", placeholder: "Select Service", required: false, isEnabled: true, displayOrder: 4, type: "select" },
        { id: "eventDate", name: "eventDate", label: "Event Date", placeholder: "dd-mm-yyyy", required: false, isEnabled: true, displayOrder: 5, type: "date" },
        { id: "guestCount", name: "guestCount", label: "Expected Guests", placeholder: "e.g. 200", required: false, isEnabled: true, displayOrder: 6, type: "number" },
        { id: "message", name: "message", label: "Tell Us More", placeholder: "Any specific venue preferences or special requests...", required: false, isEnabled: true, displayOrder: 7, type: "textarea" }
      ];
      const DEFAULT_EVENT_TYPES = ["Wedding", "Birthday Party", "Engagement", "Corporate Event", "Anniversary", "Puja & Kirtan", "Floral Decoration", "Sound & DJ Setup", "Other"];
      const DEFAULT_SERVICES = [
        "Catering Services", "Wedding Host", "Birthday Party", "Puja & Kirtan", "Floral Decoration", "Sound & DJ Setup", "Event Management (End-to-End)", "Stall Booking", "Event Anchoring", "Cooler Rental", "Mattress Rental"
      ];
      contactSettings = await prisma.enquiryFormSetting.create({
        data: {
          id: "default",
          sectionTitle: "Get In Touch",
          sectionHeading: "Let's Plan Your Dream Event",
          formTitle: "Request a Free Quote",
          formDescription: "Fill out your event details below for a customized quotation.",
          phone: "+91 98104 83544",
          phoneIcon: "Phone",
          email: "vermasandeep124@gmail.com",
          emailIcon: "Mail",
          address: "Dwarka Sector 5, Madhu Vihar, New Delhi",
          addressIcon: "MapPin",
          submitBtnText: "Send My Enquiry",
          successMessage: "Thank you! Your enquiry has been received successfully.",
          errorMessage: "Something went wrong. Please try again later.",
          fieldsJson: JSON.stringify(DEFAULT_FIELDS),
          eventTypesJson: JSON.stringify(DEFAULT_EVENT_TYPES),
          servicesJson: JSON.stringify(DEFAULT_SERVICES),
        },
      });
    }

    const now = new Date();
    advertisements = await prisma.advertisement.findMany({
      where: {
        isEnabled: true,
        OR: [
          { startDate: null, endDate: null },
          { startDate: { lte: now }, endDate: null },
          { startDate: null, endDate: { gte: now } },
          { startDate: { lte: now }, endDate: { gte: now } },
        ],
      },
      orderBy: { displayOrder: "asc" },
    });

    homepageOffers = await prisma.alertTicker.findMany({
      where: {
        isEnabled: true,
        showOnHomepage: true,
        OR: [
          { startDate: null, endDate: null },
          { startDate: { lte: now }, endDate: null },
          { startDate: null, endDate: { gte: now } },
          { startDate: { lte: now }, endDate: { gte: now } },
        ],
      },
      orderBy: { priority: "desc" },
    });

    homeSections = await prisma.homepageSection.findMany({
      orderBy: { displayOrder: "asc" },
    });

    if (homeSections.length === 0) {
      const defaultTypes = [
        { sectionType: "hero", name: "Hero Banner" },
        { sectionType: "services", name: "Offered Services" },
        { sectionType: "portfolio", name: "Featured Portfolio & Showcase" },
        { sectionType: "about", name: "Why Choose Us / About" },
        { sectionType: "packages", name: "Catering Packages" },
        { sectionType: "gallery", name: "Event & Food Gallery" },
        { sectionType: "testimonials", name: "Customer Testimonials" },
        { sectionType: "videos", name: "Video Gallery" },
        { sectionType: "partners", name: "Partner Banquets & Venues" },
        { sectionType: "clients", name: "Corporate Client Logos" },
        { sectionType: "blogs", name: "Catering Guides & Blogs" },
        { sectionType: "faqs", name: "Frequently Asked Questions" },
        { sectionType: "cta", name: "Final Call To Action Banner" },
        { sectionType: "contact", name: "Request a Free Quote" },
        { sectionType: "footer", name: "Footer Info & Copyright" },
      ];
      const creations = defaultTypes.map((t, idx) =>
        prisma.homepageSection.create({
          data: {
            sectionType: t.sectionType,
            name: t.name,
            displayOrder: idx,
            isEnabled: true,
          },
        })
      );
      await Promise.all(creations);
      homeSections = await prisma.homepageSection.findMany({
        orderBy: { displayOrder: "asc" },
      });
    }

    videos = await prisma.videoGalleryItem.findMany({
      where: { isEnabled: true },
      orderBy: { displayOrder: "asc" },
    });

    testimonials = await prisma.testimonial.findMany({
      where: { isEnabled: true },
      orderBy: { displayOrder: "asc" },
    });

    galleryItems = await prisma.galleryItem.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  } catch (e) {
    console.error("Database fetch error on homepage:", e);
  }

  const phone = settings?.phone || "+91 98104 83544";
  const whatsapp = settings?.whatsapp || "919810483544";
  const email = (settings?.email && settings.email !== "vermasandeep124@gmail.com") ? settings.email : "bookings@vermacaterersevents.com";
  const address = settings?.address || "Dwarka Sector 5, Madhu Vihar, New Delhi";

  const heroBadge = settings?.heroBadge && !settings.heroBadge.includes("Premier") ? settings.heroBadge : "Delhi NCR's Event & Catering Partner";
  const heroTitle = settings?.heroTitle || "Every Celebration, Perfectly Crafted.";
  const heroSubtitle = settings?.heroSubtitle || "From grand weddings to intimate family gatherings — Verma Caterers brings you world-class catering, stunning floral décor, seamless sound, and complete event management.";

  const stat1Number = settings?.stat1Number || "500+";
  const stat1Label = settings?.stat1Label || "Events Managed";
  const stat2Number = settings?.stat2Number || "15+";
  const stat2Label = settings?.stat2Label || "Years Experience";
  const stat3Number = settings?.stat3Number || "1000+";
  const stat3Label = settings?.stat3Label || "Happy Families";
  const stat4Number = settings?.stat4Number || "100%";
  const stat4Label = settings?.stat4Label || "Satisfaction";

  const aboutTag = settings?.aboutTag || "Why Us";
  const aboutTitle = settings?.aboutTitle || "Why Choose Verma Caterers";
  const aboutSubtitle = settings?.aboutSubtitle || "With 15+ years of experience and 500+ successful events in Delhi NCR, we bring passion, precision, and a personal touch to every celebration.";

  const waNumber = whatsapp.replace(/[^0-9]/g, "");
  const telHref = (n: string) => `tel:${n.replace(/[^0-9+]/g, "")}`;

  const whyUs = [
    { Icon: Award, title: "15+ years of trust", text: "Over a decade serving Delhi NCR families with reliable, authentic catering and event services." },
    { Icon: ShieldCheck, title: "One-stop solution", text: "Catering, décor, sound, lighting, mattress and cooler rental, all coordinated by one team." },
    { Icon: HeartHandshake, title: "Customised menus", text: "Menus built around your guest count, palate and the style of your celebration." },
    { Icon: CheckCircle2, title: "Owner supervision", text: "Owned and personally supervised by Sandeep Verma, so food quality and service stay consistent." },
  ];

  return (
    <div className="min-h-screen">
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      {/* Floating WhatsApp (desktop). Phone lives in the header and the mobile bar. */}
      <a
        href={`https://wa.me/${waNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Verma Caterers on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden md:flex h-12 w-12 items-center justify-center rounded-full bg-stone-900 text-white shadow-lg transition-colors hover:bg-stone-700"
      >
        <MessageSquare className="h-5 w-5" />
      </a>

      <Header />

      <main id="main-content">
        {homepageOffers.length > 0 && (
          <div className="border-b border-stone-200 bg-amber-50/60 dark:border-stone-800 dark:bg-stone-900">
            <div className="wrap py-3 space-y-1">
              {homepageOffers.map((offer) => (
                <div key={offer.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 text-sm">
                  <p className="text-stone-800 dark:text-stone-200">{stripEmoji(offer.text)}</p>
                  {offer.redirectUrl && (
                    <a href={offer.redirectUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-stone-900 dark:text-white hover:underline underline-offset-4">
                      View offer <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {homeSections
          .filter((sec) => sec.isEnabled)
          .map((sec) => {
            switch (sec.sectionType) {
              case "hero":
                return (
                  <div key={sec.id}>
                    <HeroSection hero={hero} phone={phone} whatsapp={whatsapp} />
                  </div>
                );

              case "about":
                return (
                  <section key={sec.id} id="about" className="section border-t border-stone-200 dark:border-stone-800">
                    <div className="wrap">
                      <div className="max-w-2xl">
                        <h2 className="h2">{aboutTitle}</h2>
                        <p className="lead mt-4">{aboutSubtitle}</p>
                      </div>
                      <div className="mt-9 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                        {whyUs.map(({ Icon, title, text }) => (
                          <div key={title}>
                            <Icon className="h-6 w-6 text-amber-700" />
                            <h3 className="h3 mt-4">{title}</h3>
                            <p className="body-sm mt-2">{text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                );

              case "services":
                return <ServicesSection key={sec.id} services={services} />;

              case "packages":
                return packages.length > 0 ? (
                  <section key={sec.id} id="packages" className="section border-t border-stone-200 dark:border-stone-800">
                    <div className="wrap">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="max-w-2xl">
                          <h2 className="h2">Featured catering packages</h2>
                          <p className="lead mt-4">Transparent pricing and customisable meal tiers for weddings, family parties and corporate banquets.</p>
                        </div>
                        <Link href="/packages" className="btn-ghost shrink-0">
                          All packages <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>

                      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {packages.map((pkg) => (
                          <div key={pkg.id} className="flex flex-col rounded-xl border border-stone-200 bg-white p-7 dark:border-stone-800 dark:bg-stone-900">
                            <h3 className="h3 text-xl">{pkg.name}</h3>
                            <div className="mt-4">
                              {pkg.pricePerPerson > 0 ? (
                                pkg.discountType && pkg.discountType !== "none" && pkg.discountValue > 0 ? (
                                  <>
                                    <div className="flex items-baseline gap-2">
                                      <span className="text-3xl font-semibold tracking-tight">₹{pkg.discountedPrice}</span>
                                      <span className="text-sm text-stone-400 line-through">₹{pkg.pricePerPerson}</span>
                                      <span className="text-sm text-stone-500">per plate</span>
                                    </div>
                                    <p className="mt-1 text-sm font-medium text-amber-700">
                                      {pkg.discountType === "percentage" ? `${pkg.discountValue}% off` : `₹${pkg.discountValue} off`}
                                    </p>
                                  </>
                                ) : (
                                  <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-semibold tracking-tight">₹{pkg.pricePerPerson}</span>
                                    <span className="text-sm text-stone-500">per plate</span>
                                  </div>
                                )
                              ) : (
                                <p className="text-lg font-medium">Custom pricing on enquiry</p>
                              )}
                            </div>
                            <p className="body-sm mt-4">{pkg.description}</p>
                            {pkg.features && (
                              <p className="body-sm mt-4 border-t border-stone-100 pt-4 dark:border-stone-800">
                                <span className="font-medium text-stone-900 dark:text-white">Includes: </span>
                                {pkg.features}
                              </p>
                            )}
                            <div className="mt-auto pt-6">
                              <a href="#contact" className="btn-secondary w-full">
                                Request a quote
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                ) : null;

              case "videos":
                return videos.length > 0 ? <VideoGallerySection key={sec.id} videos={videos} /> : null;

              case "testimonials":
                return testimonials.length > 0 ? <TestimonialsSection key={sec.id} testimonials={testimonials} /> : null;

              case "gallery":
                return galleryItems.length > 0 ? <PhotoGallerySection key={sec.id} galleryItems={galleryItems} /> : null;

              case "portfolio":
                return (
                  <section key={sec.id} id="portfolio" className="section scroll-mt-24 border-t border-stone-200 dark:border-stone-800">
                    <div className="wrap">
                      <DynamicPortfolioSection
                        initialCategories={categories}
                        initialFeatured={featuredPortfolios}
                        initialPortfolios={initialPortfolios}
                      />
                    </div>
                  </section>
                );

              case "partners":
                return <VenuePartnerMarquee key={sec.id} />;

              case "clients":
                return <ClientLogoMarquee key={sec.id} />;

              case "blogs":
                if (dbBlogs.length === 0) return null;
                return (
                  <section key={sec.id} id="blogs" className="section border-t border-stone-200 dark:border-stone-800">
                    <div className="wrap">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <h2 className="h2 max-w-xl">Catering guides and planning tips</h2>
                        <Link href="/blogs" className="btn-ghost shrink-0">
                          All articles <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                      <div className="mt-8 grid gap-10 md:grid-cols-3">
                        {dbBlogs.map((b) => (
                          <Link key={b.id} href={`/blogs/${b.slug}`} className="group block">
                            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800">
                              {b.coverImage ? (
                                <img
                                  src={b.coverImage}
                                  alt={b.title}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-stone-400">
                                  <BookOpen className="h-10 w-10" />
                                </div>
                              )}
                            </div>
                            <p className="mt-4 text-sm text-stone-500">
                              {b.category} · {new Date(b.publishDate).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                            </p>
                            <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight line-clamp-2 group-hover:text-amber-700 transition-colors">{b.title}</h3>
                            <p className="body-sm mt-2 line-clamp-3">{b.excerpt || b.content}</p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </section>
                );

              case "faqs":
                return <FaqSection key={sec.id} />;

              case "cta":
                return (
                  <section key={sec.id} id="cta" className="section border-t border-stone-200 dark:border-stone-800">
                    <div className="wrap">
                      {advertisements.length > 0 && (
                        <div className="mb-8">
                          <AdvertisementBanner ads={advertisements} />
                        </div>
                      )}
                      <div className="rounded-2xl bg-stone-900 px-8 py-14 text-white sm:px-14 sm:py-16">
                        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance max-w-xl">Let’s plan your next celebration</h2>
                        <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone-300">
                          Tell us about your event, guest count and requirements. We will help you plan the right catering and arrangements.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                          <a href="#contact" className="btn bg-white text-stone-900 hover:bg-stone-200">
                            Request a free quote
                          </a>
                          {phone && (
                            <a href={telHref(phone)} className="btn border border-white/25 text-white hover:bg-white/10">
                              <Phone className="h-4 w-4" /> {phone}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </section>
                );

              case "contact": {
                const displayPhone = contactSettings?.phone || phone;
                const displayEmail = contactSettings?.email || email;
                const displayAddress = contactSettings?.address || address;
                return (
                  <section key={sec.id} id="contact" className="section scroll-mt-24 border-t border-stone-200 dark:border-stone-800">
                    <div className="wrap grid gap-14 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <h2 className="h2">{contactSettings?.sectionHeading || "Plan your event with us"}</h2>
                        <p className="lead mt-4">Share a few details and we will get back to you with a plan and quote.</p>
                        <dl className="mt-8 space-y-6">
                          {displayPhone && (
                            <div className="flex items-start gap-4">
                              <Phone className="mt-0.5 h-5 w-5 text-amber-700" />
                              <div>
                                <dt className="text-sm text-stone-500">Phone / WhatsApp</dt>
                                <dd><a href={telHref(displayPhone)} className="font-medium hover:underline underline-offset-4">{displayPhone}</a></dd>
                              </div>
                            </div>
                          )}
                          {displayEmail && (
                            <div className="flex items-start gap-4">
                              <Mail className="mt-0.5 h-5 w-5 text-amber-700" />
                              <div>
                                <dt className="text-sm text-stone-500">Email</dt>
                                <dd><a href={`mailto:${displayEmail}`} className="font-medium hover:underline underline-offset-4">{displayEmail}</a></dd>
                              </div>
                            </div>
                          )}
                          {displayAddress && (
                            <div className="flex items-start gap-4">
                              <MapPin className="mt-0.5 h-5 w-5 text-amber-700" />
                              <div>
                                <dt className="text-sm text-stone-500">Location</dt>
                                <dd className="font-medium">{displayAddress}</dd>
                              </div>
                            </div>
                          )}
                        </dl>
                      </div>
                      <div className="lg:col-span-7">
                        <PublicForm whatsappNumber={whatsapp} availableServices={services} settings={contactSettings} />
                      </div>
                    </div>
                  </section>
                );
              }

              default:
                return null;
            }
          })}
      </main>
      <Footer />
    </div>
  );
}
