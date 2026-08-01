import React, { useEffect, useState } from "react";
import { FiArrowDownRight, FiMoon, FiSun } from "react-icons/fi";
import { navLinks, profile, resumeData } from "../data/portfolioData";
import useActiveSection from "../hooks/useActiveSection";
import useTheme from "../hooks/useTheme";
import "../css/Header.css";

// Module scope keeps the reference stable across renders.
const NAV_IDS = navLinks.map((link) => link.id);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="site-header__inner shell">
          <a href="#index" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand__mark">{profile.initials}</span>
            <span className="brand__text">
              <span className="brand__name">{profile.fullName}</span>
              <span className="brand__role label">{profile.role}</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Sections">
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`site-nav__link${
                      active === link.id ? " is-active" : ""
                    }`}
                    aria-current={active === link.id ? "true" : undefined}
                  >
                    <span className="site-nav__num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="site-nav__label">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "paper" ? "dark" : "light"} theme`}
              title={theme === "paper" ? "Ink mode" : "Paper mode"}
            >
              {theme === "paper" ? <FiMoon /> : <FiSun />}
            </button>

            <a
              className="btn btn--sm header-resume"
              href={resumeData.url}
              target="_blank"
              rel="noopener noreferrer"
              download={resumeData.fileName}
            >
              <span>Résumé</span>
              <FiArrowDownRight className="btn__arrow" />
            </a>

            <button
              type="button"
              className={`menu-toggle${menuOpen ? " is-open" : ""}`}
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        className={`nav-sheet${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="nav-sheet__inner shell" aria-label="Mobile">
          <ul>
            {navLinks.map((link, i) => (
              <li key={link.id} style={{ "--i": i }}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  <span className="nav-sheet__num label">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="nav-sheet__label">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-sheet__foot">
            <span className="label">{profile.locationShort}</span>
            <span className="label">{profile.availability}</span>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;
