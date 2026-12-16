import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions | Verma Caterers & Events",
  description:
    "Terms and conditions for event catering bookings, menu customization, guest counts, and service delivery by Verma Caterers & Events in Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/terms",
  },
};

export const revalidate = 60;

export default function Page() {
  return <LegalPage title="Terms and Conditions" field="termsOfService" />;
}
