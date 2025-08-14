import Link from "next/link";
import Image from "next/image";
import SearchAndFilterForm from "@/components/SearchAndFilterForm";
import { whitepapers } from "@/lib/whitepapers";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[]>> }) {
  const sp = await searchParams;
  const query = typeof sp?.q === "string" ? (sp.q as string).toLowerCase() : "";
  const selectedIndustries = new Set(
    (Array.isArray(sp.industry) ? sp.industry : sp.industry ? [sp.industry] : []).map((v) => String(v))
  );
  const selectedSolutions = new Set(
    (Array.isArray(sp.solution) ? sp.solution : sp.solution ? [sp.solution] : []).map((v) => String(v))
  );
  const all = Object.values(whitepapers);
  const items = all.filter((wp) => {
    const matchesQuery = !query
      ? true
      : wp.title.toLowerCase().includes(query) || wp.subtitle.toLowerCase().includes(query);
    const matchesIndustry = selectedIndustries.size === 0
      ? true
      : wp.industries.some((i) => selectedIndustries.has(i));
    const matchesSolution = selectedSolutions.size === 0
      ? true
      : wp.solutions.some((s) => selectedSolutions.has(s));
    return matchesQuery && matchesIndustry && matchesSolution;
  });
  const industries = Array.from(new Set(all.flatMap((w) => w.industries))).sort();
  const solutions = Array.from(new Set(all.flatMap((w) => w.solutions))).sort();
  const featured = Object.values(whitepapers)[0];

  // Filter for suggestions: only whitepapers matching selected filters
  const filteredSuggestions = all.filter((wp) => {
    const matchesIndustry = selectedIndustries.size === 0
      ? true
      : wp.industries.some((i) => selectedIndustries.has(i));
    const matchesSolution = selectedSolutions.size === 0
      ? true
      : wp.solutions.some((s) => selectedSolutions.has(s));
    return matchesIndustry && matchesSolution;
  });

  return (
    <main>
      {/* Hero */}
      <section className="bg-gray-50 border-b">
        <div className="mx-auto max-w-6xl px-6 py-16 grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <h1
              className="text-4xl font-bold animate-flash"
              style={{
                animation: "flash-in 1.2s cubic-bezier(.4,0,.2,1)"
              }}
            >
              Weidmüller Whitepapers
            </h1>
/* Add flashing animation to global styles */
            <div className="mt-3 h-1 w-20" style={{ backgroundColor: "#EF7800" }} />
            <p className="mt-4 text-gray-700 max-w-2xl">
              Practical, engineering-led guidance on connectivity, edge, and safety—built from real deployments.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#whitepapers" className="rounded px-4 py-2 font-semibold text-white" style={{ backgroundColor: "#EF7800" }}>Browse all</a>
              <Link href={`/whitepaper/${featured.slug}`} className="rounded border px-4 py-2 font-semibold">Latest whitepaper</Link>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-600">Featured</h3>
            <Link href={`/whitepaper/${featured.slug}`} className="mt-2 block">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-gray-100">
                <Image src={featured.cover} alt="Cover" fill className="object-cover" />
              </div>
              <div className="mt-4">
                <div className="h-1 w-10" style={{ backgroundColor: "#EF7800" }} />
                <h3 className="mt-2 text-lg font-semibold">{featured.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{featured.subtitle}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Search + filters (simple keyword) */}
      <section className="mx-auto max-w-6xl px-6 pt-10" id="whitepapers">
        <SearchAndFilterForm
          initialQuery={query}
          suggestions={filteredSuggestions.map((w) => ({ title: w.title, slug: w.slug }))}
          industries={industries}
          solutions={solutions}
          selectedIndustries={selectedIndustries}
          selectedSolutions={selectedSolutions}
        />
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-6 py-10 grid gap-6 sm:grid-cols-2">
        {items.map((wp) => (
          <Link
            key={wp.slug}
            href={`/whitepaper/${wp.slug}`}
            className="rounded-xl border bg-white shadow-sm hover:shadow-md transition overflow-hidden"
          >
            <div className="relative aspect-[16/9] w-full bg-gray-100">
              <Image src={wp.cover} alt="Cover" fill className="object-cover" />
            </div>
            <div className="p-6">
              <div className="h-1 w-14" style={{ backgroundColor: "#EF7800" }} />
              <h3 className="mt-3 text-xl font-semibold">{wp.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{wp.subtitle}</p>
              <div className="mt-4 inline-block rounded bg-black px-4 py-2 text-sm font-semibold text-white">
                View & Download
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Trust strip */}
      <section className="bg-white border-t">
        <div className="mx-auto max-w-6xl px-6 py-10 text-center text-sm text-gray-600">
          Trusted by engineers worldwide • ISO-certified processes • Secure downloads
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-semibold">FAQ</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-medium">What’s inside each whitepaper?</h3>
            <p className="text-gray-700">Actionable guidance, checklists, and reference architectures.</p>
          </div>
          <div>
            <h3 className="font-medium">How is my data used?</h3>
            <p className="text-gray-700">We only use your info to deliver this content and relevant updates.</p>
          </div>
          <div>
            <h3 className="font-medium">Can I share the PDF?</h3>
            <p className="text-gray-700">Yes, please reference Weidmüller as the source.</p>
          </div>
          <div>
            <h3 className="font-medium">Will I get spammed?</h3>
            <p className="text-gray-700">You can opt out anytime; we keep communications relevant.</p>
          </div>
        </div>
      </section>

      {/* Soft subscribe CTA */}
      <section className="bg-gray-50 border-t">
        <div className="mx-auto max-w-6xl px-6 py-12 text-center">
          <h3 className="text-xl font-semibold">Get updates on new whitepapers</h3>
          <form className="mt-4 mx-auto flex max-w-md gap-3">
            <input type="email" placeholder="Your email" className="w-full rounded border px-3 py-2 outline-none focus:ring" />
            <button className="rounded px-4 py-2 font-semibold text-white" style={{ backgroundColor: "#EF7800" }}>
              Subscribe
            </button>
          </form>
          <p className="mt-2 text-xs text-gray-500">By subscribing you agree to our privacy policy.</p>
        </div>
      </section>
    </main>
  );
}
