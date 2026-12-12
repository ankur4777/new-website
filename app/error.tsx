"use client";
import Link from "next/link";

export default function ErrorPage({ retry }: { error: Error & {digest?: string}; retry: () => void }) {
  return <section className="section-wrap not-found">
    <span className="eyebrow">LET'S GET BACK ON TRACK</span>
    <h1>Something didn’t<br/><span className="gradient-text">load as expected.</span></h1>
    <p>Try loading this page again, or return to the service directory.</p>
    <div><button type="button" onClick={retry} className="button button-primary">Try again</button><Link href="/services" className="button button-secondary">Explore services</Link></div>
  </section>;
}
