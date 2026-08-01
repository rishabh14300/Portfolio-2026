import React, { useEffect, useState } from "react";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import Marquee from "./Marquee";
import {
  marqueeItems,
  profile,
  resumeData,
  specSheet,
  statsData,
} from "../data/portfolioData";
import "../css/Hero.css";

/** Vertical flip through profile.rotatingRoles */
const RoleRotator = ({ roles, interval = 2600 }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (roles.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % roles.length),
      interval
    );
    return () => window.clearInterval(id);
  }, [roles.length, interval]);

  return (
    <span className="rotator" aria-live="polite">
      {roles.map((role, i) => (
        <span
          key={role}
          className={`rotator__item${i === index ? " is-current" : ""}`}
          aria-hidden={i !== index}
        >
          {role}
        </span>
      ))}
    </span>
  );
};

const Hero = () => (
  <section id="index" className="hero">
    <div className="shell hero__inner">
      {/* ---- Left: the statement ---- */}
      <div className="hero__main">
        <p className="hero__eyebrow" data-reveal="fade">
          {profile.available && <span className="pulse-dot" />}
          <span className="label">{profile.availability}</span>
          <span className="hero__eyebrow-sep">/</span>
          <span className="label">{profile.locationShort}</span>
        </p>

        <h1 className="hero__title">
          <span className="hero__line" data-reveal="clip">
            {profile.firstName}
          </span>
          <span
            className="hero__line hero__line--outline"
            data-reveal="clip"
            style={{ "--reveal-delay": "140ms" }}
          >
            {profile.lastName}
          </span>
        </h1>

        <div
          className="hero__role"
          data-reveal
          style={{ "--reveal-delay": "260ms" }}
        >
          <span className="hero__role-bar" />
          <RoleRotator roles={profile.rotatingRoles} />
        </div>

        <p className="hero__lede" data-reveal style={{ "--reveal-delay": "340ms" }}>
          I build <em className="accent-em">AI-powered products</em> end to end —
          React and Next.js on the front, Node and PostgreSQL underneath. Two
          are live and running in production.
        </p>

        <div
          className="hero__cta"
          data-reveal
          style={{ "--reveal-delay": "420ms" }}
        >
          <a className="btn" href="#work">
            <span>See the work</span>
            <FiArrowUpRight className="btn__arrow" />
          </a>
          <a
            className="btn btn--ghost"
            href={resumeData.url}
            target="_blank"
            rel="noopener noreferrer"
            download={resumeData.fileName}
          >
            <span>Download résumé</span>
            <FiArrowDownRight className="btn__arrow" />
          </a>
        </div>
      </div>

      {/* ---- Right: the spec sheet ---- */}
      <aside className="hero__aside" data-reveal style={{ "--reveal-delay": "200ms" }}>
        <figure className="portrait">
          <img
            src={profile.avatar}
            alt={`${profile.fullName}, ${profile.role}`}
            width={profile.avatarWidth}
            height={profile.avatarHeight}
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="label">
            Fig. 01 — {profile.firstName}, {profile.timezone}
          </figcaption>
        </figure>

        <dl className="spec">
          {specSheet.map((row) => (
            <div className="spec__row" key={row.key}>
              <dt className="label">{row.key}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>

    {/* ---- Stats ledger ---- */}
    <div className="shell">
      <ul className="stats" data-reveal="fade">
        {statsData.map((stat) => (
          <li className="stats__item" key={stat.label}>
            <span className="stats__value">
              {stat.value}
              <span className="stats__suffix">{stat.suffix}</span>
            </span>
            <span className="stats__label label">{stat.label}</span>
          </li>
        ))}
      </ul>
    </div>

    {/* ---- Ticker ---- */}
    <div className="hero__ticker">
      <Marquee items={marqueeItems} duration={46} />
    </div>
  </section>
);

export default Hero;
