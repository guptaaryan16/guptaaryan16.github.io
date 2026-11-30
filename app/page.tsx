import Link from "next/link";
import { AboutNote, PapersSection, ProjectsSection, WritingSection } from "../components/HomeSections";
import { getPosts } from "../lib/posts";

export default function Home() {
  return <main className="wrap">
    <section className="intro">
      <div className="intro-copy">
        <p className="kicker">ELECTRICAL ENGINEERING · MACHINE LEARNING</p>
        <h1>Hi, I’m Aryan.<br/>I’m curious about how machine learning and low level systems work.</h1>
        <p className="intro-text">I am an Electrical Engineering major from IIT Roorkee currently working in Software at Meesho. I like understanding what happens beneath the surface of machine learning — especially inference, hardware, and the tools people use to build with them.</p>
        <div className="intro-links"><Link href="/posts/">Writing <span>↗</span></Link><a href="https://github.com/guptaaryan16">GitHub <span>↗</span></a><a href="https://www.linkedin.com/in/guptaaryan16/">LinkedIn <span>↗</span></a></div>
      </div>
      <div className="identity-art" aria-hidden="true"><div className="identity-glow"/><img className="identity-mark" src="/chip-mark.svg" alt=""/><span className="identity-caption">ARYAN GUPTA · IIT ROORKEE</span></div>
    </section>
    <ProjectsSection />
    <PapersSection />
    <WritingSection posts={getPosts().slice(0, 4)} />
    <AboutNote />
    <footer className="footer"><span>ARYAN GUPTA · 2026</span><span>BUILT WITH CURIOSITY</span><a href="https://x.com/g_aryan16">X ↗</a></footer>
  </main>;
}
