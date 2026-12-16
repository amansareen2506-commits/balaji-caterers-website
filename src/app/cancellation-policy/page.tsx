import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cancellation Policy | Verma Caterers & Events",
  description:
    "Event cancellation windows, schedule modifications, and fee schedules for Verma Caterers & Events in Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/cancellation-policy",
  },
};

export const revalidate = 60;

export default function Page() {
  return <LegalPage title="Cancellation Policy" field="cancellationPolicy" />;
}
