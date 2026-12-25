import Link from "next/link";
import { ArcReactorCore } from "../components/ArcReactorCore";
import { AboutNote, PapersSection, ProjectsSection, TrainingSection, WritingSection } from "../components/HomeSections";
import { getPosts } from "../lib/posts";
import { SITE } from "../lib/site";

export default function Home() {
  const recentPosts = getPosts().slice(0, 4);

  return (
    <main className="wrap">
      <section className="intro">
        <div className="intro-copy">
          <p className="kicker">
            <span className="reactor-dot" aria-hidden="true" />
            ELECTRICAL ENGINEERING · ML SYSTEMS LAB
          </p>
          <h1>
            Hi, I’m Aryan. I build software{" "}
            <span className="hero-accent">close to the metal</span> where ML
            actually runs.
          </h1>
          <p className="intro-text">
            Electrical Engineering major from IIT Roorkee currently working in Software at Meesho.
            I explore efficient inference, GPU kernels, Apple MLX, and custom languages — taking
            ideas from circuits and math down to fast code.
          </p>
          <div className="intro-links">
            <Link href="/posts/">
              Writing <span>↗</span>
            </Link>
            <a href={SITE.social.github} target="_blank" rel="noreferrer">
              GitHub <span>↗</span>
            </a>
            <a href={SITE.social.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span>↗</span>
            </a>
            <a href={`mailto:${SITE.email}`}>
              Email <span>↗</span>
            </a>
          </div>
        </div>
        <ArcReactorCore />
      </section>

      <div className="telemetry-strip" aria-label="Workshop status">
        <div>
          <span className="t-label">STATUS</span>
          <strong className="t-val t-ok">ONLINE</strong>
        </div>
        <div>
          <span className="t-label">LOCATION</span>
          <strong className="t-val">IITR → MEESHO</strong>
        </div>
        <div>
          <span className="t-label">FOCUS</span>
          <strong className="t-val">INFERENCE · CUDA · MLX</strong>
        </div>
        <div>
          <span className="t-label">SHORTCUTS</span>
          <strong className="t-val">⌘K PALETTE · ` SHELL</strong>
        </div>
      </div>

      <ProjectsSection />
      <TrainingSection />
      <PapersSection />
      <WritingSection posts={recentPosts} />
      <AboutNote />
    </main>
  );
}
