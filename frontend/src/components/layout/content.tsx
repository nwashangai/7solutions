import { useRef } from "react";

import { useScrollIndicators } from "./useScrollIndicators";

export const Content = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canScrollDown = useScrollIndicators(containerRef, contentRef);

  return (
    <section
      aria-labelledby="app-content-title"
      className="app-content"
    >
      <div className="app-content__scroll-container" ref={containerRef}>
        <div className="app-content__body" ref={contentRef}>
          <div aria-hidden="true" className="app-content__icon" />
          <p className="app-content__eyebrow">WORKSPACE</p>
          <h2 className="app-content__title" id="app-content-title">
            Your items, at a glance
          </h2>
          <p className="app-content__description">
            This spacious area is ready for item details and actions.
          </p>
        </div>
      </div>
      {canScrollDown && (
        <span className="app-content__scroll-indicator">
          Scroll to see more
        </span>
      )}
    </section>
  );
};
