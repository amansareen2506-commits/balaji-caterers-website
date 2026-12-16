import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { BookOpen, Calendar, ArrowRight, Sparkles } from "@/components/icons";

export const metadata: Metadata = {
  title: "Catering Guides & Event Planning Blogs | Verma Caterers Delhi NCR",
  description:
    "Expert catering guides on wedding menus, guest food quantity calculators, Satvik puja catering, and corporate lunch planning across Delhi, Dwarka & Gurugram.",
  alternates: {
    canonical: "https://vermacaterersevents.com/blogs",
  },
  openGraph: {
    title: "Catering Guides & Event Planning Blogs | Verma Caterers Delhi NCR",
    description:
      "Expert catering guides on wedding menus, food quantity calculators, and event planning across Delhi, Dwarka & Gurugram.",
    url: "https://vermacaterersevents.com/blogs",
    siteName: "Verma Caterers & Events",
    images: [
      {
        url: "/verma-logo-512.png",
        width: 512,
        height: 512,
        alt: "Verma Caterers Blog & Guides",
      },
    ],
  },
};

export default async function BlogsListingPage() {
  let blogs: any[] = [];
  try {
    blogs = await prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (e) {
    console.error("Error fetching blogs:", e);
  }

  // Sample static blogs if database is empty to ensure high value content
  const fallbackBlogs = [
    {
      id: "b1",
      slug: "wedding-catering-menu-guide-dwarka",
      title: "How to Design the Perfect Royal Wedding Menu in Dwarka & Delhi NCR",
      excerpt: "A step-by-step guide to balancing starters, main course, and dessert live counters for 100 to 1000+ wedding guests.",
      category: "Wedding Catering",
      publishedAt: new Date().toISOString(),
      coverImage: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600",
    },
    {
      id: "b2",
      slug: "puja-kirtan-satvik-catering-tips",
      title: "Puja & Kirtan Catering Guide: Satvik & No Onion-Garlic Essentials",
      excerpt: "Important guidelines for preparing traditional Prashad, Bedmi Poori, and Satvik thalis for Mata Ki Chowki & Sundarkand Path.",
      category: "Religious Events",
      publishedAt: new Date().toISOString(),
      coverImage: "https://images.unsplash.com/photo-1533144893879-c65f9d453392?w=600",
    },
    {
      id: "b3",
      slug: "small-gathering-catering-guest-calculator",
      title: "Catering Food Quantity Guide for 50, 100 & 200 Guests",
      excerpt: "Avoid food waste and shortage with our expert guest quantity planning formulas for house parties and anniversary functions.",
      category: "Planning Tips",
      publishedAt: new Date().toISOString(),
      coverImage: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600",
    },
  ];

  const displayBlogs = blogs.length > 0 ? blogs : fallbackBlogs;

  const blogsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
            "name": "Catering Guides & Blog",
            "item": "https://vermacaterersevents.com/blogs"
          }
        ]
      },
      {
        "@type": "CollectionPage",
        "name": "Catering Guides & Event Planning Blogs",
        "description": "Expert advice on wedding menu selection, guest food quantity planning, and catering tips across Delhi NCR.",
        "url": "https://vermacaterersevents.com/blogs"
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogsSchema) }}
      />
      <Header />

      <main className="flex-grow pt-10 pb-10 sm:pt-14">
        <section className="wrap pb-6">
          <h1 className="h1 max-w-3xl">Planning tips, menu ideas and event insights</h1>
          <p className="lead mt-4 max-w-2xl">
            Practical advice from Delhi NCR’s caterers on choosing menus, budget planning, live counter trends and holy function requirements.
          </p>
        </section>

        <section className="wrap py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayBlogs.map((b) => (
              <article
                key={b.id}
                className="bg-white rounded-xl overflow-hidden border border-stone-200 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <img
                      src={b.coverImage || "https://images.unsplash.com/photo-1555244162-803834f70033?w=600"}
                      alt={b.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-stone-400">
                      <span>{b.category || "Catering Guide"}</span>
                      <span aria-hidden>·</span>
                      <span>{new Date(b.publishedAt || b.createdAt || Date.now()).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</span>
                    </div>
                    <h2 className="font-bold text-lg text-stone-900 group-hover:text-amber-800 transition-colors line-clamp-2">
                      {b.title}
                    </h2>
                    <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                      {b.excerpt || b.content?.substring(0, 120) + "..."}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={`/blogs/${b.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline"
                  >
                    Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
