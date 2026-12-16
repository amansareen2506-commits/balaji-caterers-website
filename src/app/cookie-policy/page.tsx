import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy | Verma Caterers & Events",
  description:
    "Explanation of cookie usage, preferences, and tracking policy on Verma Caterers & Events.",
  alternates: {
    canonical: "https://vermacaterersevents.com/cookie-policy",
  },
};

export const revalidate = 60;

export default function Page() {
  return <LegalPage title="Cookie Policy" field="cookiePolicy" />;
}
