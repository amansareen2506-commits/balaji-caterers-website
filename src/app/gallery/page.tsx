import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FullGalleryClient } from "@/components/FullGalleryClient";
import { Image as ImageIcon, ChevronRight } from "@/components/icons";

export const revalidate = 0; // Fresh content on each request

export const metadata: Metadata = {
  title: "Catering & Event Photo Gallery | Verma Caterers Delhi NCR",
  description:
    "Explore authentic photography of wedding catering, live food counters, mandap decorations, floral stage setups & corporate events across Delhi, Dwarka & Gurugram.",
  alternates: {
    canonical: "https://vermacaterersevents.com/gallery",
  },
  openGraph: {
    title: "Catering & Event Photo Gallery | Verma Caterers Delhi NCR",
    description:
      "Explore authentic photography of wedding catering, live food counters, mandap decorations, floral stage setups & corporate events across Delhi NCR.",
    url: "https://vermacaterersevents.com/gallery",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Verma Caterers Photo Gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Catering & Event Photo Gallery | Verma Caterers Delhi NCR",
    description:
      "Explore authentic photography of wedding catering, live food counters, mandap decorations, and banquet setups across Delhi NCR.",
    images: ["/verma-logo-512.png"],
  },
};

export default async function GalleryPage() {
  let galleryItems: any[] = [];
  let settings: any = null;

  try {
    galleryItems = await prisma.galleryItem.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    });

    settings = await prisma.siteSetting.findUnique({
      where: { id: "default" },
    });
  } catch (e) {
    console.error("Failed to load gallery items for gallery page:", e);
  }

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://vermacaterersevents.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Photo Gallery",
        "item": "https://vermacaterersevents.com/gallery"
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <div>
        <Header />

        <section className="wrap pt-10 pb-4 sm:pt-14">
          <h1 className="h1 max-w-3xl">Photo gallery</h1>
          <p className="lead mt-4 max-w-2xl">
            Catering setups, live stations, mandap decorations, banquet arrangements and sound setups across Delhi NCR.
          </p>
        </section>

        {/* Gallery Client Grid */}
        <main className="wrap py-8 sm:py-10">
          <FullGalleryClient
            galleryItems={galleryItems}
            phone={settings?.phone}
            whatsapp={settings?.whatsappNumber}
          />
        </main>
      </div>

      <Footer />
    </div>
  );
}
