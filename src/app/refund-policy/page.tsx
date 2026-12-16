import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund Policy | Verma Caterers & Events",
  description:
    "Refund and advance payment policy for catering and event production bookings with Verma Caterers & Events in Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/refund-policy",
  },
};

export const revalidate = 60;

export default function Page() {
  return <LegalPage title="Refund Policy" field="refundPolicy" />;
}
