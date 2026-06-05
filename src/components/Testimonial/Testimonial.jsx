import React from "react";
import "./Testimonial.css";
import Avatar from "../Avatar/Avatar";

// Import local assets
import underlineGraphic from "../../assets/graphics/zigzag-hero.svg";

import customer1 from "../../assets/images/customer1.jpg";
import customer2 from "../../assets/images/customer2.jpg";
import customer3 from "../../assets/images/customer3.jpg";
import customer4 from "../../assets/images/customer4.jpg";
import customer5 from "../../assets/images/customer5.jpg";
import customer6 from "../../assets/images/customer6.jpg";

export default function Testimonial() {
  const customerAvatars = [
    { src: customer1, size: 56, positionClass: "customer-1" },
    { src: customer2, size: 85, positionClass: "customer-2" },
    { src: customer3, size: 52, positionClass: "customer-3" },
    { src: customer4, size: 52, positionClass: "customer-4" },
    { src: customer5, size: 60, positionClass: "customer-5" },
    { src: customer6, size: 80, positionClass: "customer-6" },
  ];

  return (
    <section className="testimonial container" id="faqs">
      {/* Content Layer (z-index: 2) */}
      <div className="content-layer testimonial-content">
        <h2 className="section-title testimonial-heading">
          <span className="pill-green">What</span> our customer
          <br />
          says{" "}
          <span className="underline-wrapper">
            About Us
            <img src={underlineGraphic} className="underline-svg" alt="" />
          </span>
        </h2>

        {/* Card wrapper to group card + absolute avatars */}
        <div className="testimonial-card-wrapper">
          {/* Card */}
          <div className="testimonial-card">
            <span className="quote-mark quote-start">“</span>
            <p className="testimonial-text">
              Elementum delivered the site within the timeline as they requested.
              In the end, the client found a 50% increase in traffic within days
              since its launch. They also had an impressive ability to use
              technologies that the company hadn't used, which have also proved
              to be easy to use and reliable.
            </p>
            <span className="quote-mark quote-end">”</span>
          </div>

          {/* Surrounding Avatars (Decorative Layer relative to card wrapper) */}
          <div className="decorative-layer testimonial-avatars-cloud">
            {customerAvatars.map((av, index) => (
              <Avatar
                key={index}
                src={av.src}
                size={av.size}
                className={`testimonial-avatar ${av.positionClass}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
