import React from "react";
import "./Newsletter.css";

// Import local assets
import blobGraphic from "../../assets/graphics/blob.svg";
import curveGraphic from "../../assets/graphics/curve.svg";

export default function Newsletter() {
  return (
    <section className="newsletter container">
      {/* Outer wrapper that holds the green container */}
      <div className="newsletter-box">
        {/* Decorative Layer (z-index: 1) */}
        <div className="decorative-layer newsletter-decorations">
          <img src={curveGraphic} className="newsletter-curve" alt="" />
          <img src={blobGraphic} className="newsletter-blob" alt="" />
        </div>

        {/* Content Layer (z-index: 2) */}
        <div className="content-layer newsletter-content">
          <h2 className="section-title newsletter-heading">
            Subscribe to
            <br />
            our newsletter
          </h2>

          <p className="newsletter-description">
            To make your stay special and even more memorable.
          </p>

          <button className="newsletter-button">
            Come for tea
          </button>
        </div>
      </div>
    </section>
  );
}
