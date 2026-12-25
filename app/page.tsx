import Link from "next/link";
import { AboutNote, PapersSection, ProjectsSection, WritingSection } from "../components/HomeSections";
import { getPosts } from "../lib/posts";
import { SITE } from "../lib/site";

export default function Home() {
  const recentPosts = getPosts().slice(0, 4);

  return (
    <main className="wrap">
      <section className="intro">
        <div className="intro-copy">
          <p className="kicker">ELECTRICAL ENGINEERING · MACHINE LEARNING</p>
          <h1>
            Hi, I’m Aryan. I’m curious about how machine learning and low-level systems work.
          </h1>
          <p className="intro-text">
            I am an Electrical Engineering major from IIT Roorkee currently working in Software at
            Meesho. I like understanding what happens beneath the surface of machine learning —
            especially inference, hardware, and the tools people use to build with them.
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
        <div className="identity-art" aria-hidden="true">
          <div className="identity-glow" />
          <img className="identity-mark" src="/chip-mark.svg" alt="" width={280} height={280} />
          <span className="identity-caption">ARYAN GUPTA · IIT ROORKEE</span>
        </div>
      </section>
      <ProjectsSection />
      <PapersSection />
      <WritingSection posts={recentPosts} />
      <AboutNote />
    </main>
  );
}
