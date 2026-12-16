"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

interface GoogleAnalyticsProps {
  gaId?: string;
}

const DEFAULT_GA_ID = "G-XZGBPF0HBR";

export function GoogleAnalytics({ gaId }: GoogleAnalyticsProps) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const read = () => {
      let ok = false;
      try {
        ok = JSON.parse(localStorage.getItem("verma_cookie_consent") || "{}").analyticsConsent === true;
      } catch {}
      setAllowed(ok);
      (window as any)[`ga-disable-${activeGaId}`] = !ok; // stops an already-loaded tag after withdrawal
    };
    read();
    window.addEventListener("cookie-consent-changed", read);
    return () => window.removeEventListener("cookie-consent-changed", read);
  });

  let activeGaId = gaId && gaId.trim() !== "" ? gaId.trim() : DEFAULT_GA_ID;

  // Sanitize common typo where letter 'O' was used instead of digit '0'
  if (activeGaId.toUpperCase() === "G-XZGBPFOHBR") {
    activeGaId = DEFAULT_GA_ID;
  }

  if (!allowed || !activeGaId || !/^G-[A-Z0-9]+$/i.test(activeGaId)) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${activeGaId}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${activeGaId}', {
            page_path: window.location.pathname
          });
        `}
      </Script>
    </>
  );
}

