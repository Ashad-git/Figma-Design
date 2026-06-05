import React from "react";
import "./ProgressSection.css";

// Import local assets
import triangleGraphic from "../../assets/graphics/triangle.svg";
import underlineGraphic from "../../assets/graphics/zigzag-hero.svg";
import curveGraphic from "../../assets/graphics/curve.svg";
import progressImage from "../../assets/images/progress-image.jpg";

export default function ProgressSection() {
  return (
    <section className="progress-section container">
      {/* Decorative Layer (z-index: 1) */}
      <div className="decorative-layer progress-decorations">
        {/* Large red curved line flowing between Tomorrow and Progress */}
        <img src={curveGraphic} className="connecting-curve" alt="" />
        
        {/* Triangles surrounding the circular image */}
        <img src={triangleGraphic} className="progress-triangle-top-left" alt="" />
        <img src={triangleGraphic} className="progress-triangle-bottom-right" alt="" />
      </div>

      {/* Content Layer (z-index: 2) */}
      <div className="content-layer progress-content">
        {/* Left Column: Image wrapper */}
        <div className="progress-image-wrapper">
          <div className="progress-image-frame">
            <img src={progressImage} className="circle-image progress-img" alt="Collaboration" />
          </div>
        </div>

        {/* Right Column: Text Content */}
        <div className="progress-text">
          <h2 className="section-title progress-title">
            <span className="pill-green">See</span> how we can
            <br />
            help you{" "}
            <span className="underline-wrapper">
              progress
              <img src={underlineGraphic} className="underline-svg" alt="" />
            </span>
          </h2>

          <p className="progress-description">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design,
            digital, comms and social research.
          </p>

          <a href="#read-more" className="read-more-link">
            Read more <span >⟶</span>
          </a>
        </div>
      </div>
    </section>
  );
}
