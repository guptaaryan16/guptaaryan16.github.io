"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "../lib/site";
import { CommandPalette, type CommandPost } from "./CommandPalette";
import { JarvisTerminal } from "./JarvisTerminal";

type Theme = "dark" | "light";

export function StarkShell({
  posts,
  children,
}: {
  posts: CommandPost[];
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const [theme, setTheme] = useState<Theme>("dark");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem("theme", next);
      } catch {
        // ignore private browsing storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const inEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setTerminalOpen(false);
        setPaletteOpen((prev) => !prev);
      } else if (event.key === "`" && !inEditable && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setPaletteOpen(false);
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isHome = pathname === "/";
  const isWriting = pathname.startsWith("/posts");
  const isAbout = pathname.startsWith("/about");

  return (
    <>
      <header className="topbar">
        <Link className="brand" href="/">
          <span className="brand-ring-wrap">
            <svg className="brand-scroll-ring" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="16" stroke="var(--border-strong)" strokeWidth="1.4" fill="none" />
              <circle
                cx="18"
                cy="18"
                r="16"
                stroke="var(--accent)"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={100.53}
                strokeDashoffset={100.53 * (1 - scrollPct)}
                transform="rotate(-90 18 18)"
              />
            </svg>
            <img src="/chip-mark.svg" alt="" width={24} height={24} />
          </span>
          <span className="brand-text">
            <strong>{SITE.name.toUpperCase()}</strong>
            <small>AG-MK8 · {Math.round(scrollPct * 100)}%</small>
          </span>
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

          <div className="hud-controls">
            <button
              type="button"
              className="hud-icon-btn cmd-trigger"
              onClick={() => {
                setTerminalOpen(false);
                setPaletteOpen(true);
              }}
              aria-label="Open command palette (Ctrl or Cmd + K)"
              title="Command palette (⌘K)"
            >
              <span>⌘K</span>
            </button>
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => {
                setPaletteOpen(false);
                setTerminalOpen((prev) => !prev);
              }}
              aria-pressed={terminalOpen}
              aria-label="Toggle workshop terminal"
              title="Workshop terminal (`)"
            >
              <span>&gt;_</span>
            </button>
            <button
              type="button"
              className="hud-icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "Blueprint light" : "Mark VIII dark"} mode`}
              title={`Switch to ${theme === "dark" ? "Blueprint light" : "Mark VIII dark"} mode`}
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      <div id="main-content">{children}</div>

      <footer className="footer wrap">
        <div className="footer-status">
          <span className="reactor-dot" aria-hidden="true" />
          <span>SYS: ONLINE · {SITE.name.toUpperCase()} · 2026</span>
        </div>
        <div className="footer-links">
          <button
            type="button"
            className="footer-cmd-btn"
            onClick={() => setPaletteOpen(true)}
          >
            ⌘K
          </button>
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

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onToggleTheme={toggleTheme}
        posts={posts}
      />

      <JarvisTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleTheme={toggleTheme}
        posts={posts}
      />
    </>
  );
}
