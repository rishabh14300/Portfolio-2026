import React from "react";
import SectionHead from "./SectionHead";
import { sectionMeta, skillGroups } from "../data/portfolioData";
import "../css/Skills.css";

const Skills = () => (
  <section id="stack" className="section stack">
    <div className="shell">
      <SectionHead {...sectionMeta.stack} />

      <div className="stack__list">
        {skillGroups.map((group, i) => (
          <div
            className="stack__row"
            key={group.id}
            data-reveal
            style={{ "--reveal-delay": `${i * 70}ms` }}
          >
            <div className="stack__label">
              <span className="stack__no label">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="stack__name">{group.label}</h3>
              <span className="stack__count label">
                {String(group.items.length).padStart(2, "0")} items
              </span>
            </div>

            <ul className="stack__items">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="stack__item">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
