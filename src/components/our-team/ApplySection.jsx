import React from "react";
import applyPhoto from "../../assets/team/apply.webp";
import polygon from "../../assets/team/apply-polygon.svg";
import ellipseA from "../../assets/team/apply-ellipse-a.svg";
import ellipseB from "../../assets/team/apply-ellipse-b.svg";

const ApplySection = () => (
  <section className="team-apply" aria-labelledby="team-apply-title">
    <div className="team-apply__stage">
      <div className="team-apply__art" aria-hidden="true">
        <div className="team-apply__shape team-apply__shape--polygon">
          <img src={polygon} alt="" />
        </div>
        <div className="team-apply__shape team-apply__shape--ellipse-a">
          <img src={ellipseA} alt="" />
        </div>
        <div className="team-apply__shape team-apply__shape--ellipse-b">
          <img src={ellipseB} alt="" />
        </div>
        <img
          className="team-apply__photo"
          src={applyPhoto}
          alt=""
          width="2048"
          height="980"
          loading="lazy"
          decoding="async"
        />
        <div className="team-apply__fade team-apply__fade--a" />
        <div className="team-apply__fade team-apply__fade--b" />
        <div className="team-apply__vignette" />
      </div>

      <div className="team-apply__content">
        <div>
          <h2 id="team-apply-title" className="team-apply__title team-gradient-text">
            <span>Apply today —</span>
            <span>Let’s Innovate Together</span>
          </h2>
          <p className="team-apply__text">We love it here, you will too</p>
        </div>
        <a
          className="team-apply__cta"
          href="https://www.linkedin.com/company/peaktew/jobs/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Apply Now
          <span className="sr-only"> (opens PeakTew jobs on LinkedIn in a new tab)</span>
        </a>
      </div>
    </div>
  </section>
);

export default ApplySection;
