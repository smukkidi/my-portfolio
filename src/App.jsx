/**
 * Application component
 *
 * Assembles the sections of the personal landing page.
 */

import React from "react";

import About from "./Components/About";
import Contact from "./Components/Contact";
import Experience from "./Components/Experience";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Portfolio from "./Components/Portfolio";
import Skills from "./Components/Skills";

import "./styles.css";

const App = () => {
  return (
    <div id="main">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Portfolio />
      <Contact />
    </div>
  );
};

export default App;
