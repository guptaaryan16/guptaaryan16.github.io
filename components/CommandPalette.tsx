"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects } from "../data/projects";
import { SITE } from "../lib/site";

export type CommandPost = {
  slug: string;
  title: string;
  summary: string;
  year: string;
};

type CommandItem = {
  id: string;
  group: "NAVIGATION" | "WRITING" | "R&D PROJECTS" | "ACTIONS";
  title: string;
  subtitle: string;
  keywords?: string;
  shortcut?: string;
  action: () => void;
};

export function CommandPalette({
  open,
  onClose,
  onOpenTerminal,
  onToggleTheme,
  posts,
}: {
  open: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onToggleTheme: () => void;
  posts: CommandPost[];
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState("");

  const items = useMemo<CommandItem[]>(() => {
    const go = (href: string) => {
      onClose();
      if (href.startsWith("http") || href.startsWith("mailto:")) {
        window.open(href, "_blank", "noreferrer");
      } else {
        router.push(href);
      }
    };

    const navItems: CommandItem[] = [
      { id: "nav-home", group: "NAVIGATION", title: "Home", subtitle: "Overview, core schematic & R&D deck", action: () => go("/") },
      { id: "nav-writing", group: "NAVIGATION", title: "Writing", subtitle: `${posts.length} field notes & engineering essays`, action: () => go("/posts/") },
      { id: "nav-about", group: "NAVIGATION", title: "About", subtitle: "Background, Meesho, IIT Roorkee & open source", action: () => go("/about/") },
      { id: "nav-rss", group: "NAVIGATION", title: "RSS Feed", subtitle: "/rss.xml syndication feed", action: () => go("/rss.xml") },
    ];

    const postItems: CommandItem[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      group: "WRITING",
      title: post.title,
      subtitle: `${post.year} · ${post.summary}`,
      keywords: post.slug,
      action: () => go(`/posts/${post.slug}/`),
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: "R&D PROJECTS",
      title: project.name,
      subtitle: `${project.year} · ${project.stack.join(" · ")}`,
      keywords: `${project.category} ${project.description}`,
      action: () => go(project.href),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-terminal",
        group: "ACTIONS",
        title: "Open J.A.R.V.I.S. Terminal",
        subtitle: "Interactive CLI — ls projects, whoami, bench mlx",
        shortcut: "`",
        action: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: "nav-train",
        group: "NAVIGATION",
        title: "Neural Training Lab",
        subtitle: "Live 2→8→1 MLP backpropagation in browser",
        action: () => {
          onClose();
          router.push("/#training-lab");
        },
      },
      {
        id: "act-surge",
        group: "ACTIONS",
        title: "Pulse Arc Reactor (Overdrive 121%)",
        subtitle: "Trigger capacitor surge shockwave across core",
        action: () => {
          onClose();
          window.dispatchEvent(new Event("ag-reactor-surge"));
        },
      },
      {
        id: "act-blue-cobalt",
        group: "ACTIONS",
        title: "Blue Spectrum: Stark Azure",
        subtitle: "Switch heading & core accent to Stark Azure (#58a6ff)",
        action: () => {
          document.documentElement.dataset.accent = "cobalt";
          try { window.localStorage.setItem("ag-accent", "cobalt"); } catch {}
          window.dispatchEvent(new CustomEvent("ag-accent-change", { detail: "cobalt" }));
          onClose();
        },
      },
      {
        id: "act-blue-ice",
        group: "ACTIONS",
        title: "Blue Spectrum: Arc Ice",
        subtitle: "Switch heading & core accent to classic Stark ice (#67d8ef)",
        action: () => {
          document.documentElement.dataset.accent = "ice";
          try { window.localStorage.setItem("ag-accent", "ice"); } catch {}
          window.dispatchEvent(new CustomEvent("ag-accent-change", { detail: "ice" }));
          onClose();
        },
      },
      {
        id: "act-theme",
        group: "ACTIONS",
        title: "Toggle Mark VIII / Blueprint Theme",
        subtitle: "Switch between dark obsidian and light drafting paper",
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "act-email",
        group: "ACTIONS",
        title: "Copy Email Address",
        subtitle: SITE.email,
        action: async () => {
          try {
            await navigator.clipboard.writeText(SITE.email);
            setToast("Email copied to clipboard");
          } catch {
            setToast(SITE.email);
          }
          window.setTimeout(() => {
            setToast("");
            onClose();
          }, 800);
        },
      },
      {
        id: "act-github",
        group: "ACTIONS",
        title: "Open GitHub Profile",
        subtitle: "github.com/guptaaryan16",
        action: () => go(SITE.social.github),
      },
      {
        id: "act-resume",
        group: "ACTIONS",
        title: "Download Resume",
        subtitle: "Latest CV (PDF)",
        action: () => go(SITE.resumeUrl),
      },
    ];

    return [...navItems, ...actionItems, ...projectItems, ...postItems];
  }, [onClose, onOpenTerminal, onToggleTheme, posts, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        (item.keywords ?? "").toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setToast("");
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].action();
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  }

  const groups: CommandItem["group"][] = ["NAVIGATION", "ACTIONS", "R&D PROJECTS", "WRITING"];
  let flatIdx = -1;

  return (
    <div
      className="hud-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="palette-dialog" onKeyDown={handleKeyDown}>
        <span className="corner-tick tl" aria-hidden="true" />
        <span className="corner-tick tr" aria-hidden="true" />

        <div className="palette-input-row">
          <span className="palette-prompt" aria-hidden="true">⌘</span>
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder="Jump to a post, R&D project, terminal, or action…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search commands"
          />
          <kbd className="kbd-chip">ESC</kbd>
        </div>

        <div className="palette-results" role="listbox">
          {filtered.length === 0 ? (
            <div className="palette-empty">No matching command for “{query}”.</div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div className="palette-group" key={group}>
                  <div className="palette-group-title">{group}</div>
                  {groupItems.map((item) => {
                    flatIdx += 1;
                    const idx = flatIdx;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`palette-item${isActive ? " is-active" : ""}`}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                      >
                        <span className="palette-item-copy">
                          <strong>{item.title}</strong>
                          <small>{item.subtitle}</small>
                        </span>
                        {item.shortcut ? (
                          <kbd className="kbd-chip">{item.shortcut}</kbd>
                        ) : (
                          <span className="palette-item-arrow" aria-hidden="true">↵</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="palette-footer">
          <span>{toast || "↑↓ Navigate · ↵ Execute · ESC Close"}</span>
          <span>STARK-HUD · AG-MK8</span>
        </div>
      </div>
    </div>
  );
}
