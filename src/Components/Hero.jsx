/**
 * Hero component
 *
 * The first screen: name, headline and the primary calls to action.
 */
import React from "react";

import { profile, stats } from "../data";

const Hero = () => {
  return (
    <section id="top" className="hero">
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />
      <div className="hero-inner">
        <p className="eyebrow">
          <span className="status-dot" />
          Available for consulting &amp; automation coaching
        </p>
        <h1 className="hero-title">
          {profile.name.split(" ").slice(0, 2).join(" ")}
          <span className="hero-title-accent"> {profile.name.split(" ").slice(2).join(" ")}</span>
        </h1>
        <h2 className="hero-subtitle">{profile.title}</h2>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">
            View my work
          </a>
          <a className="button ghost" href={`mailto:${profile.email}`}>
            Get in touch
          </a>
        </div>
        <ul className="hero-stats">
          {stats.map((stat) => (
            <li key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <a className="scroll-hint" href="#about" aria-label="Scroll to about section">
        <span />
      </a>
    </section>
  );
};

export default Hero;
