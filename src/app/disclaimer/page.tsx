import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Disclaimer | Verma Caterers & Events",
  description:
    "Service representations, seasonal ingredient availability, and photography disclaimer for Verma Caterers & Events.",
  alternates: {
    canonical: "https://vermacaterersevents.com/disclaimer",
  },
};

export const revalidate = 60;

export default function Page() {
  return <LegalPage title="Disclaimer" field="disclaimer" />;
}
