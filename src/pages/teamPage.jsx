import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import DarkModeToggle from "../components/DarkModeToggle";
import OurTeam from "../components/our-team/OurTeam";
import ApplySection from "../components/our-team/ApplySection";
import ringLight from "../assets/team/ring-light.webp";
import ringDark from "../assets/team/ring-dark.webp";
import { useDarkMode } from "../components/DarkModeContext";

const stats = [
  { id: "innovators", value: "23", label: "Innovators", delay: 0.15 },
  { id: "nationalities", value: "15", label: "Nationalities", delay: 0.25 },
  { id: "continents", value: "5", label: "Continents", plus: false, delay: 0.35 },
  { id: "time-zones", value: "10", label: "Time Zones", delay: 0.45 },
];

const TeamPage = () => {
  const { isDarkMode } = useDarkMode();
  const reduceMotion = useReducedMotion();

  const rise = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <main className="team-page">
      <DarkModeToggle />

      <header className="team-hero">
        <div className="team-hero__head">
          <h1 className="team-hero__title team-gradient-text">
            <span>A Team</span>
            <span>Without Borders</span>
          </h1>
          <p className="team-hero__lead team-gradient-text">We’re proudly...</p>
        </div>

        <div className="team-hero__stage">
          <img
            className="team-hero__ring"
            src={isDarkMode ? ringDark : ringLight}
            alt=""
            width="1800"
            height="1768"
            fetchPriority="high"
            decoding="async"
          />
          <ul className="team-hero__stats">
            {stats.map(({ id, value, label, plus = true, delay }) => (
              <motion.li key={id} className={`team-stat team-stat--${id}`} {...rise(delay)}>
                <span className="team-stat__value">
                  {value}
                  {plus && <span className="team-stat__plus">+</span>}
                </span>
                <span className="team-stat__label">{label}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.p className="team-hero__summary" {...rise(0.1)}>
          With members from over a dozen countries, our team combines global perspectives to design a platform that
          connects people everywhere—no matter where they call home.
        </motion.p>
      </header>

      <OurTeam />
      <ApplySection />
    </main>
  );
};

export default TeamPage;
