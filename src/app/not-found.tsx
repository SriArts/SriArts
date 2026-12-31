import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container">
      <div className="center-card">
        <span className="eyebrow">Error 404</span>
        <h1>
          This page <em className="accent">wandered off</em>
        </h1>
        <p className="lede" style={{ margin: "0 auto" }}>The artwork or page you are looking for is not here.</p>
        <div className="hero-cta">
          <Link href="/gallery" className="btn btn-primary">Back to the gallery →</Link>
        </div>
      </div>
    </div>
  );
}
