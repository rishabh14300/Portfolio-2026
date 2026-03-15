import React from "react";
import { aboutData } from "../data/content";
import '../css/About.css'

const About = () => {

  const handleResumeDownload = () => {
    const link = document.createElement('a')
    link.href = aboutData.resumeUrl
    link.download = aboutData.resumeFileName
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        
        {/* Left: Blob Animation */}
        <div className="about-visual" data-aos="fade-right" data-aos-duration="800">
          <div className="blob"></div>
          <img src="/images/profile.jpg" alt="Profile Avatar" className="profile-avatar" />
        </div>

        {/* Right: Text Content */}
        <div className="about-content" data-aos="fade-left" data-aos-duration="800" data-aos-delay="100">
          <h2 className="about-title">
            {aboutData.title}
          </h2>
          <p className="about-description">
            {aboutData.description}
          </p>

          {/* Highlights */}
          <div className="about-highlights">
            <div className="highlight-item" data-aos="fade-up" data-aos-delay="150">
              <div className="highlight-title">💡 Problem Solver</div>
              <div className="highlight-text">Always looking for elegant solutions</div>
            </div>
            <div className="highlight-item" data-aos="fade-up" data-aos-delay="200">
              <div className="highlight-title">🚀 Performance First</div>
              <div className="highlight-text">Building fast and responsive apps</div>
            </div>
            <div className="highlight-item" data-aos="fade-up" data-aos-delay="250">
              <div className="highlight-title">🎨 Design Focused</div>
              <div className="highlight-text">Creating beautiful user experiences</div>
            </div>
            <div className="highlight-item" data-aos="fade-up" data-aos-delay="300">
              <div className="highlight-title">📚 Continuous Learner</div>
              <div className="highlight-text">Always updating my tech stack</div>
            </div>
          </div>

          <div className="about-cta">
            <a href="#projects" className="about-button about-button-primary">View My Work</a>
            <button onClick={handleResumeDownload} className="about-button about-button-secondary">
              ⬇ Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
