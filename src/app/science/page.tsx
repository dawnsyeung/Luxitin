import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Science",
  description: "Learn what chitin and chitosan are and what Luxitin is exploring in hair care.",
  alternates: { canonical: "/science" },
};

export default function SciencePage() {
  return (
    <div className="space-y-12 py-8 sm:py-14">
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="luxitin-eyebrow">The science</p>
          <h1 className="luxitin-title">From chitin to a hair care ingredient</h1>
          <p className="luxitin-intro">Chitin is a naturally occurring material found in insect exoskeletons. Luxitin focuses on chitin from black soldier fly larvae and its potential applications in hair care and packaging.</p>
        </div>
        <Image src="/images/chitin-molecular-structure.svg" alt="Conceptual illustration of chitin’s molecular structure" width={1600} height={1000} className="luxitin-surface h-auto w-full" unoptimized />
      </section>
      <section aria-label="Research focus" className="grid gap-4 md:grid-cols-2">
        <article className="luxitin-surface p-6 sm:p-8">
          <h2 className="luxitin-heading">Chitin and chitosan aren’t the same</h2>
          <p className="luxitin-intro">Chitosan is derived from chitin. Its film-forming properties make it a candidate for hair care formulations. The effect depends on the ingredient and the finished formula.</p>
        </article>
        <article className="luxitin-surface p-6 sm:p-8">
          <h2 className="luxitin-heading">What needs testing</h2>
          <p className="luxitin-intro">Ingredient research isn’t the same as a finished-product result. Testing the finished formulas would be the basis for any claims about strength, shine, or breakage.</p>
        </article>
      </section>
      <div className="flex flex-wrap gap-3">
        <Link className="luxitin-button" href="/products">Explore product concepts</Link>
        <Link className="luxitin-outline" href="/sustainability">Explore the packaging concept</Link>
      </div>
    </div>
  );
}
