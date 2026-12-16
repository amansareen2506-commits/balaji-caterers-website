import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | Verma Caterers & Events Delhi NCR",
  description:
    "Terms of Service for Verma Caterers & Events. Review our booking policy, guest count finalization, payment schedules, and cancellation terms in Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | Verma Caterers & Events Delhi NCR",
    description:
      "Terms of Service governing catering, floral décor, DJ sound setups, and event management bookings across Delhi NCR.",
    url: "https://vermacaterersevents.com/terms-of-service",
    siteName: "Verma Caterers & Events",
  },
};

export const revalidate = 60;

export default function Page() {
  return <LegalPage title="Terms of Service" field="termsOfService" />;
}
