import { useRef } from "react";

import { ItemButton } from "../item-button";
import type { TodoItem } from "../../types/todo";
import { useScrollIndicators } from "./useScrollIndicators";

interface SidebarProps {
  items: TodoItem[];
}

export const Sidebar = ({ items }: SidebarProps) => {
  const listContainerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const canScrollDown = useScrollIndicators(
    listContainerRef,
    listRef,
  );

  return (
    <aside className="app-sidebar" aria-labelledby="app-sidebar-title">
      <div className="app-sidebar__header">
        <h2 className="app-sidebar__title" id="app-sidebar-title">
          Items
        </h2>
        <span className="app-sidebar__count">{items.length}</span>
      </div>

      <div className="app-sidebar__list-frame">
        <div className="app-sidebar__list-container" ref={listContainerRef}>
          <ul className="app-sidebar__list" ref={listRef}>
            {items.map((item, index) => (
              <li
                className="app-sidebar__item"
                key={`${item.type}-${item.name}-${index}`}
              >
                <ItemButton name={item.name} />
              </li>
            ))}
          </ul>
        </div>
        {canScrollDown && (
          <span className="app-sidebar__scroll-indicator">
            Scroll to see more items
          </span>
        )}
      </div>
    </aside>
  );
};
