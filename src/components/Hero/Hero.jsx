import React from "react";
import "./Hero.css";
import Avatar from "../Avatar/Avatar";

// Import local assets
import blobGraphic from "../../assets/graphics/blob.svg";
import curveGraphic from "../../assets/graphics/curve-line-hero.svg";
import underlineGraphic from "../../assets/graphics/zigzag-hero.svg";

import avatar1 from "../../assets/images/avatar1.jpg";
import avatar2 from "../../assets/images/avatar2.jpg";
import avatar3 from "../../assets/images/avatar3.jpg";
import avatar4 from "../../assets/images/avatar4.jpg";
import avatar5 from "../../assets/images/avatar5.jpg";
import avatar6 from "../../assets/images/avatar6.jpg";
import avatar7 from "../../assets/images/avatar7.jpg";
import avatar8 from "../../assets/images/avatar8.jpg";

export default function Hero() {
  const avatars = [
    { src: avatar1, size: 70 },
    { src: avatar2, size: 90 },
    { src: avatar3, size: 110 },
    { src: avatar4, size: 80 },
    { src: avatar5, size: 100 },
    { src: avatar6, size: 90 },
    { src: avatar7, size: 90 },
    { src: avatar8, size: 80 },
  ];

  return (
    <section className="hero container">
      {/* Decorative Layer (z-index: 1) */}
      <div className="decorative-layer hero-decorations">
        <img src={blobGraphic} className="hero-blob" alt="" />
        <img src={curveGraphic} className="hero-curve" alt="" />
      </div>

      {/* Content Layer (z-index: 2) */}
      <div className="content-layer hero-content">
        <h1 className="hero-title">
          The{" "}
          <span className="underline-wrapper">
            thinkers
            <img src={underlineGraphic} className="underline-svg" alt="" />
          </span>{" "}
          and
          <br />
          doers were <span className="pill-pink">changing</span>
          <br />
          the <span className="pill-green">status</span> Quo with
        </h1>

        <p className="hero-description">
          We are a team of strategists, designers, communicators, and researchers.
          Together,<br />
          we believe that progress only happens when you refuse to play things safe.
        </p>

        <div className="hero-avatars-row">
          {avatars.map((av, index) => (
            <Avatar
              key={index}
              src={av.src}
              size={av.size}
              className={`hero-avatar-item index-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
