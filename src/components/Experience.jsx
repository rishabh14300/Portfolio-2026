import React from "react";
import SectionHead from "./SectionHead";
import { experienceData, sectionMeta } from "../data/portfolioData";
import "../css/Experience.css";

const Experience = () => (
  <section id="experience" className="section section--band exp">
    <div className="shell">
      <SectionHead {...sectionMeta.experience} />

      <ol className="exp__list">
        {experienceData.map((job, i) => (
          <li
            className={`exp__row${job.current ? " is-current" : ""}`}
            key={job.id}
            data-reveal
            style={{ "--reveal-delay": `${i * 90}ms` }}
          >
            <div className="exp__when">
              <span className="exp__dates label">
                {job.from} — {job.to}
              </span>
              {job.current && (
                <span className="exp__now label">
                  <span className="pulse-dot" />
                  Current
                </span>
              )}
            </div>

            <div className="exp__what">
              <h3 className="exp__title">{job.title}</h3>
              <p className="exp__company">
                <span className="exp__company-name">{job.company}</span>
                <span className="exp__sep">—</span>
                <span className="exp__location">{job.location}</span>
              </p>

              <p className="exp__summary">{job.summary}</p>

              <ul className="exp__points">
                {job.points.map((point, p) => (
                  <li key={p}>{point}</li>
                ))}
              </ul>

              <div className="exp__tags">
                {job.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
