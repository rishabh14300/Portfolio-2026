import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import useReveal from "./hooks/useReveal";
import "./App.css";

function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>

      {/* Soft brand glow behind the top of the page */}
      <div className="page-glow" aria-hidden="true" />
      <ScrollProgress />

      <div className="page-content">
        <Header />
        <main>
          <Hero />
          <About />
          <Services />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
