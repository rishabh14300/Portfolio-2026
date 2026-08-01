import React from "react";
import { FiArrowUpRight, FiGithub, FiLock } from "react-icons/fi";
import SectionHead from "./SectionHead";
import { projectData, sectionMeta } from "../data/portfolioData";
import "../css/Projects.css";

const hostOf = (url) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
};

const Projects = () => (
  <section id="work" className="section work">
    <div className="shell">
      <SectionHead {...sectionMeta.work} />

      <div className="work__list">
        {projectData.map((project, i) => {
          const primaryUrl = project.links.live || project.links.github;
          const label = primaryUrl ? hostOf(primaryUrl) : "Private client work";

          return (
            <article
              className={`project${i % 2 ? " project--flip" : ""}`}
              key={project.id}
              style={{ "--proj": project.accent }}
              data-reveal
            >
              {/* --- Visual plate --- */}
              <div className="project__visual">
                <div className="project__chrome">
                  <span />
                  <span />
                  <span />
                  <em className="label">{label}</em>
                </div>

                <div className="project__plate">
                  <span className="project__plate-no">{project.no}</span>
                  <h3 className="project__plate-title">{project.title}</h3>
                  <div className="project__plate-stack">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* --- Copy --- */}
              <div className="project__body">
                <div className="project__meta label">
                  <span className="project__kind">{project.kind}</span>
                  <span className="project__dot">·</span>
                  <span>{project.year}</span>
                  <span
                    className={`project__status project__status--${project.status.toLowerCase()}`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="project__title">{project.title}</h3>
                <p className="project__summary">{project.summary}</p>

                <ul className="project__highlights">
                  {project.highlights.map((highlight, h) => (
                    <li key={h}>
                      <span className="project__bullet label">
                        {String(h + 1).padStart(2, "0")}
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="project__stack">
                  {project.stack.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project__role label">
                  <span>Role</span>
                  <span>{project.role}</span>
                </div>

                <div className="project__links">
                  {project.links.live && (
                    <a
                      className="btn btn--sm"
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Visit live site</span>
                      <FiArrowUpRight className="btn__arrow" />
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      className="btn btn--sm btn--ghost"
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiGithub />
                      <span>Source</span>
                    </a>
                  )}
                  {!project.links.live && !project.links.github && (
                    <span className="project__private label">
                      <FiLock aria-hidden="true" />
                      Client codebases — available on request
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
