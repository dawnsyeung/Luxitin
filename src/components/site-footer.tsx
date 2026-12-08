import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-6 border-t border-[color:var(--line)] py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div>
          <p className="font-semibold">Luxitin</p>
          <p className="mt-1 text-sm text-[color:var(--muted)]">Chitin-based hair care and packaging concepts.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link href="/products">Products</Link>
          <Link href="/science">Science</Link>
          <Link href="/sustainability">Sustainability</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
      <p className="mt-6 text-xs text-[color:var(--muted)]">© {new Date().getFullYear()} Luxitin.</p>
    </footer>
  );
}
