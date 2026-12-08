import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { concepts } from "./concepts";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="space-y-16 py-8 sm:space-y-20 sm:py-14">
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="luxitin-eyebrow">Discover Luxitin</p>
          <h1 className="luxitin-title">A gift from nature for luxurious hair</h1>
          <p className="luxitin-intro">
            Luxitin explores how chitin from black soldier fly larvae can be used in
            hair care and packaging. The idea is to give one naturally occurring
            material two useful roles.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="luxitin-button" href="/products">Explore product concepts</Link>
            <Link className="luxitin-outline" href="/science">Read the science</Link>
          </div>
        </div>
        <Image className="luxitin-surface h-auto w-full" src="/images/hero-hair-eco.svg"
          alt="Illustration of the Luxitin hair care and packaging concept" width={2000} height={1200} unoptimized preload />
      </section>

      <section aria-labelledby="one-material" className="grid gap-4 md:grid-cols-2">
        <h2 id="one-material" className="sr-only">One material, two applications</h2>
        <div className="luxitin-surface p-6 sm:p-8">
          <p className="luxitin-eyebrow">The ingredient</p>
          <h3 className="luxitin-heading">What chitin brings to the formula</h3>
          <p className="luxitin-intro">Chitosan, a derivative of chitin, is studied for its ability to form a thin film. That’s the starting point for Luxitin’s hair care research.</p>
          <Link className="luxitin-text-link" href="/science">Meet chitin and chitosan</Link>
        </div>
        <div className="luxitin-surface p-6 sm:p-8">
          <p className="luxitin-eyebrow">The packaging</p>
          <h3 className="luxitin-heading">A second use for the same material</h3>
          <p className="luxitin-intro">We’re exploring chitin-based packaging alongside the formulas. How well it protects a product, and how it should be disposed of, are separate questions to test.</p>
          <Link className="luxitin-text-link" href="/sustainability">Explore the packaging concept</Link>
        </div>
      </section>

      <section aria-labelledby="lineup">
        <p className="luxitin-eyebrow">The lineup</p>
        <h2 id="lineup" className="luxitin-heading">Six hair care concepts</h2>
        <p className="luxitin-intro">Explore the proposed range, from shampoo to overnight care. This site does not take orders.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {concepts.map(({ slug, name }) => (
            <li key={slug}><Link className="luxitin-card-link" href={`/products#${slug}`}>{name}</Link></li>
          ))}
        </ul>
      </section>

      <section id="contact" className="luxitin-surface scroll-mt-6 p-6 sm:p-8">
        <p className="luxitin-eyebrow">Contact</p>
        <h2 className="luxitin-heading">Get in touch with Luxitin</h2>
        <p className="luxitin-intro">For product inquiries, press, or partnerships, email Dawn.</p>
        <a className="luxitin-text-link break-words" href="mailto:dawn@earlylightholdings.com">dawn@earlylightholdings.com</a>
      </section>
    </div>
  );
}
