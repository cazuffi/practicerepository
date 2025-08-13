import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { whitepapers } from "@/lib/whitepapers";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[]>>;
};

export function generateStaticParams() {
  return Object.values(whitepapers).map((wp) => ({ slug: wp.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const wp = whitepapers[slug];
  if (!wp) return { title: "Whitepaper" };
  const ogImage = wp.cover.startsWith("http") ? wp.cover : `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}${wp.cover}`;
  return {
    title: `${wp.title} | Weidmüller Whitepaper`,
    description: wp.subtitle,
    openGraph: {
      title: `${wp.title} | Weidmüller Whitepaper`,
      description: wp.subtitle,
      type: "article",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${wp.title} | Weidmüller Whitepaper`,
      description: wp.subtitle,
      images: [ogImage],
    },
  };
}

export default async function WhitepaperPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const wp = whitepapers[slug];
  if (!wp) return notFound();
  const sp = await searchParams;
  const utm = {
    utm_source: (sp.utm_source as string) || "",
    utm_medium: (sp.utm_medium as string) || "",
    utm_campaign: (sp.utm_campaign as string) || "",
    utm_term: (sp.utm_term as string) || "",
    utm_content: (sp.utm_content as string) || "",
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-8 grid gap-8 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl font-bold leading-tight">{wp.title}</h1>
          <div className="mt-3 h-1 w-20" style={{ backgroundColor: "#EF7800" }} />
          <p className="mt-4 text-gray-700">{wp.description}</p>

          <ul className="mt-6 space-y-2 text-gray-700">
            {wp.bulletPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: "#EF7800" }} />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <a href="#download" className="inline-block rounded px-5 py-3 font-semibold text-white" style={{ backgroundColor: "#EF7800" }}>
              Get the whitepaper
            </a>
          </div>
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border bg-gray-50">
          {/* cover visual */}
          <Image src={wp.cover} alt="Cover" fill className="object-cover" />
        </div>
      </section>

      {/* Form section */}
      <section id="download" className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-12 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Download now</h2>
            <p className="mt-2 text-gray-700">Fill in your details to receive the PDF.</p>
            <div className="mt-4 rounded-lg bg-white p-4 text-sm text-gray-600">
              We respect your privacy. Your information will only be used to deliver this content and relevant updates.
            </div>
          </div>

          <div>
            <DownloadForm slug={slug} pdf={wp.pdf} utm={utm} />
          </div>
        </div>
      </section>
    </div>
  );
}

function DownloadForm({ slug, pdf, utm }: { slug: string; pdf: string; utm: Record<string, string> }) {
  async function action(formData: FormData) {
    "use server";
    const data = Object.fromEntries(formData) as Record<string, string>;
    if (data.website) {
      redirect(`/whitepaper/${slug}`);
    }
    // Persist lead (best-effort)
    try {
      await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/lead`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, slug, pdf }),
      });
    } catch {
      // ignore errors in demo
    }
    // Redirect to thank-you page where the PDF link is provided
    redirect(`/whitepaper/${slug}/thanks`);
  }

  return (
    <form action={action} className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium">First name</label>
          <input name="firstName" required className="mt-1 w-full rounded border px-3 py-2 outline-none focus:ring" />
        </div>
        <div>
          <label className="block text-sm font-medium">Last name</label>
          <input name="lastName" required className="mt-1 w-full rounded border px-3 py-2 outline-none focus:ring" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium">Business email</label>
          <input type="email" name="email" required className="mt-1 w-full rounded border px-3 py-2 outline-none focus:ring" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium">Company</label>
          <input name="company" className="mt-1 w-full rounded border px-3 py-2 outline-none focus:ring" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium">Country</label>
          <input name="country" className="mt-1 w-full rounded border px-3 py-2 outline-none focus:ring" />
        </div>
        {/* UTM capture */}
        <input type="hidden" name="utm_source" value={utm.utm_source} />
        <input type="hidden" name="utm_medium" value={utm.utm_medium} />
        <input type="hidden" name="utm_campaign" value={utm.utm_campaign} />
        <input type="hidden" name="utm_term" value={utm.utm_term} />
        <input type="hidden" name="utm_content" value={utm.utm_content} />
        {/* Honeypot */}
        <input type="text" name="website" tabIndex={-1} aria-hidden="true" className="hidden" />
      </div>

      <div className="mt-4 flex items-start gap-2 text-sm text-gray-600">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          I agree to receive communications and accept the <a href="#" className="underline">privacy policy</a>.
        </span>
      </div>

      <button type="submit" className="mt-6 w-full rounded px-4 py-2 font-semibold text-white" style={{ backgroundColor: "#EF7800" }}>
        Access PDF
      </button>

      {/* Result behavior handled by a client component wrapper or redirect in real integration */}
      <p className="mt-3 text-xs text-gray-500">After submit, we would email the link or start a secure download.</p>
    </form>
  );
}


