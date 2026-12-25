"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects } from "../data/projects";
import { SITE } from "../lib/site";
import type { CommandPost } from "./CommandPalette";

type Line = {
  id: number;
  kind: "cmd" | "out" | "accent" | "err" | "dim";
  text: string;
};

const COMMAND_NAMES = [
  "help",
  "whoami",
  "ls",
  "projects",
  "posts",
  "open",
  "cat",
  "bench",
  "stack",
  "contact",
  "theme",
  "accent",
  "overdrive",
  "train",
  "stark",
  "clear",
  "exit",
];

const INITIAL_LINES: Line[] = [
  { id: 1, kind: "accent", text: "J.A.R.V.I.S. // ARYAN GUPTA WORKSHOP SHELL v2.6" },
  { id: 2, kind: "dim", text: "Type 'help' for commands, 'Tab' to autocomplete, 'Esc' to close." },
];

export function JarvisTerminal({
  open,
  onClose,
  onToggleTheme,
  posts,
}: {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  posts: CommandPost[];
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(3);

  const [lines, setLines] = useState<Line[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines, open]);

  if (!open) return null;

  function append(entries: Array<{ kind: Line["kind"]; text: string }>) {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({
        id: nextId.current++,
        kind: entry.kind,
        text: entry.text,
      })),
    ]);
  }

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    append([{ kind: "cmd", text: `aryan@lab:~$ ${trimmed}` }]);
    setHistory((prev) => [trimmed, ...prev.slice(0, 39)]);
    setHistoryIdx(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = args.join(" ").toLowerCase();

    if (cmd === "clear") {
      setLines([]);
      return;
    }
    if (cmd === "exit" || cmd === "quit") {
      onClose();
      return;
    }
    if (cmd === "help") {
      append([
        { kind: "accent", text: "AVAILABLE COMMANDS" },
        { kind: "out", text: "  whoami              profile summary & current focus" },
        { kind: "out", text: "  ls projects         list R&D builds & GitHub repos" },
        { kind: "out", text: "  ls posts            list published blog posts" },
        { kind: "out", text: "  open <target>       open home, writing, about, or a post/project" },
        { kind: "out", text: "  cat <project>       inspect specs for mantra, mlx_go, micrograd-c..." },
        { kind: "out", text: "  bench mlx           show recorded MLX C++ vs Python test result" },
        { kind: "out", text: "  stack               languages, frameworks & hardware focus" },
        { kind: "out", text: "  contact             GitHub, LinkedIn, X, email & resume" },
        { kind: "out", text: "  train               jump to live MLP training lab" },
        { kind: "out", text: "  overdrive           pulse Arc Reactor at 121%" },
        { kind: "out", text: "  accent <blue>       ice | cobalt | sapphire | cerulean | glacier" },
        { kind: "out", text: "  theme               toggle Mark VIII (dark) / Blueprint (light)" },
        { kind: "out", text: "  stark               system diagnostics" },
        { kind: "out", text: "  clear / exit        clear output or close terminal" },
      ]);
      return;
    }
    if (cmd === "whoami") {
      append([
        { kind: "out", text: "Aryan Gupta — Electrical Engineering (IIT Roorkee)" },
        { kind: "out", text: "Role     : Software @ Meesho" },
        { kind: "out", text: "Past     : Quansight Labs (PyTorch-Ignite) · LFX (WasmEdge × MLX)" },
        { kind: "out", text: "Focus    : Inference, CUDA, Triton, Apple MLX, C/C++, Languages" },
      ]);
      return;
    }
    if (cmd === "projects" || (cmd === "ls" && arg === "projects")) {
      append([
        { kind: "accent", text: "R&D DECK MODULES" },
        ...projects.map((p) => ({
          kind: "out" as const,
          text: `  [${p.year}] ${p.name.padEnd(28, " ")} ${p.status.padEnd(10, " ")} ${p.stack.join(", ")}`,
        })),
        { kind: "dim", text: "Tip: run 'cat mantra' or 'open mlx_go'" },
      ]);
      return;
    }
    if (cmd === "posts" || (cmd === "ls" && (arg === "posts" || arg === "writing"))) {
      append([
        { kind: "accent", text: "FIELD NOTES" },
        ...posts.map((p) => ({
          kind: "out" as const,
          text: `  [${p.year}] ${p.slug.padEnd(26, " ")} ${p.title}`,
        })),
        { kind: "dim", text: "Tip: run 'open my_lfx_journey' or 'open writing'" },
      ]);
      return;
    }
    if (cmd === "ls") {
      append([
        { kind: "out", text: "  projects/   posts/   about.md   resume.pdf   rss.xml" },
        { kind: "dim", text: "Try: 'ls projects' or 'ls posts'" },
      ]);
      return;
    }
    if (cmd === "cat") {
      if (!arg) {
        append([{ kind: "err", text: "Usage: cat <project-name> (e.g. cat mantra, cat mlx_go)" }]);
        return;
      }
      const match = projects.find(
        (p) =>
          p.id.toLowerCase().includes(arg) ||
          p.name.toLowerCase().includes(arg),
      );
      if (match) {
        append([
          { kind: "accent", text: `${match.name} (${match.year}) · ${match.status}` },
          { kind: "out", text: match.description },
          { kind: "out", text: `Stack : ${match.stack.join(" · ")}` },
          { kind: "out", text: `Link  : ${match.repoHref ?? match.href}` },
        ]);
        return;
      }
      if (arg.startsWith("about")) {
        append([
          { kind: "out", text: "From circuits at IIT Roorkee to software, open source, and low-level ML systems." },
        ]);
        return;
      }
      append([{ kind: "err", text: `No module matching '${arg}'. Try 'ls projects'.` }]);
      return;
    }
    if (cmd === "open") {
      if (!arg) {
        append([{ kind: "err", text: "Usage: open home | writing | about | <slug> | <project>" }]);
        return;
      }
      if (arg === "home" || arg === "/") {
        router.push("/");
        onClose();
        return;
      }
      if (arg === "writing" || arg === "posts" || arg === "blog") {
        router.push("/posts/");
        onClose();
        return;
      }
      if (arg === "about") {
        router.push("/about/");
        onClose();
        return;
      }
      const post = posts.find(
        (p) => p.slug.toLowerCase().includes(arg) || p.title.toLowerCase().includes(arg),
      );
      if (post) {
        router.push(`/posts/${post.slug}/`);
        onClose();
        return;
      }
      const project = projects.find(
        (p) => p.id.toLowerCase().includes(arg) || p.name.toLowerCase().includes(arg),
      );
      if (project) {
        if (project.href.startsWith("http")) {
          window.open(project.href, "_blank", "noreferrer");
          append([{ kind: "out", text: `Opening ${project.href}` }]);
        } else {
          router.push(project.href);
          onClose();
        }
        return;
      }
      append([{ kind: "err", text: `Target '${arg}' not found.` }]);
      return;
    }
    if (cmd === "bench") {
      append([
        { kind: "accent", text: "MLX SMALL-NETWORK BENCHMARK (LFX 2024)" },
        { kind: "out", text: "  Python API : ████████████████████ 0.3720 ms" },
        { kind: "out", text: "  C++ API    : ████                 0.0815 ms" },
        { kind: "accent", text: "  Reported speed-up: 4.56× (single test network, not LLM tok/s)" },
      ]);
      return;
    }
    if (cmd === "stack") {
      append([
        { kind: "accent", text: "SYSTEM TOOLCHAIN" },
        { kind: "out", text: "  Systems  : C, C++, Go, Rust (bindings), WasmEdge / WASI-NN" },
        { kind: "out", text: "  ML / GPU : PyTorch, Apple MLX, Metal, CUDA, Triton, Diffusers" },
        { kind: "out", text: "  Web      : Next.js, TypeScript, React, Vue.js" },
      ]);
      return;
    }
    if (cmd === "contact") {
      append([
        { kind: "accent", text: "COMM CHANNELS" },
        { kind: "out", text: `  GitHub   : ${SITE.social.github}` },
        { kind: "out", text: `  LinkedIn : ${SITE.social.linkedin}` },
        { kind: "out", text: `  X        : ${SITE.social.x}` },
        { kind: "out", text: `  Email    : ${SITE.email}` },
      ]);
      return;
    }
    if (cmd === "theme") {
      onToggleTheme();
      append([{ kind: "out", text: "Display theme toggled." }]);
      return;
    }
    if (cmd === "overdrive") {
      window.dispatchEvent(new Event("ag-reactor-surge"));
      append([
        { kind: "accent", text: "⚡ CAPACITOR SURGE TRIGGERED — 121% OUTPUT" },
        { kind: "dim", text: "Returning core to nominal regulation." },
      ]);
      return;
    }
    if (cmd === "accent") {
      const valid = ["ice", "cobalt", "sapphire", "cerulean", "glacier"];
      if (!valid.includes(arg)) {
        append([{ kind: "err", text: `Usage: accent <${valid.join("|")}>` }]);
        return;
      }
      document.documentElement.dataset.accent = arg;
      try {
        window.localStorage.setItem("ag-accent", arg);
      } catch {
        // ignore storage errors
      }
      window.dispatchEvent(new CustomEvent("ag-accent-change", { detail: arg }));
      append([{ kind: "accent", text: `Blue spectrum switched to '${arg}'.` }]);
      return;
    }
    if (cmd === "train") {
      router.push("/#training-lab");
      onClose();
      return;
    }
    if (cmd === "stark") {
      append([
        { kind: "accent", text: "AG-MK8 // STATUS CHECK" },
        { kind: "out", text: "  Arc Core        : ONLINE (static export, zero server lag)" },
        { kind: "out", text: "  Writing Engine  : Markdown + TOC + Scrollspy + RSS 2.0" },
        { kind: "out", text: "  Command Matrix  : ⌘K active" },
        { kind: "out", text: "  Motto           : Sometimes you gotta run before you can walk." },
      ]);
      return;
    }

    append([{ kind: "err", text: `Unknown command: '${cmd}'. Type 'help' to see available commands.` }]);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (event.key === "Tab") {
      event.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_NAMES.find((name) => name.startsWith(val));
      if (match) setInput(match);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  }

  return (
    <section className="terminal-drawer" role="dialog" aria-label="Interactive workshop terminal">
      <div className="terminal-bar">
        <div className="terminal-title">
          <span className="reactor-dot" aria-hidden="true" />
          <span>aryan@lab:~ — J.A.R.V.I.S. SHELL</span>
        </div>
        <div className="terminal-actions">
          <button type="button" onClick={() => runCommand("help")}>help</button>
          <button type="button" onClick={() => runCommand("ls projects")}>projects</button>
          <button type="button" onClick={() => runCommand("bench mlx")}>bench</button>
          <button type="button" onClick={onClose} aria-label="Close terminal">✕</button>
        </div>
      </div>

      <div className="terminal-body" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
        {lines.map((line) => (
          <div key={line.id} className={`term-line term-${line.kind}`}>
            {line.text}
          </div>
        ))}
        <div className="term-prompt-row">
          <span className="term-prompt">aryan@lab:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
          />
        </div>
      </div>
    </section>
  );
}
