import React from "react";
import { footerData } from "../data/footerData";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import '../css/Footer.css'

const iconMap = {
  FaGithub: FaGithub,
  FaLinkedin: FaLinkedin,
  FaEnvelope: FaEnvelope,
};

const Footer = () => {
  return (
    <footer className="footer-section !mt-0">
      <div className="container" data-aos="fade-up" data-aos-offset="0">
        <div className="footer-container">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo">Rishabh</div>
            <p className="footer-tagline">Building amazing web experiences</p>
          </div>

          {/* Credit Section */}
          <div className="footer-credit">
            <p>© {footerData.year} <span className="footer-credit-highlight">{footerData.name}</span></p>
            <p className="text-sm text-gray-500 mt-1">All Rights Reserved</p>
          </div>

          {/* Socials Section */}
          <div className="footer-socials">
            {footerData.socials.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              return (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={item.icon}
                >
                  {IconComponent && <IconComponent />}
                </a>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Bottom Credit */}
        <div className="footer-bottom">
          Designed & Built with ❤️ by Rishabh • Powered by React & Vite
        </div>
      </div>
    </footer>
  );
};

export default Footer;
