export type ProjectCategory = "INFERENCE" | "LANGUAGES" | "TOOLING";

export type ProjectKind = "mlx" | "go" | "lang" | "catalyst" | "c" | "ignite" | "wasm";

export type Project = {
  id: string;
  kind: ProjectKind;
  name: string;
  year: string;
  category: ProjectCategory;
  status: string;
  description: string;
  stack: string[];
  label: string;
  href: string;
  repoHref?: string;
  writeupHref?: string;
};

export const projects: Project[] = [
  {
    id: "mlx-go",
    kind: "go",
    name: "mlx_go",
    year: "2026",
    category: "INFERENCE",
    status: "v0.1.0",
    description:
      "Go 1.25+ bindings for Apple MLX — bringing high-performance ML computation on Apple Silicon into the Go ecosystem.",
    stack: ["Go", "Apple MLX", "Cgo"],
    label: "ML BINDINGS",
    href: "https://github.com/guptaaryan16/mlx_go",
    repoHref: "https://github.com/guptaaryan16/mlx_go",
  },
  {
    id: "mantra",
    kind: "lang",
    name: "mantra",
    year: "2026",
    category: "LANGUAGES",
    status: "ACTIVE",
    description:
      "A dynamically typed interpreted language inspired by Crafting Interpreters, mixing C-style execution ideas with Python syntax.",
    stack: ["Python", "Interpreter", "GC"],
    label: "LANGUAGE DESIGN",
    href: "https://github.com/guptaaryan16/mantra",
    repoHref: "https://github.com/guptaaryan16/mantra",
  },
  {
    id: "mlx-catalyst",
    kind: "catalyst",
    name: "mlx-catalyst",
    year: "2025",
    category: "INFERENCE",
    status: "R&D",
    description:
      "Lightweight training utilities for MLX on M-series Macs — data loaders, trainers, Optax-style losses, and metrics.",
    stack: ["Python", "MLX", "Metal"],
    label: "ON-DEVICE ML",
    href: "https://github.com/guptaaryan16/mlx-catalyst",
    repoHref: "https://github.com/guptaaryan16/mlx-catalyst",
  },
  {
    id: "micrograd-c",
    kind: "c",
    name: "micrograd-c",
    year: "2025",
    category: "TOOLING",
    status: "SHIPPED",
    description:
      "Reverse-mode autograd engine written from scratch in pure C to explore memory management and low-level compute constraints.",
    stack: ["C", "Autodiff", "GCC"],
    label: "SYSTEMS ML",
    href: "https://github.com/guptaaryan16/micrograd-c",
    repoHref: "https://github.com/guptaaryan16/micrograd-c",
  },
  {
    id: "mlx-wasmedge",
    kind: "mlx",
    name: "MLX × WasmEdge",
    year: "2024",
    category: "INFERENCE",
    status: "LFX",
    description:
      "A native C++ WASI-NN plugin bridge for running MLX models through the WasmEdge inference runtime on Apple Silicon.",
    stack: ["C++", "WASI-NN", "Metal"],
    label: "EDGE INFERENCE",
    href: "/posts/my_LFX_Journey/",
    repoHref: "https://github.com/guptaaryan16/mlx_llm.cpp",
    writeupHref: "/posts/my_LFX_Journey/",
  },
  {
    id: "ignite-codegen",
    kind: "ignite",
    name: "PyTorch-Ignite Code Generator",
    year: "2023",
    category: "TOOLING",
    status: "QUANSIGHT",
    description:
      "Reproducible training templates, OmegaConf/Hydra/Fire configs, and Nebari cloud integration built with Quansight Labs.",
    stack: ["Vue.js", "Python", "Nebari"],
    label: "ML TOOLING",
    href: "/posts/quansight_intern/",
    repoHref: "https://github.com/pytorch-ignite/code-generator",
    writeupHref: "/posts/quansight_intern/",
  },
];
