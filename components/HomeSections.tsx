import Link from "next/link";
import { projects } from "../data/projects";
import { papers } from "../data/papers";
import type { Post } from "../lib/posts";
import { ProjectMark } from "./ProjectMark";

export function ProjectsSection() {
  return <section className="section"><div className="section-title"><span>01</span><h2>A few things I’ve worked on</h2><i/></div><div className="project-list">{projects.map(project=><a className="project-row" href={project.href} key={project.name}><div className="project-mark"><ProjectMark kind={project.kind}/></div><div className="project-copy"><h3>{project.name}</h3><p>{project.description}</p></div><span className="project-type">{project.label}</span><span className="project-arrow">↗</span></a>)}</div></section>;
}

export function PapersSection() {
  return <section className="section papers"><div className="section-title"><span>02</span><h2>Research</h2><i/></div>{papers.map(paper=><article className="paper-row" key={paper.title}><div className="paper-year">{paper.year}</div><div><h3>{paper.title}</h3><p className="paper-authors">{paper.authors}</p><p>{paper.summary}</p><div className="paper-links">{paper.links.map(link=><a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div></div></article>)}</section>;
}

export function WritingSection({ posts }: { posts: Post[] }) {
  return <section className="section writing"><div className="section-title"><span>03</span><h2>Writing</h2><i/></div><div className="writing-list">{posts.map(post=><Link className="writing-row" key={post.slug} href={`/posts/${post.slug}/`}><time>{new Date(post.date).getFullYear()}</time><span>{post.title}</span><b>↗</b></Link>)}</div><Link className="all-writing" href="/posts/">All posts <span>→</span></Link></section>;
}

export function AboutNote() {
  return <section className="about-note"><span className="kicker">A LITTLE MORE</span><p>I’ve worked with the PyTorch-Ignite community at Quansight Labs and contributed to open source ML projects. Outside that, I’m learning more about C++, CUDA, and what makes inference fast on the hardware we already have.</p><Link href="/about/">About me ↗</Link></section>;
}
