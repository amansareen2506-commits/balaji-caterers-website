import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "@/components/icons";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact us" },
];

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between">
      <Header />
      <main className="wrap flex-1 py-16 sm:py-24">
        <p className="text-sm text-stone-500">Error 404</p>
        <h1 className="h1 mt-2">Page not found</h1>
        <p className="lead mt-4 max-w-lg">The page you are looking for does not exist or has moved. These links should help.</p>
        <ul className="mt-8 max-w-sm divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex items-center justify-between py-3.5 font-medium hover:text-amber-700 transition-colors">
                {l.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
        <a
          href="https://wa.me/919810483544?text=Hi%2C%20I%20was%20browsing%20your%20website%20and%20need%20help%20with%20catering%20and%20events."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-8"
        >
          WhatsApp us
        </a>
      </main>
      <Footer />
    </div>
  );
}
