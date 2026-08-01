import React from "react";
import { FiAward } from "react-icons/fi";
import SectionHead from "./SectionHead";
import {
  aboutData,
  educationData,
  profile,
  sectionMeta,
} from "../data/portfolioData";
import "../css/About.css";

const About = () => (
  <section id="about" className="section about">
    <div className="shell">
      <SectionHead {...sectionMeta.about} />

      {/* Opening statement */}
      <p className="about__lede" data-reveal>
        {profile.summary}
      </p>

      <div className="about__grid">
        {/* Narrative */}
        <div className="about__body" data-reveal>
          {aboutData.paragraphs.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "has-dropcap" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Education card */}
        <aside className="edu" data-reveal style={{ "--reveal-delay": "120ms" }}>
          <span className="edu__tag label">Education</span>
          <h3 className="edu__degree">{educationData.degree}</h3>
          <p className="edu__institute">
            {educationData.institute}
            <span className="edu__sep">·</span>
            {educationData.location}
          </p>

          <dl className="edu__meta">
            <div>
              <dt className="label">Years</dt>
              <dd>
                {educationData.from} — {educationData.to}
              </dd>
            </div>
            <div>
              <dt className="label">Result</dt>
              <dd>{educationData.score}</dd>
            </div>
          </dl>

          <ul className="edu__awards">
            {educationData.awards.map((award) => (
              <li key={award}>
                <FiAward aria-hidden="true" />
                <span>{award}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Principles */}
      <ul className="principles">
        {aboutData.principles.map((principle, i) => (
          <li
            className="principle"
            key={principle.no}
            data-reveal
            style={{ "--reveal-delay": `${i * 80}ms` }}
          >
            <span className="principle__no label">{principle.no}</span>
            <h3 className="principle__title">{principle.title}</h3>
            <p className="principle__body">{principle.body}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
