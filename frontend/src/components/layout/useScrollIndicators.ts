import { useLayoutEffect, useState, type RefObject } from "react";

export const useScrollIndicators = (
  containerRef: RefObject<HTMLElement | null>,
  contentRef: RefObject<HTMLElement | null>,
): boolean => {
  const [canScrollDown, setCanScrollDown] = useState(false);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateIndicators = () => {
      setCanScrollDown(
        container.scrollTop + container.clientHeight < container.scrollHeight,
      );
    };

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateIndicators);
    resizeObserver?.observe(container);

    const content = contentRef.current;
    if (content) resizeObserver?.observe(content);

    const mutationObserver =
      typeof MutationObserver === "undefined"
        ? null
        : new MutationObserver(updateIndicators);
    if (content) {
      mutationObserver?.observe(content, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }

    container.addEventListener("scroll", updateIndicators, { passive: true });
    window.addEventListener("resize", updateIndicators);
    updateIndicators();

    return () => {
      container.removeEventListener("scroll", updateIndicators);
      window.removeEventListener("resize", updateIndicators);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [containerRef, contentRef]);

  return canScrollDown;
};
