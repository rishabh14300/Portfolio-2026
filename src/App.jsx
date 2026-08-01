import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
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

      {/* Page furniture: column rules + paper grain */}
      <div className="grid-lines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />

      <div className="page-content">
        <Header />
        <main>
          <Hero />
          <About />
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
