"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu as MenuIcon,
  X,
  Phone,
  Mail,
  ChevronDown,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  MessageCircle,
  Share2,
  Sun,
  Moon,
  ArrowRight,
} from "@/components/icons";
import { AlertTickerMarquee } from "./AlertTickerMarquee";

interface HeaderSettings {
  stickyHeader: boolean;
  topBarActive: boolean;
  topBarText: string;
  showSocials: boolean;
  showContact: boolean;
}

interface Menu {
  id: string;
  label: string;
  link: string;
  displayOrder: number;
  isServicesDropdown: boolean;
  submenus: Submenu[];
}

interface Submenu {
  id: string;
  menuId: string;
  label: string;
  link: string;
  displayOrder: number;
}

interface HeaderAction {
  id: string;
  label: string;
  link: string;
  style: string;
  active: boolean;
  displayOrder: number;
}

interface SiteSettings {
  companyName: string;
  logoUrl: string;
  phone: string;
  email: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  twitterUrl?: string;
  enableThemeToggle?: boolean;
  defaultTheme?: string;
}

const DEFAULT_SETTINGS: HeaderSettings = {
  stickyHeader: true,
  topBarActive: true,
  topBarText: "Delhi NCR's Event & Catering Partner",
  showSocials: true,
  showContact: true,
};

const DEFAULT_MENUS: Menu[] = [
  { id: "m0", label: "Home", link: "/", displayOrder: 0, isServicesDropdown: false, submenus: [] },
  { id: "m1", label: "Services", link: "/#services", displayOrder: 1, isServicesDropdown: true, submenus: [] },
  { id: "m2", label: "Packages", link: "/packages", displayOrder: 2, isServicesDropdown: false, submenus: [] },
  { id: "m3", label: "Gallery", link: "/gallery", displayOrder: 3, isServicesDropdown: false, submenus: [] },
  { id: "m4", label: "Portfolios", link: "/#portfolio", displayOrder: 4, isServicesDropdown: false, submenus: [] },
  { id: "m5", label: "Contact", link: "/#contact", displayOrder: 5, isServicesDropdown: false, submenus: [] },
];

// Map service titles to dedicated SEO landing pages
function getServiceHref(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes("wedding")) return "/wedding-catering-dwarka";
  if (lower.includes("birthday")) return "/birthday-catering-dwarka";
  if (lower.includes("puja") || lower.includes("kirtan")) return "/puja-kirtan-catering-delhi-ncr";
  if (lower.includes("small gathering")) return "/small-gathering-catering-dwarka";
  if (lower.includes("corporate")) return "/corporate-catering-gurugram";
  if (lower.includes("floral") || lower.includes("decor")) return "/services/floral-decoration";
  if (lower.includes("sound") || lower.includes("dj") || lower.includes("lighting")) return "/services/sound-dj-lighting";
  if (lower.includes("cooler") || lower.includes("mattress") || lower.includes("anchor") || lower.includes("add-on") || lower.includes("rental")) return "/services/add-ons";
  if (lower.includes("cater")) return "/catering-services-delhi-ncr";
  return "/services";
}

const DEFAULT_ACTIONS: HeaderAction[] = [
  { id: "a1", label: "Get a Quote", link: "/#contact", style: "primary", active: true, displayOrder: 0 },
];

