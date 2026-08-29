/**
 * Contact component
 *
 * Closing call to action and social links.
 */
import React from "react";

import envelopeIcon from "../images/socials/envelope.svg";
import gitHubIcon from "../images/socials/github.svg";
import linkedInIcon from "../images/socials/linkedin.svg";
import { profile } from "../data";

const Contact = () => {
  const socials = [
    { icon: envelopeIcon, label: "Email", href: `mailto:${profile.email}` },
    { icon: gitHubIcon, label: "GitHub", href: `https://github.com/${profile.gitHub}` },
    {
      icon: linkedInIcon,
      label: "LinkedIn",
      href: `https://www.linkedin.com/in/${profile.linkedIn}`,
    },
  ];

  return (
    <footer id="contact" className="section contact">
      <div className="section-inner">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Let us build something dependable</h2>
        <p className="body-text center-text">
          Automation strategy, framework reviews, SDET training or just a conversation about testing
          — my inbox is open.
        </p>
        <p className="center-text">
          <a className="button primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
        <ul className="socials">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <img src={social.icon} alt="" className="socialIcon" />
              </a>
            </li>
          ))}
        </ul>
        <p className="small center-text muted">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
      </div>
    </footer>
  );
};

export default Contact;
