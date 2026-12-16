"use client";

import { useEffect, useState } from "react";
import { Cookie, X, Check, Shield } from "@/components/icons";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);

  useEffect(() => {
    // Reopen preferences from the footer (works before and after a choice is saved)
    const handleReopen = () => {
      setIsCustomizing(true);
      setShow(true);
    };
    window.addEventListener("open-cookie-preferences", handleReopen);
    let timer: ReturnType<typeof setTimeout> | undefined;

    // Check saved cookie consent and 365-day expiry
    const savedConsent = localStorage.getItem("verma_cookie_consent");
    if (savedConsent) {
      try {
        const parsed = JSON.parse(savedConsent);
        const consentDate = parsed.timestamp || 0;
        const oneYearMs = 365 * 24 * 60 * 60 * 1000;
        
        if (Date.now() - consentDate > oneYearMs) {
          // Consent expired after 365 days -> show banner again
          setShow(true);
        }
      } catch (e) {
        setShow(true);
      }
    } else {
      // Show banner after brief delay
      timer = setTimeout(() => setShow(true), 1500);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("open-cookie-preferences", handleReopen);
    };
  }, []);

  const saveConsent = async (whatsapp: boolean, marketing: boolean, analytics: boolean) => {
    const consentRecord = {
      privacyConsent: true,
      whatsappConsent: whatsapp,
      marketingConsent: marketing,
      analyticsConsent: analytics,
      timestamp: Date.now(),
      expiryDays: 365,
    };

    localStorage.setItem("verma_cookie_consent", JSON.stringify(consentRecord));
    window.dispatchEvent(new Event("cookie-consent-changed"));
    setShow(false);
    setIsCustomizing(false);

    try {
      await fetch("/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(consentRecord),
      });
    } catch (e) {
      // Silent error handling
    }
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-6 z-50 animate-slide-up flex flex-col gap-4 text-stone-900 dark:text-stone-100 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="text-amber-700 dark:text-amber-400 flex-shrink-0">
            <Cookie className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-stone-900 dark:text-white text-base">Cookie Preferences</h4>
            <p className="text-xs text-stone-600 dark:text-stone-300">Manage your privacy settings</p>
          </div>
        </div>
        <button
          onClick={() => setShow(false)}
          aria-label="Close cookie preferences"
          className="text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white transition-colors p-2.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 min-w-[44px] min-h-[44px] flex items-center justify-center"
          title="Close preferences"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <p className="text-stone-600 dark:text-stone-300 text-xs leading-relaxed">
        We use essential cookies to ensure our website functions smoothly, and optional cookies to personalize your booking experience and event updates.
      </p>

      {/* Preferences Customizer Toggle */}
      {isCustomizing ? (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between p-3 bg-[#FBFAF7] dark:bg-stone-800/60 rounded-xl border border-stone-100 dark:border-stone-800">
            <div>
              <p className="text-xs font-bold text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> Essential Cookies
              </p>
              <p className="text-xs text-stone-400">Required for website features and security.</p>
            </div>
            <span className="text-xs text-stone-500 dark:text-stone-400">Always Active</span>
          </div>

          <label className="flex items-center justify-between p-3 bg-[#FBFAF7] dark:bg-stone-800/60 rounded-xl border border-stone-100 dark:border-stone-800 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-stone-900 dark:text-stone-100">WhatsApp Event Updates</p>
              <p className="text-xs text-stone-400">Receive package quotes and booking alerts on WhatsApp.</p>
            </div>
            <input
              type="checkbox"
              checked={whatsappConsent}
              onChange={(e) => setWhatsappConsent(e.target.checked)}
              className="w-4 h-4 accent-amber-500 rounded focus:ring-amber-500 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-[#FBFAF7] dark:bg-stone-800/60 rounded-xl border border-stone-100 dark:border-stone-800 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-stone-900 dark:text-stone-100">Analytics & Performance</p>
              <p className="text-xs text-stone-400">Helps us improve service speed and menu choices.</p>
            </div>
            <input
              type="checkbox"
              checked={analyticsConsent}
              onChange={(e) => setAnalyticsConsent(e.target.checked)}
              className="w-4 h-4 accent-amber-500 rounded focus:ring-amber-500 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-[#FBFAF7] dark:bg-stone-800/60 rounded-xl border border-stone-100 dark:border-stone-800 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-stone-900 dark:text-stone-100">Marketing & Promotions</p>
              <p className="text-xs text-stone-400">Receive seasonal menu offers and discounts.</p>
            </div>
            <input
              type="checkbox"
              checked={marketingConsent}
              onChange={(e) => setMarketingConsent(e.target.checked)}
              className="w-4 h-4 accent-amber-500 rounded focus:ring-amber-500 cursor-pointer"
            />
          </label>
        </div>
      ) : null}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
        {isCustomizing ? (
          <button
            onClick={() => saveConsent(whatsappConsent, marketingConsent, analyticsConsent)}
            className="flex-1 bg-stone-900 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all text-center flex items-center justify-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" /> Save Preferences
          </button>
        ) : (
          <>
            <button
              onClick={() => saveConsent(false, false, false)}
              className="px-3 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 font-bold text-xs transition-all"
            >
              Reject All
            </button>
            <button
              onClick={() => setIsCustomizing(true)}
              className="px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 font-bold text-xs transition-all"
            >
              Customize
            </button>
            <button
              onClick={() => saveConsent(true, true, true)}
              className="flex-1 bg-stone-900 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all text-center"
            >
              Accept All
            </button>
          </>
        )}
      </div>
    </div>
  );
}
