// @vitest-environment jsdom

import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { TodoItem } from "../../types/todo";
import { CategoryPanel } from "./index";

afterEach(cleanup);

describe("CategoryPanel", () => {
  it("shows a category heading and its items in the given order", () => {
    const items: TodoItem[] = [
      { type: "Fruit", name: "Apple" },
      { type: "Fruit", name: "Banana" },
    ];

    render(
      <CategoryPanel type="Fruit" items={items} onItemSelect={vi.fn()} />,
    );

    const panel = screen.getByRole("region", { name: "Fruit" });
    expect(within(panel).getByText("2")).toBeTruthy();
    expect(
      within(panel)
        .getAllByRole("button")
        .map((button) => button.textContent?.trim()),
    ).toEqual(["Apple", "Banana"]);
  });

  it("renders a panel with an empty list", () => {
    render(<CategoryPanel type="Bakery" items={[]} onItemSelect={vi.fn()} />);

    const panel = screen.getByRole("region", { name: "Bakery" });
    expect(within(panel).getByText("0")).toBeTruthy();
    expect(within(panel).getByText("No items yet")).toBeTruthy();
    expect(panel.querySelector(".category-panel__empty-icon")).not.toBeNull();
    expect(within(panel).queryByRole("list")).toBeNull();
  });

  it("preserves existing item buttons when an earlier item is removed", () => {
    const items: TodoItem[] = [
      { type: "Fruit", name: "Apple" },
      { type: "Fruit", name: "Banana" },
    ];
    const onItemSelect = vi.fn();
    const { rerender } = render(
      <CategoryPanel
        type="Fruit"
        items={items}
        onItemSelect={onItemSelect}
      />,
    );
    const bananaButton = screen.getByRole("button", { name: "Banana" });

    rerender(
      <CategoryPanel
        type="Fruit"
        items={[items[1]]}
        onItemSelect={onItemSelect}
      />,
    );

    expect(screen.getByRole("button", { name: "Banana" })).toBe(bananaButton);
  });
});
