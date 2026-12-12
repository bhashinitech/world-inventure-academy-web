import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <h1 className="text-[clamp(2rem,6vw,3.25rem)] leading-tight">
          This page is not in the notebook.
        </h1>
        <p className="mt-4 max-w-[50ch] text-lg text-ink-soft">
          The link may be old or mistyped. The programmes and contact details
          are one tap away.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/programmes" className="btn btn-ink">
            See all programmes
          </Link>
          <Link href="/" className="btn btn-ghost">
            Go to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
