const BASE = "https://vermacaterersevents.com";

/** BreadcrumbList (+ Service when `service` is set) structured data. */
export function JsonLd({ crumbs, service }: { crumbs: [name: string, path: string][]; service?: string }) {
  const [name, path] = crumbs[crumbs.length - 1];
  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [["Home", "/"], ...crumbs].map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: BASE + p })),
    },
  ];
  if (service) {
    graph.push({
      "@type": "Service",
      name,
      description: service,
      url: BASE + path,
      areaServed: ["Dwarka", "West Delhi", "South Delhi", "Gurugram", "Noida", "Greater Noida"],
      provider: { "@type": "FoodEstablishment", name: "Verma Caterers & Events", url: BASE },
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
