import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import CountryFlag from "./CountryFlag";
import { departments } from "./teamData";
import "./OurTeam.css";
import rosterBlob from "../../assets/team/roster-blob.svg";
import defaultPerson from "../../assets/team/default-person.svg";

const photos = import.meta.glob("../../assets/team/people/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const photoUrl = (key) => photos[`../../assets/team/people/${key?.trim()}.webp`] || defaultPerson;
const locale = typeof navigator === "undefined" ? "en" : navigator.language;
const countryNames = new Intl.DisplayNames([locale, "en"], { type: "region" });

const ArrowIcon = () => (
  <svg viewBox="12.3636 2.1818 64 64" aria-hidden="true" focusable="false">
    <path
      d="M34.9091 46.6277L47.046 34.2985L34.9091 21.9692L38.6455 18.1818L54.5454 34.2985L38.6455 50.4151L34.9091 46.6277Z"
      fill="currentColor"
    />
  </svg>
);

const MemberCard = ({ member }) => {
  const imageUrl = photoUrl(member.photo);
  const isDefaultPhoto = imageUrl === defaultPerson;

  return (
    <li className="team-card">
      <div className="team-card__photo">
        <img
          src={imageUrl}
          alt={isDefaultPhoto
            ? `No portrait available for ${member.name}`
            : `Portrait of ${member.name}`}
          width="448"
          height="448"
          loading="lazy"
          decoding="async"
        />
        <p className="team-card__country">
          <CountryFlag countryCode={member.countryCode} className="team-card__flag" />
          <span>{countryNames.of(member.countryCode) ?? member.countryCode}</span>
        </p>
      </div>
      <div>
        <h4 className="team-card__name">{member.name}</h4>
        <p className="team-card__role">{member.title}</p>
      </div>
    </li>
  );
};

const Department = ({ department }) => {
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [edges, setEdges] = useState({ overflow: false, atStart: true, atEnd: true });

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({
      overflow: max > 1,
      atStart: el.scrollLeft <= 1,
      atEnd: el.scrollLeft >= max - 1,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [measure]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    const card = el?.querySelector(".team-card");
    if (!el || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el.firstElementChild).columnGap || 0);
    el.scrollBy({ left: direction * step, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const headingId = `team-${department.name.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <section className="team-dept" aria-labelledby={headingId}>
      <h3 id={headingId} className="team-dept__title team-gradient-text">
        {department.heading}
      </h3>

      <button
        type="button"
        className="team-arrow team-arrow--prev"
        onClick={() => scrollByCard(-1)}
        disabled={edges.atStart}
        hidden={!edges.overflow}
        aria-label={`Previous members of ${department.heading}`}
      >
        <span className="team-arrow__disc">
          <ArrowIcon />
        </span>
      </button>

      <div
        ref={trackRef}
        className="team-dept__track"
        onScroll={measure}
        role="group"
        aria-label={`${department.heading} members`}
        tabIndex={edges.overflow ? 0 : undefined}
      >
        <ul className="team-dept__list">
          {department.members.map((member) => (
            <MemberCard key={`${member.name}-${member.title}`} member={member} />
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="team-arrow team-arrow--next"
        onClick={() => scrollByCard(1)}
        disabled={edges.atEnd}
        hidden={!edges.overflow}
        aria-label={`Next members of ${department.heading}`}
      >
        <span className="team-arrow__disc">
          <ArrowIcon />
        </span>
      </button>
    </section>
  );
};

const OurTeam = () => (
  <section className="team-roster" aria-labelledby="team-roster-title">
    <img className="team-roster__blob" src={rosterBlob} alt="" aria-hidden="true" width="1285" height="1040" />
    <h2 id="team-roster-title" className="team-roster__title team-gradient-text">
      Our Team
    </h2>
    <div className="team-roster__groups">
      {departments.map((department) => (
        <Department key={department.name} department={department} />
      ))}
    </div>
  </section>
);

export default OurTeam;
