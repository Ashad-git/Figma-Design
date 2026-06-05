import React from "react";
import "./Avatar.css";

export default function Avatar({ src, size = 90, className = "" }) {
  const sizeClass = `avatar-size-${size}`;
  return (
    <div className={`avatar-container ${sizeClass} ${className}`}>
      <img src={src} alt="User avatar" className="avatar-img circle-image" />
    </div>
  );
}
