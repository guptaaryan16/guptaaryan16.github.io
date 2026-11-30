export type Project = {
  kind: "mlx" | "wasm" | "ignite";
  name: string;
  description: string;
  label: string;
  href: string;
};

export const projects: Project[] = [
  {
    kind: "mlx",
    name: "MLX × WasmEdge",
    description: "A native bridge for running MLX models through the WasmEdge inference runtime.",
    label: "EDGE INFERENCE",
    href: "/posts/my_LFX_Journey/",
  },
  {
    kind: "ignite",
    name: "PyTorch-Ignite Code Generator",
    description: "Reproducible training templates and workflow integrations, built with Quansight Labs.",
    label: "ML TOOLING",
    href: "/posts/quansight_intern/",
  },
  {
    kind: "wasm",
    name: "Open source contributions",
    description: "Small, useful improvements across the scientific Python and machine learning ecosystem.",
    label: "COMMUNITY",
    href: "/posts/My_Open_Source_Journey/",
  },
];
