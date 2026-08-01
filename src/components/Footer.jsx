import React from "react";
import { FiArrowUp, FiCode, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import {
  footerData,
  navLinks,
  profile,
  socials,
} from "../data/portfolioData";
import "../css/Footer.css";

const ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
  code: FiCode,
};

const Footer = () => {
  const toTop = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__cta">
            <span className="label footer__eyebrow">Currently</span>
            <p className="footer__status">
              {profile.availability} — {profile.locationShort}
            </p>
          </div>

          <button type="button" className="footer__top-btn" onClick={toTop}>
            <FiArrowUp />
            <span className="label">Back to top</span>
          </button>
        </div>

        <div className="footer__cols">
          <nav className="footer__nav" aria-label="Footer">
            <span className="label footer__eyebrow">Index</span>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="link-sweep">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__social">
            <span className="label footer__eyebrow">Elsewhere</span>
            <ul>
              {socials.map((social) => {
                const Icon = ICONS[social.icon];
                return (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-sweep"
                    >
                      {Icon && <Icon aria-hidden="true" />}
                      <span>{social.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <dl className="footer__colophon">
            <span className="label footer__eyebrow">Colophon</span>
            {footerData.colophon.map((row) => (
              <div key={row.key}>
                <dt className="label">{row.key}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Oversized wordmark */}
        <div className="footer__wordmark" aria-hidden="true">
          {footerData.wordmark}
        </div>

        <div className="footer__bottom">
          <span className="label">
            © {footerData.year} {profile.fullName}
          </span>
          <span className="label footer__sign">{footerData.sign}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
