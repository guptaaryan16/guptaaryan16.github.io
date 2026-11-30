export function ProjectMark({ kind }: { kind: "mlx" | "wasm" | "ignite" }) {
  if (kind === "mlx") return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 34 16 13l8 15 8-15 9 21M14 30h22"/><circle cx="24" cy="24" r="20"/></svg>;
  if (kind === "wasm") return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 12h26v24H11zM17 19h14M17 24h14M17 29h8M7 17h4m26 0h4M7 31h4m26 0h4"/></svg>;
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 42 15v18L24 43 6 33V15L24 5Z"/><path d="m27 11-10 15h8l-4 11 11-16h-8l3-10Z"/></svg>;
}
