import Link from "next/link";
import { papers } from "../data/papers";
import type { Post } from "../lib/posts";
import { ProjectsLab } from "./ProjectsLab";
import { TrainingLab } from "./TrainingLab";

export function ProjectsSection() {
  return <ProjectsLab />;
}

export function TrainingSection() {
  return <TrainingLab />;
}

export function PapersSection() {
  return (
    <section className="section papers" id="research">
      <div className="section-title">
        <span>03</span>
        <h2>Research</h2>
        <i />
      </div>
      {papers.map((paper) => (
        <article className="paper-row" key={paper.title}>
          <div className="paper-year">{paper.year}</div>
          <div>
            <h3>{paper.title}</h3>
            <p className="paper-authors">{paper.authors}</p>
            <p>{paper.summary}</p>
            <div className="paper-links">
              {paper.links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function WritingSection({ posts }: { posts: Post[] }) {
  return (
    <section className="section writing" id="writing">
      <div className="section-title">
        <span>04</span>
        <h2>Field Notes</h2>
        <i />
      </div>
      <div className="writing-list">
        {posts.map((post) => (
          <Link className="writing-row" key={post.slug} href={`/posts/${post.slug}/`}>
            <time>{new Date(post.date).getFullYear()}</time>
            <span>{post.title}</span>
            <small>{post.readingTime} min</small>
            <b>↗</b>
          </Link>
        ))}
      </div>
      <div className="writing-footer-links">
        <Link className="all-writing" href="/posts/">
          All posts <span>→</span>
        </Link>
        <a className="rss-link" href="/rss.xml">
          RSS feed <span>↗</span>
        </a>
      </div>
    </section>
  );
}

export function AboutNote() {
  return (
    <section className="about-note">
      <span className="kicker">A LITTLE MORE</span>
      <div>
        <p>
          I’ve worked with the PyTorch-Ignite community at Quansight Labs, built an MLX plugin for
          WasmEdge during LFX, and contributed across open source ML repos. Outside work, I dig
          into C++, CUDA, Triton, language design, and what makes inference fast on hardware we
          already own.
        </p>
        <Link className="about-note-link" href="/about/">
          About me ↗
        </Link>
      </div>
    </section>
  );
}
