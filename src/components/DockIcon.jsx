import React from "react";

export default function DockIcon({ href, icon, label }) {
  return (
    <a
      href={href}
      className="dock-icon"
      target="_blank"
      rel="noopener noreferrer"
      title={label}
    >
      <img src={icon} alt={label} />
      <span>{label}</span>
    </a>
  );
}
