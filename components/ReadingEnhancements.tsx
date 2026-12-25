"use client";

import { useEffect, useState } from "react";

export function ReadingEnhancements() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLHeadingElement>(".article-content h2[id]"),
    );

    const onScroll = () => {
      const article = document.querySelector<HTMLElement>(".article-content");
      if (!article) {
        setProgress(0);
        return;
      }
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.65);
      const passed = Math.min(total, Math.max(0, -rect.top + 120));
      setProgress(Math.round((passed / total) * 100));

      let currentId = "";
      let currentTitle = "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= 160) {
          currentId = heading.id;
          currentTitle = heading.textContent?.replace(/#$/, "").trim() ?? "";
        }
      }
      setActiveSection(currentTitle);

      document.querySelectorAll<HTMLAnchorElement>(".toc a").forEach((link) => {
        const href = link.getAttribute("href");
        if (href === `#${currentId}`) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-code-block]"));
    const cleanups: Array<() => void> = [];

    for (const block of blocks) {
      const btn = block.querySelector<HTMLButtonElement>(".copy-btn");
      const code = block.querySelector<HTMLElement>("code");
      if (!btn || !code) continue;

      let timer: number | undefined;
      const handleClick = async () => {
        const text = code.textContent ?? "";
        try {
          await navigator.clipboard.writeText(text);
          btn.textContent = "Copied";
          btn.dataset.copied = "true";
        } catch {
          btn.textContent = "Failed";
        }
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          btn.textContent = "Copy";
          delete btn.dataset.copied;
        }, 1800);
      };

      btn.addEventListener("click", handleClick);
      cleanups.push(() => {
        btn.removeEventListener("click", handleClick);
        window.clearTimeout(timer);
      });
    }

    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, []);

  return (
    <>
      <div className="reading-progress" aria-hidden="true">
        <div
          className="reading-progress-bar"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
      {progress > 0 && (
        <div className="reading-telemetry" aria-hidden="true">
          <span className="reactor-dot" />
          <span className="telemetry-pct">{String(progress).padStart(2, "0")}%</span>
          {activeSection && <span className="telemetry-sec">{activeSection}</span>}
        </div>
      )}
    </>
  );
}
