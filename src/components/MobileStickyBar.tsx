"use client";

import { usePathname } from "next/navigation";
import { Phone, MessageCircle } from "@/components/icons";
import { trackWhatsAppClick } from "@/lib/gtag";

interface MobileStickyBarProps {
  phone?: string;
  whatsapp?: string;
}

export function MobileStickyBar({
  phone = "+91 98104 83544",
  whatsapp = "919810483544",
}: MobileStickyBarProps) {
  const pathname = usePathname();

  // Hide on admin portal
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  const cleanPhone = phone.replace(/[^0-9+]/g, "");
  const cleanWa = (whatsapp || "919810483544").replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Verma Caterers! I would like to get a quote for catering & event management."
  )}`;

  return (
    <aside
      aria-label="Quick contact bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FBFAF7]/95 dark:bg-stone-950/95 backdrop-blur-md border-t border-stone-200 dark:border-stone-800 px-4 py-2.5 flex items-center gap-3"
    >
      <a
        href={`tel:${cleanPhone}`}
        aria-label="Call Verma Caterers"
        className="flex-1 flex h-11 items-center justify-center gap-2 rounded-lg border border-stone-300 text-sm font-medium text-stone-900 dark:text-white dark:border-stone-700"
      >
        <Phone className="w-4 h-4" />
        <span>Call Now</span>
      </a>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("mobile_sticky_bar")}
        aria-label="Chat with Verma Caterers on WhatsApp"
        className="flex-1 flex h-11 items-center justify-center gap-2 rounded-lg bg-stone-900 text-sm font-medium text-white dark:bg-white dark:text-stone-900"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </aside>
  );
}
