import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Verma Caterers & Events Delhi NCR",
  description:
    "Privacy Policy for Verma Caterers and Events owned by Sandeep Verma. Learn how we handle and protect your personal data for catering and event inquiries in Delhi NCR.",
  alternates: {
    canonical: "https://vermacaterersevents.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Verma Caterers & Events Delhi NCR",
    description:
      "Privacy Policy for Verma Caterers and Events owned by Sandeep Verma. Learn how we handle your personal data for catering and event inquiries.",
    url: "https://vermacaterersevents.com/privacy-policy",
    siteName: "Verma Caterers & Events",
  },
};

export const revalidate = 60;

export default function Page() {
  return <LegalPage title="Privacy Policy" field="privacyPolicy" />;
}
