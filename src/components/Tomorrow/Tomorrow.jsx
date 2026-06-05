import React from "react";
import "./Tomorrow.css";

// Import local assets
import triangleGraphic from "../../assets/graphics/triangle.svg";
import underlineGraphic from "../../assets/graphics/zigzag-hero.svg";
import tomorrowImage from "../../assets/images/tomorrow.jpg";

export default function Tomorrow() {
  return (
    <section className="tomorrow container" id="studio">
      {/* Decorative Layer (z-index: 1) */}
      <div className="decorative-layer tomorrow-decorations">
        <div className="pink-glow-blob" />
        <img src={triangleGraphic} className="tomorrow-triangle" alt="" />
      </div>

      {/* Content Layer (z-index: 2) */}
      <div className="content-layer tomorrow-content">
        {/* Left Column: Text Content */}
        <div className="tomorrow-text">
          <h2 className="section-title tomorrow-title">
            <span className="underline-wrapper">
              Tomorrow
              <img src={underlineGraphic} className="underline-svg" alt="" />
            </span>{" "}
            should
            <br />
            be better than <span className="pill-green">today</span>
          </h2>

          <p className="tomorrow-description">
            We are a team of strategists, designers, communicators, and researchers.
            Together, we believe that progress only happens when you refuse to
            play things safe.
          </p>

          <a href="#read-more" className="read-more-link">
            Read more <span  >⟶</span>
          </a>
        </div>

        {/* Right Column: Image Wrapper */}
        <div className="tomorrow-image-wrapper">
          <div className="image-frame">
            <img src={tomorrowImage} className="circle-image tomorrow-img" alt="Collaboration" />
          </div>
        </div>
      </div>
    </section>
  );
}
