import React from 'react'
import Header from './Header'
import '../css/Hero.css'

const Hero = () => {
  return (
    <>
      <Header />
      <section id="home" className="hero-section">
        {/* Floating Code Background */}
        <div className="floating-code">
{`if (developer.isPassionate) {
   console.log("Hello World 👋");
   developer.build("Amazing Web Experiences 💻");
}`}
        </div>

        {/* Hero Content */}
        <div className="hero-content">
          <div className="hero-text" data-aos="fade-up" data-aos-duration="900">
            <h1 className="hero-title">
              Hi, I'm <span className="hero-title-accent">Rishabh</span> 👋
            </h1>

            <h2 className="hero-subtitle" data-aos="fade-up" data-aos-delay="100">
              A Frontend Developer crafting modern web interfaces with{" "}
              <span className="hero-subtitle-accent">React</span> &{" "}
              <span className="hero-subtitle-accent">Tailwind CSS</span>.
            </h2>

            <p className="hero-description" data-aos="fade-up" data-aos-delay="200">
              I love transforming creative ideas into interactive, responsive experiences that users enjoy.
            </p>

            <div className="hero-buttons" data-aos="fade-up" data-aos-delay="300">
              <a
                href="#projects"
                className="hero-button hero-button-primary"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="hero-button hero-button-secondary"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero
