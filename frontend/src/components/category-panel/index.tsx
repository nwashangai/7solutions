import { memo, useCallback, useId } from "react";

import { ItemButton } from "../item-button";
import type { ItemType, TodoItem } from "../../types/todo";
import "./styles.css";

interface CategoryPanelProps {
  type: ItemType;
  items: TodoItem[];
  onItemSelect: (item: TodoItem) => void;
}

interface CategoryPanelItemProps {
  item: TodoItem;
  onItemSelect: (item: TodoItem) => void;
}

const CategoryPanelItem = memo(
  ({ item, onItemSelect }: CategoryPanelItemProps) => {
    const handleSelect = useCallback(
      () => onItemSelect(item),
      [item, onItemSelect],
    );

    return (
      <li className="category-panel__item">
        <ItemButton
          animateOnMount={false}
          name={item.name}
          onSelect={handleSelect}
        />
      </li>
    );
  },
);

const CategoryPanelContent = ({
  type,
  items,
  onItemSelect,
}: CategoryPanelProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="category-panel"
    >
      <header className="category-panel__header">
        <h3 className="category-panel__title" id={headingId}>
          {type}
        </h3>
        <span className="category-panel__count">{items.length}</span>
      </header>

      {items.length === 0 ? (
        <div className="category-panel__empty-state">
          <span aria-hidden="true" className="category-panel__empty-icon" />
          <p className="category-panel__empty-text">No items yet</p>
        </div>
      ) : (
        <ul className="category-panel__list">
          {items.map((item) => (
            <CategoryPanelItem
              item={item}
              key={item.name}
              onItemSelect={onItemSelect}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export const CategoryPanel = memo(CategoryPanelContent);
