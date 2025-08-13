import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { whitepapers } from "@/lib/whitepapers";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const wp = whitepapers[slug];
  if (!wp) return { title: "Thanks" };
  return { title: `Thanks — ${wp.title}` };
}

export default async function ThanksPage({ params }: PageProps) {
  const { slug } = await params;
  const wp = whitepapers[slug];
  if (!wp) return notFound();

  return (
    <main className="mx-auto max-w-xl px-6 py-16 text-center">
      <h1 className="text-3xl font-bold">Thank you!</h1>
      <p className="mt-3 text-gray-700">Your download is ready.</p>
      <div className="mt-6">
        <a href={wp.pdf} className="inline-block rounded px-5 py-3 font-semibold text-white" style={{ backgroundColor: "#EF7800" }}>
          Download PDF
        </a>
      </div>

      <p className="mt-8 text-sm text-gray-600">
        Looking for more? Explore other whitepapers on the
        {" "}
        <Link className="underline" href="/">overview page</Link>.
      </p>
    </main>
  );
}


