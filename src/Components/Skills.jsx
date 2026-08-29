/**
 * Skills component
 *
 * Grouped list of tools and practices used day to day.
 */
import React from "react";

import { skillGroups } from "../data";

const Skills = () => {
  return (
    <section id="skills" className="section alt">
      <div className="section-inner">
        <p className="section-label">Skills</p>
        <h2 className="section-title">What I work with</h2>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="card skill-card">
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
