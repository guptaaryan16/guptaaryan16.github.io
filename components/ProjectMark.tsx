import type { ProjectKind } from "../data/projects";

export function ProjectMark({ kind }: { kind: ProjectKind }) {
  if (kind === "mlx") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M7 34 16 13l8 15 8-15 9 21M14 30h22" />
        <circle cx="24" cy="24" r="20" />
      </svg>
    );
  }
  if (kind === "go") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M10 18h14M8 24h18M12 30h12" />
        <circle cx="32" cy="24" r="9" />
        <circle cx="32" cy="24" r="3" />
      </svg>
    );
  }
  if (kind === "lang") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M16 14 7 24l9 10M32 14l9 10-9 10M27 11l-6 26" />
      </svg>
    );
  }
  if (kind === "catalyst") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 8 38 16v16L24 40 10 32V16L24 8Z" />
        <circle cx="24" cy="24" r="5" />
        <path d="M24 8v11M38 32l-10-6M10 32l10-6" />
      </svg>
    );
  }
  if (kind === "c") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M34 16a13 13 0 1 0 0 16" />
        <path d="M24 24h16M33 17v14" />
      </svg>
    );
  }
  if (kind === "wasm") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M11 12h26v24H11zM17 19h14M17 24h14M17 29h8M7 17h4m26 0h4M7 31h4m26 0h4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 5 42 15v18L24 43 6 33V15L24 5Z" />
      <path d="m27 11-10 15h8l-4 11 11-16h-8l3-10Z" />
    </svg>
  );
}
