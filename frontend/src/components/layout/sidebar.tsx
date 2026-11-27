import { memo, useCallback, useRef } from "react";

import { ItemButton } from "../item-button";
import type { TodoItem } from "../../types/todo";
import { useScrollIndicators } from "./useScrollIndicators";

interface SidebarProps {
  items: TodoItem[];
  onItemSelect: (item: TodoItem) => void;
}

interface SidebarItemProps {
  item: TodoItem;
  onItemSelect: (item: TodoItem) => void;
}

const SidebarItem = memo(({ item, onItemSelect }: SidebarItemProps) => {
  const handleSelect = useCallback(
    () => onItemSelect(item),
    [item, onItemSelect],
  );

  return (
    <li className="app-sidebar__item">
      <ItemButton name={item.name} onSelect={handleSelect} />
    </li>
  );
});

export const Sidebar = ({ items, onItemSelect }: SidebarProps) => {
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
            {items.map((item) => (
              <SidebarItem
                item={item}
                key={item.name}
                onItemSelect={onItemSelect}
              />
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
