import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap not-found">
      <p className="kicker">ERROR · 404</p>
      <h1>This page isn’t on the chip.</h1>
      <p className="lede">
        The link you followed may have moved or been removed. Head back home or browse the writing archive.
      </p>
      <div className="not-found-links">
        <Link href="/">← Back home</Link>
        <Link href="/posts/">Browse writing ↗</Link>
      </div>
    </main>
  );
}
