import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { legalText, type LegalField } from "@/lib/legal";

const bold = (s: string) =>
  s.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? <strong key={i} className="font-semibold text-stone-900 dark:text-stone-100">{part}</strong> : part
  );

// Minimal formatting for admin-written text: "#"/"##" headings, "- " bullets, **bold**.
function render(text: string) {
  const out: React.ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (!items.length) return;
    out.push(
      <ul key={out.length} className="list-disc space-y-1.5 pl-5">
        {items.map((t, i) => <li key={i}>{bold(t)}</li>)}
      </ul>
    );
    items = [];
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (/^[-*] /.test(line)) { items.push(line.slice(2)); continue; }
    flush();
    if (!line || line.startsWith("# ")) continue; // the page already has its own h1
    if (/^#{2,} /.test(line)) out.push(<h2 key={out.length} className="h3 pt-4 text-stone-900 dark:text-white">{line.replace(/^#+ /, "")}</h2>);
    else out.push(<p key={out.length}>{bold(line)}</p>);
  }
  flush();
  return out;
}

export async function LegalPage({ title, field }: { title: string; field: LegalField }) {
  let saved: string | undefined;
  let updatedAt: Date | undefined;
  try {
    const row = await prisma.footerSettings.findUnique({ where: { id: "default" } });
    saved = row?.[field];
    updatedAt = row?.updatedAt;
  } catch {
    // DB unreachable: show the default text rather than an error page
  }

  return (
    <div className="flex min-h-screen flex-col justify-between">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-stone-500">
          <Link href="/" className="hover:text-amber-700">Home</Link>
          <span>/</span>
          <span className="text-stone-800 dark:text-stone-200">{title}</span>
        </nav>
        <h1 className="h1">{title}</h1>
        {updatedAt && (
          <p className="mt-2 text-xs text-stone-500">
            Last updated: {updatedAt.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        )}
        <div className="mt-8 space-y-4 border-t border-stone-200 pt-8 text-sm leading-relaxed text-stone-600 sm:text-base dark:border-stone-800 dark:text-stone-300">
          {render(legalText(field, saved))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
