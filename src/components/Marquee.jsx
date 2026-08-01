import React from "react";

/**
 * Seamless infinite ticker. The track is rendered twice so the -100%
 * translate loops without a visible seam.
 */
const Marquee = ({ items, duration = 42, reverse = false, separator = "✳" }) => {
  const track = (
    <div className="marquee__track" aria-hidden="true">
      {items.map((item, i) => (
        <span className="marquee__item" key={`${item}-${i}`}>
          <span className="marquee__label">{item}</span>
          <span className="marquee__sep">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee${reverse ? " marquee--reverse" : ""}`}
      style={{ "--marquee-dur": `${duration}s` }}
      role="presentation"
    >
      {track}
      {track}
    </div>
  );
};

export default Marquee;
