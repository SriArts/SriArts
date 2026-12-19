import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <div className="panel" style={{ textAlign: "center", margin: "150px auto 90px", maxWidth: 640 }}>
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: 56, margin: "12px 0" }}>This page wandered off</h1>
        <p className="lede" style={{ margin: "0 auto 24px" }}>The artwork or page you are looking for is not here.</p>
        <Link href="/gallery" className="btn btn-primary">Back to the gallery →</Link>
      </div>
    </div>
  );
}
