/**
 * Portfolio component
 *
 * Cards linking to selected open source and training projects.
 */
import React from "react";

import { profile, projects } from "../data";

const Portfolio = () => {
  return (
    <section id="work" className="section alt">
      <div className="section-inner">
        <p className="section-label">Work</p>
        <h2 className="section-title">Selected projects</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <a
              key={project.name}
              className="card project-card"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3>{project.name}</h3>
              <p className="body-text">{project.description}</p>
              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span className="project-link">View on GitHub →</span>
            </a>
          ))}
        </div>
        <p className="center-text">
          <a
            className="button ghost"
            href={`https://github.com/${profile.gitHub}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse all repositories
          </a>
        </p>
      </div>
    </section>
  );
};

export default Portfolio;
