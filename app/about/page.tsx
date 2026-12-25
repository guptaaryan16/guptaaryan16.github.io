import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "../../lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, work at Meesho and Quansight Labs, and interests in ML inference, C++, CUDA, and open source.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main className="article about-page">
      <p className="kicker">ABOUT</p>
      <h1>From circuits to machine learning.</h1>
      <p className="lede">
        I’m Aryan, an Electrical Engineering major from IIT Roorkee currently working in Software at
        Meesho, who likes understanding how things work and building things of my own.
      </p>

      <div className="about-body">
        <p>
          I chose electrical engineering because I was drawn to circuits and the idea of building
          things from first principles. At university, student clubs and open source projects pulled
          me toward software, tooling, and machine learning.
        </p>
        <p>
          At Quansight Labs, I worked on PyTorch-Ignite’s Code-Generator project, improving
          reproducible templates, OmegaConf/Hydra/Fire configuration tooling, and Nebari
          integration. I also completed an LFX mentorship with WasmEdge integrating Apple’s MLX C++
          framework into the WASI-NN inference plugin.
        </p>
        <p>
          These days I’m spending my time exploring C++, CUDA, Triton, and efficient ML inference —
          from contributing to Diffusers and PyTorch ecosystems to building tools on Apple Silicon
          with MLX. I also took part in the 2023 ML Reproducibility Challenge, reproducing Double
          Sampling Randomized Smoothing alongside the authors.
        </p>
        <p>
          I’m interested in making machine learning faster, more accessible, and easier to reason
          about — and I’m always curious about what to build next.
        </p>
      </div>

      <section className="about-connect" aria-label="Links and contact">
        <h2>Elsewhere</h2>
        <div className="about-links">
          <a href={SITE.social.github} target="_blank" rel="noreferrer">
            GitHub <span>↗</span>
          </a>
          <a href={SITE.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span>↗</span>
          </a>
          <a href={SITE.social.x} target="_blank" rel="noreferrer">
            X <span>↗</span>
          </a>
          <a href={`mailto:${SITE.email}`}>
            Email ({SITE.email}) <span>↗</span>
          </a>
          <a href={SITE.resumeUrl} target="_blank" rel="noreferrer">
            Resume <span>↓</span>
          </a>
          <Link href="/posts/">
            Writing archive <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