export function Header() {
  const pathname = usePathname();
  const [settings, setSettings] = useState<HeaderSettings>(DEFAULT_SETTINGS);
  const [menus, setMenus] = useState<Menu[]>(DEFAULT_MENUS);
  const [actions, setActions] = useState<HeaderAction[]>(DEFAULT_ACTIONS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [socialLinks, setSocialLinks] = useState<any[]>([]);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Dynamic active services fetched to populate Mega Menu
  const [dbServices, setDbServices] = useState<any[]>([]);

  // Mobile menu states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdownMenuId, setActiveDropdownMenuId] = useState<string | null>(null);

  // Scroll offset state
  const [scrolled, setScrolled] = useState(false);

  // Mega Menu state
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  useEffect(() => {
    // Initialize theme from HTML or localStorage
    const isDark =
      document.documentElement.classList.contains("dark") ||
      (typeof window !== "undefined" && localStorage.getItem("theme") === "dark");
    setTheme(isDark ? "dark" : "light");

    const fetchHeaderData = async () => {
      try {
        const res = await fetch("/api/header");
        const data = await res.json();
        if (data.settings) setSettings(data.settings);
        if (data.menus && data.menus.length > 0) setMenus(data.menus);
        if (data.actions && data.actions.length > 0) setActions(data.actions);
        if (data.siteSettings) setSiteSettings(data.siteSettings);
        if (data.socialLinks) setSocialLinks(data.socialLinks);

        // Fetch services database directly for descriptive Mega Menu
        const servRes = await fetch("/api/services");
        const servData = await servRes.json();
        if (servData.services) setDbServices(servData.services);
      } catch (e) {
        console.error("Failed to load header navigation", e);
      }
    };

    fetchHeaderData();

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Services dropdown groups (data-driven from /api/services)
  const has = (s: any, words: string[]) => words.some((w) => s.title.toLowerCase().includes(w));
  const cateringServices = dbServices.filter((s) => has(s, ["cater", "menu"]));
  const decorAndSound = dbServices.filter((s) => has(s, ["floral", "decor", "sound", "dj"]));
  const rentalsAndManagement = dbServices.filter((s) => !cateringServices.includes(s) && !decorAndSound.includes(s));
  const serviceGroups = [
    { title: "Catering", items: cateringServices },
    { title: "Design & sound", items: decorAndSound },
    { title: "Management & rentals", items: rentalsAndManagement },
  ].filter((g) => g.items.length > 0);

  const company = siteSettings?.companyName || "Verma Caterers";
  const phoneVal = (siteSettings?.phone || "+91 98104 83544").replace(/\s+/g, "");
  const phoneDisplay = siteSettings?.phone || "+91 98104 83544";
  const emailVal = (siteSettings?.email && siteSettings.email !== "vermasandeep124@gmail.com") ? siteSettings.email : "bookings@vermacaterersevents.com";
  const activeActions = actions.filter((a) => a.active);
  const stickyClass = settings?.stickyHeader ? "sticky top-0 z-40" : "relative z-40";

  const isActive = (link: string) => {
    const path = link.split("#")[0] || "/";
    return link.indexOf("#") === -1 && (path === "/" ? pathname === "/" : pathname.startsWith(path));
  };

  const socialIcon = (plat: string) => {
    switch (plat.toLowerCase()) {
      case "facebook": return <Facebook className="w-4 h-4" />;
      case "instagram": return <Instagram className="w-4 h-4" />;
      case "youtube": return <Youtube className="w-4 h-4" />;
      case "linkedin": return <Linkedin className="w-4 h-4" />;
      case "x":
      case "twitter": return <Twitter className="w-4 h-4" />;
      case "whatsapp": return <MessageCircle className="w-4 h-4" />;
      default: return <Share2 className="w-4 h-4" />;
    }
  };

  const navLink =
    "text-sm font-medium text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white transition-colors";

  return (
    <header className={`${stickyClass} w-full`}>
      <AlertTickerMarquee />

      {settings?.topBarActive && (
        <div className="hidden sm:block bg-stone-900 text-stone-300 text-xs">
          <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between gap-6">
            <span className="truncate">{settings.topBarText}</span>
            <div className="flex items-center gap-5">
              {settings.showContact && (
                <>
                  <a href={`tel:${phoneVal}`} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <Phone className="w-3.5 h-3.5" /> {phoneDisplay}
                  </a>
                  <a href={`mailto:${emailVal}`} className="hidden lg:inline-flex items-center gap-1.5 hover:text-white transition-colors">
                    <Mail className="w-3.5 h-3.5" /> {emailVal}
                  </a>
                </>
              )}
              {settings.showSocials &&
                socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                    aria-label={`Visit our ${link.platform} page`}
                  >
                    {socialIcon(link.platform)}
                  </a>
                ))}
            </div>
          </div>
        </div>
      )}

      <nav
        className={`w-full bg-[#FBFAF7]/90 dark:bg-stone-950/90 backdrop-blur-md border-b transition-[height,border-color] duration-200 ${
          scrolled ? "h-16 border-stone-200 dark:border-stone-800" : "h-[72px] border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-8">
          <Link href="/" aria-label={`${company} home`} className="shrink-0">
            <img
              src={siteSettings?.logoUrl || "/verma-logo-light.webp"}
              alt={`${company} logo`}
              className="h-11 sm:h-12 w-auto max-w-[200px] object-contain"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {menus.map((menu) =>
              menu.isServicesDropdown ? (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => setMegaMenuOpen(true)}
                  onMouseLeave={() => setMegaMenuOpen(false)}
                >
                  <button
                    aria-label="Toggle services menu"
                    aria-expanded={megaMenuOpen}
                    onClick={() => setMegaMenuOpen((v) => !v)}
                    className={`${navLink} inline-flex items-center gap-1 py-6`}
                  >
                    {menu.label}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${megaMenuOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {megaMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full w-[min(860px,90vw)] bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-lg p-6"
                      >
                        <div className={`grid gap-8 ${serviceGroups.length >= 3 ? "grid-cols-3" : serviceGroups.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
                          {serviceGroups.map((group) => (
                            <div key={group.title}>
                              <p className="text-xs font-medium text-stone-500 mb-3">{group.title}</p>
                              <ul className="space-y-3">
                                {group.items.map((ser) => (
                                  <li key={ser.id}>
                                    <Link
                                      href={getServiceHref(ser.title)}
                                      onClick={() => setMegaMenuOpen(false)}
                                      className="group block"
                                    >
                                      <span className="text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:text-amber-700 transition-colors">
                                        {ser.title}
                                      </span>
                                      <span className="block text-xs text-stone-500 line-clamp-1 mt-0.5">{ser.description}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800">
                          <Link
                            href="/services"
                            onClick={() => setMegaMenuOpen(false)}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-900 dark:text-white hover:text-amber-700 transition-colors"
                          >
                            All services <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={menu.id}
                  href={menu.link}
                  aria-current={isActive(menu.link) ? "page" : undefined}
                  className={`${navLink} ${isActive(menu.link) ? "!text-stone-900 dark:!text-white" : ""}`}
                >
                  {menu.label}
                </a>
              )
            )}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {siteSettings?.enableThemeToggle && (
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                className="p-2 text-stone-500 hover:text-stone-900 dark:hover:text-white transition-colors"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
            )}
            {activeActions.slice(0, 2).map((act, idx) => (
              <a
                key={act.id}
                href={act.link}
                className={`h-10 px-5 inline-flex items-center rounded-lg text-sm font-medium transition-colors ${
                  act.style === "primary" || idx === 0
                    ? "bg-stone-900 text-white hover:bg-stone-700 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-200"
                    : "text-stone-700 hover:text-stone-900 dark:text-stone-300"
                }`}
              >
                {act.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 -mr-2 text-stone-800 dark:text-stone-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[100] lg:hidden bg-[#FBFAF7] dark:bg-stone-950 flex flex-col overflow-y-auto"
          >
            <div className="h-16 px-6 flex items-center justify-between shrink-0">
              <Link href="/" aria-label={`${company} home`} onClick={() => setMobileMenuOpen(false)}>
                <img src={siteSettings?.logoUrl || "/verma-logo-light.webp"} alt={`${company} logo`} className="h-11 w-auto max-w-[180px] object-contain" />
              </Link>
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close navigation menu" className="p-2 -mr-2 text-stone-800 dark:text-stone-200">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="px-6 pt-4 pb-8 flex-1 flex flex-col justify-between gap-8">
              <ul className="divide-y divide-stone-200 dark:divide-stone-800">
                {menus.map((menu) => {
                  if (menu.isServicesDropdown) {
                    const open = activeDropdownMenuId === menu.id;
                    return (
                      <li key={menu.id}>
                        <button
                          onClick={() => setActiveDropdownMenuId(open ? null : menu.id)}
                          aria-expanded={open}
                          className="w-full flex items-center justify-between py-4 text-lg font-medium text-stone-900 dark:text-white"
                        >
                          {menu.label}
                          <ChevronDown className={`w-5 h-5 text-stone-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                          {open && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pb-3 space-y-1"
                            >
                              {dbServices.map((ser) => (
                                <li key={ser.id}>
                                  <a
                                    href={getServiceHref(ser.title)}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-base text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white"
                                  >
                                    {ser.title}
                                  </a>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }
                  return (
                    <li key={menu.id}>
                      <a
                        href={menu.link}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-4 text-lg font-medium text-stone-900 dark:text-white"
                      >
                        {menu.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-3">
                {activeActions.map((act) => (
                  <a
                    key={act.id}
                    href={act.link}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex h-12 items-center justify-center rounded-lg bg-stone-900 text-white dark:bg-white dark:text-stone-900 text-base font-medium"
                  >
                    {act.label}
                  </a>
                ))}
                <a href={`tel:${phoneVal}`} className="flex h-12 items-center justify-center gap-2 text-base font-medium text-stone-700 dark:text-stone-300">
                  <Phone className="w-5 h-5" /> {phoneDisplay}
                </a>
                {siteSettings?.enableThemeToggle && (
                  <button
                    onClick={() => { toggleTheme(); setMobileMenuOpen(false); }}
                    className="w-full flex h-10 items-center justify-center gap-2 text-sm text-stone-500"
                  >
                    {theme === "light" ? <><Moon className="w-4 h-4" /> Dark mode</> : <><Sun className="w-4 h-4" /> Light mode</>}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
