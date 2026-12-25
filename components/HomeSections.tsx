import Link from "next/link";
import { projects } from "../data/projects";
import { papers } from "../data/papers";
import type { Post } from "../lib/posts";
import { ProjectMark } from "./ProjectMark";

export function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="section-title">
        <span>01</span>
        <h2>A few things I’ve worked on</h2>
        <i />
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <Link className="project-row" href={project.href} key={project.name}>
            <div className="project-mark">
              <ProjectMark kind={project.kind} />
            </div>
            <div className="project-copy">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
            <span className="project-type">{project.label}</span>
            <span className="project-arrow">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function PapersSection() {
  return (
    <section className="section papers" id="research">
      <div className="section-title">
        <span>02</span>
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
        <span>03</span>
        <h2>Writing</h2>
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
          I’ve worked with the PyTorch-Ignite community at Quansight Labs and contributed to open
          source ML projects. Outside work, I’m digging into C++, CUDA, Triton, and what makes
          inference fast on the hardware we already have.
        </p>
        <Link className="about-note-link" href="/about/">
          About me ↗
        </Link>
      </div>
    </section>
  );
}
