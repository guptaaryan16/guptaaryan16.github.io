"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { projects, type ProjectCategory } from "../data/projects";
import { ProjectMark } from "./ProjectMark";

type Filter = "ALL" | ProjectCategory;

const FILTERS: Filter[] = ["ALL", "INFERENCE", "LANGUAGES", "TOOLING"];

export function ProjectsLab() {
  const [filter, setFilter] = useState<Filter>("ALL");

  useEffect(() => {
    const onFilter = (event: Event) => {
      const next = (event as CustomEvent<Filter>).detail;
      if (FILTERS.includes(next)) {
        setFilter(next);
      }
    };
    window.addEventListener("ag-filter-projects", onFilter);
    return () => window.removeEventListener("ag-filter-projects", onFilter);
  }, []);

  const visible = useMemo(() => {
    if (filter === "ALL") return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <section className="section" id="projects">
      <div className="section-title">
        <span>01</span>
        <h2>R&amp;D Deck — Selected builds</h2>
        <i />
      </div>

      <div className="lab-filter-bar" role="group" aria-label="Filter projects by category">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className="filter-pill"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
        <span className="filter-count">
          {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} MODULES
        </span>
      </div>

      <div className="lab-grid">
        {visible.map((project) => {
          const isInternal = project.href.startsWith("/");
          return (
            <article className="lab-card" key={project.id}>
              <span className="corner-tick tl" aria-hidden="true" />
              <span className="corner-tick br" aria-hidden="true" />

              <div className="lab-card-top">
                <div className="project-mark">
                  <ProjectMark kind={project.kind} />
                </div>
                <div className="lab-meta">
                  <span className="lab-year">{project.year}</span>
                  <span className="lab-status" data-status={project.status.toLowerCase()}>
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="lab-card-body">
                <h3>
                  {isInternal ? (
                    <Link href={project.href}>{project.name}</Link>
                  ) : (
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.name}
                    </a>
                  )}
                </h3>
                <p>{project.description}</p>
              </div>

              <div className="lab-stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="lab-card-links">
                {project.writeupHref && (
                  <Link href={project.writeupHref}>
                    Write-up <span>→</span>
                  </Link>
                )}
                {project.repoHref && (
                  <a href={project.repoHref} target="_blank" rel="noreferrer">
                    Source <span>↗</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
