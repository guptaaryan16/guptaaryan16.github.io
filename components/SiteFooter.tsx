import { SITE } from "../lib/site";

export function SiteFooter() {
  return (
    <footer className="footer wrap">
      <span>{SITE.name.toUpperCase()} · 2026</span>
      <div className="footer-links">
        <a href={SITE.social.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={SITE.social.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={SITE.social.x} target="_blank" rel="noreferrer">
          X
        </a>
        <a href={`mailto:${SITE.email}`}>Email</a>
        <a href="/rss.xml">RSS</a>
      </div>
    </footer>
  );
}
