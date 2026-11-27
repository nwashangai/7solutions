import { useRef } from "react";

import { getItemTypes } from "../../data/todo";
import { useTodo } from "../../providers/TodoProvider";
import type { TodoItem } from "../../types/todo";
import { CategoryPanel } from "../category-panel";
import { useScrollIndicators } from "./useScrollIndicators";

const EMPTY_ITEMS: TodoItem[] = [];

export const Content = () => {
  const { items, selectedItems, moveItemToAvailable } = useTodo();
  const contentRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canScrollDown = useScrollIndicators(containerRef, contentRef);
  const allItems = [...items, ...Object.values(selectedItems).flat()];
  const categories = getItemTypes(allItems)
    .sort((firstType, secondType) => firstType.localeCompare(secondType))
    .map((type) => ({
      type,
      items: selectedItems[type] ?? EMPTY_ITEMS,
    }));

  return (
    <section aria-label="Workspace" className="app-content">
      <div className="app-content__scroll-container" ref={containerRef}>
        <div
          className={`app-content__body${categories.length === 0 ? " app-content__body--empty" : " app-content__body--grouped"}`}
          ref={contentRef}
        >
          {categories.length > 0 ? (
            categories.map(({ type, items: categoryItems }) => (
              <CategoryPanel
                key={type}
                type={type}
                items={categoryItems}
                onItemSelect={moveItemToAvailable}
              />
            ))
          ) : (
            <>
              <div aria-hidden="true" className="app-content__icon" />
              <p className="app-content__eyebrow">WORKSPACE</p>
              <h2 className="app-content__title">
                Your items, at a glance
              </h2>
              <p className="app-content__description">
                Items you choose will appear here, grouped by category.
              </p>
            </>
          )}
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
