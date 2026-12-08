import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import lineupImage from "../../../luxitin_img_9.png";
import { concepts } from "../concepts";

export const metadata: Metadata = {
  title: "Product Concepts",
  description: "Explore six Luxitin hair care concepts and see how to inquire about the lineup.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="space-y-12 py-8 sm:py-14">
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="luxitin-eyebrow">Product concepts</p>
          <h1 className="luxitin-title">The Luxitin lineup</h1>
          <p className="luxitin-intro">Six product concepts built around a shared ingredient idea. The packaging shown is illustrative; this site does not take orders.</p>
          <Link className="luxitin-button mt-7" href="/#contact">Ask about the lineup</Link>
        </div>
        <Image src={lineupImage} alt="Luxitin lineup packaging concept" className="luxitin-surface h-auto w-full" sizes="(min-width: 1024px) 50vw, 100vw" preload />
      </section>
      <section aria-labelledby="concepts">
        <h2 id="concepts" className="luxitin-heading">Explore the range</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {concepts.map(({ slug, name, description }) => (
            <article key={slug} id={slug} className="luxitin-surface scroll-mt-6 overflow-hidden">
              <Image src={`/images/products/${slug}.svg`} alt={`${name} packaging illustration`} width={1200} height={640} className="h-auto w-full" unoptimized />
              <div className="p-5">
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="mt-2 text-sm text-[color:var(--muted)]">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Link className="luxitin-outline" href="/science">Learn about the ingredient</Link>
    </div>
  );
}
