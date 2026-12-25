"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "../lib/site";

type Theme = "dark" | "light";

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors in private browsing
    }
  }

  const isHome = pathname === "/";
  const isWriting = pathname.startsWith("/posts");
  const isAbout = pathname.startsWith("/about");

  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <img src="/chip-mark.svg" alt="" width={26} height={26} />
        <span>{SITE.name.toUpperCase()}</span>
      </Link>
      <nav aria-label="Primary navigation">
        <Link href="/" aria-current={isHome ? "page" : undefined}>
          HOME
        </Link>
        <Link href="/posts/" aria-current={isWriting ? "page" : undefined}>
          WRITING
        </Link>
        <Link href="/about/" aria-current={isAbout ? "page" : undefined}>
          ABOUT
        </Link>
        <a href={SITE.resumeUrl} target="_blank" rel="noreferrer">
          RESUME ↓
        </a>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  );
}
