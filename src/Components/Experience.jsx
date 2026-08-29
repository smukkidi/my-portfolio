/**
 * Experience component
 *
 * Vertical timeline of roles.
 */
import React from "react";

import { experience } from "../data";

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <p className="section-label">Experience</p>
        <h2 className="section-title">Where I have worked</h2>
        <ol className="timeline">
          {experience.map((item) => (
            <li key={`${item.company}-${item.role}`}>
              <div className="timeline-marker" />
              <div className="card timeline-card">
                <div className="timeline-head">
                  <h3>{item.role}</h3>
                  <span className="period">{item.period}</span>
                </div>
                <p className="company">{item.company}</p>
                <p className="body-text">{item.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
