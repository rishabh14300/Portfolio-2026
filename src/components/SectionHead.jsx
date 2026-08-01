import React from "react";

/**
 * The repeating editorial header: index number — title — right-aligned note,
 * sitting on a full-width hairline rule.
 */
const SectionHead = ({ index, title, note, id }) => (
  <header className="section-head" data-reveal="fade">
    <span className="section-head__index">[{index}]</span>
    <h2 className="section-head__title" id={id}>
      {title}
    </h2>
    {note && <span className="section-head__note">{note}</span>}
  </header>
);

export default SectionHead;
