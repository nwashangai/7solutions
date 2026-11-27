import {
  useEffect,
  useRef,
  useState,
  type AnimationEvent,
  type MouseEvent,
} from "react";

import "./styles.css";

interface ItemButtonProps {
  name: string;
  onSelect: () => void;
  animateOnMount?: boolean;
}

export const ItemButton = ({
  name,
  onSelect,
  animateOnMount = true,
}: ItemButtonProps) => {
  const [isVanishing, setIsVanishing] = useState(false);
  const animationStarted = useRef(false);
  const selectionCompleted = useRef(false);
  const completionTimeout = useRef<number | null>(null);

  const completeSelection = () => {
    if (selectionCompleted.current) return;
    selectionCompleted.current = true;
    onSelect();
  };

  const handleAnimationEnd = (event: AnimationEvent<HTMLButtonElement>) => {
    if (
      event.target === event.currentTarget &&
      event.animationName === "item-button-dissolve"
    ) {
      if (completionTimeout.current !== null) {
        window.clearTimeout(completionTimeout.current);
      }
      completeSelection();
    }
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (animationStarted.current) return;
    animationStarted.current = true;
    setIsVanishing(true);

    const durationValue = window
      .getComputedStyle(event.currentTarget)
      .getPropertyValue("--item-button-animation-duration");
    const duration = Number.parseFloat(durationValue) || 720;
    completionTimeout.current = window.setTimeout(
      completeSelection,
      duration + 80,
    );
  };

  useEffect(
    () => () => {
      if (completionTimeout.current !== null) {
        window.clearTimeout(completionTimeout.current);
      }
    },
    [],
  );

  return (
    <button
      aria-busy={isVanishing}
      aria-disabled={isVanishing}
      className={`item-button${
        animateOnMount ? " item-button--appearing" : ""
      }${isVanishing ? " item-button--vanishing" : ""}`}
      onAnimationEnd={handleAnimationEnd}
      onClick={handleClick}
      type="button"
    >
      <span aria-hidden="true" className="item-button__icon" />
      <span className="item-button__name">{name}</span>
      <span aria-hidden="true" className="item-button__dust" />
    </button>
  );
};
