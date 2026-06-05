import React from "react";
import "./Services.css";

// Import local assets
import underlineGraphic from "../../assets/graphics/zigzag-hero.svg";
import smileyGraphic from "../../assets/graphics/smiley.svg";

export default function Services() {
  const serviceList = [
    {
      description: "Office of multiple human resource",
      title: "Collaborative & partnership",
    },
    {
      description: "The hanger US Air force digital experimental",
      title: "We talk about our weight",
    },
    {
      description: "Delta faucet content, social, digital",
      title: "Piloting digital confidence",
    },
  ];

  return (
    <section className="services container" id="services">
      {/* Decorative Layer (z-index: 1) */}
      <div className="decorative-layer services-decorations">
        {/* Floating smiley face overlapping the third row */}
        <img src={smileyGraphic} className="services-smiley" alt="" />
      </div>

      {/* Content Layer (z-index: 2) */}
      <div className="content-layer services-content">
        <h2 className="section-title services-heading">
          What we <span className="pill-green">can</span>
          <br />
          <span className="underline-wrapper">
            offer
            <img src={underlineGraphic} className="underline-svg" alt="" />
          </span>{" "}
          you!
        </h2>

        <div className="services-list">
          {serviceList.map((service, index) => (
            <div key={index} className="service-row">
              <span className="service-meta-desc">{service.description}</span>
              <h3 className="service-title">{service.title}</h3>
              <div className="service-arrow-btn">
                <span className="arrow-icon">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
