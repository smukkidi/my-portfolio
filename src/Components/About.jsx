/**
 * About component
 *
 * Short narrative introduction plus quick facts.
 */
import React from "react";

import { about, profile } from "../data";

const About = () => {
  return (
    <section id="about" className="section">
      <div className="section-inner about-grid">
        <div>
          <p className="section-label">About</p>
          <h2 className="section-title">Quality is a habit, not a phase</h2>
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="body-text">
              {paragraph}
            </p>
          ))}
        </div>
        <aside className="card facts">
          <h3>Quick facts</h3>
          <dl>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Current role</dt>
              <dd>Test Specialist at Coforge</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Test automation, CI/CD, mentoring</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
};

export default About;
