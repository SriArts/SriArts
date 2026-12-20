"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container">
      <div className="center-card">
        <span className="eyebrow">Something went wrong</span>
        <h1>
          That did not <em className="accent">load</em>
        </h1>
        <p className="lede" style={{ margin: "0 auto" }}>
          Please try again. If it keeps happening, email us and we will sort it out.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => reset()}>Try again</button>
        </div>
      </div>
    </div>
  );
}
