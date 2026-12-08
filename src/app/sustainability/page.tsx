import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sustainability",
  description: "Explore Luxitin’s approach to using insect-derived chitin in packaging and what still needs testing.",
  alternates: { canonical: "/sustainability" },
};

export default function SustainabilityPage() {
  return (
    <div className="space-y-12 py-8 sm:py-14">
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="luxitin-eyebrow">Sustainability</p>
          <h1 className="luxitin-title">Designing for a second use</h1>
          <p className="luxitin-intro">The Luxitin concept pairs an insect-derived hair care ingredient with packaging that could use the same source material. The goal is to find a useful outlet for material that might otherwise be discarded.</p>
        </div>
        <Image src="/images/chitin-packaging.svg" alt="Concept illustration of Luxitin chitin-based packaging" width={1600} height={1000} className="luxitin-surface h-auto w-full" unoptimized />
      </section>
      <section aria-label="Packaging and sourcing goals" className="grid gap-4 md:grid-cols-2">
        <article className="luxitin-surface p-6 sm:p-8">
          <h2 className="luxitin-heading">Start with the source</h2>
          <p className="luxitin-intro">Processing materials close to where they originate may reduce hauling. The overall impact depends on sourcing, transport, and how the material is processed.</p>
        </article>
        <article className="luxitin-surface p-6 sm:p-8">
          <h2 className="luxitin-heading">Test the whole package</h2>
          <p className="luxitin-intro">A container needs to protect the formula during storage and use. Disposal claims would require evidence for the finished package, including its closures and coatings, under stated conditions.</p>
        </article>
      </section>
      <div className="flex flex-wrap gap-3">
        <Link className="luxitin-button" href="/#contact">Discuss a partnership</Link>
        <Link className="luxitin-outline" href="/science">Read the science</Link>
      </div>
    </div>
  );
}
