// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { TodoItem } from "../../types/todo";
import { Sidebar } from "./sidebar";

afterEach(cleanup);

const onItemSelect = () => {};

describe("Sidebar", () => {
  it("shows item buttons with names but without their types", () => {
    const items: TodoItem[] = [
      { type: "Bakery", name: "Bread" },
      { type: "Dairy", name: "Milk" },
    ];

    render(<Sidebar items={items} onItemSelect={onItemSelect} />);

    expect(screen.getByRole("complementary", { name: "Items" })).toBeTruthy();
    expect(screen.getByText("2")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Bread" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Milk" })).toBeTruthy();
    expect(screen.queryByText("Bakery")).toBeNull();
    expect(screen.queryByText("Dairy")).toBeNull();
  });

  it("shows an empty list when there are no items", () => {
    render(<Sidebar items={[]} onItemSelect={onItemSelect} />);

    expect(screen.getByText("0")).toBeTruthy();
    expect(screen.getByRole("list").children).toHaveLength(0);
  });

  it("preserves existing item buttons when an earlier item is removed", () => {
    const items: TodoItem[] = [
      { type: "Bakery", name: "Bread" },
      { type: "Dairy", name: "Milk" },
      { type: "Produce", name: "Carrot" },
    ];
    const { rerender } = render(
      <Sidebar items={items} onItemSelect={onItemSelect} />,
    );
    const milkButton = screen.getByRole("button", { name: "Milk" });
    const carrotButton = screen.getByRole("button", { name: "Carrot" });

    rerender(
      <Sidebar items={items.slice(1)} onItemSelect={onItemSelect} />,
    );

    expect(screen.getByRole("button", { name: "Milk" })).toBe(milkButton);
    expect(screen.getByRole("button", { name: "Carrot" })).toBe(carrotButton);
  });

  it("shows scroll hints as the item list overflows", () => {
    render(
      <Sidebar
        onItemSelect={onItemSelect}
        items={[
          { type: "Bakery", name: "Bread" },
          { type: "Dairy", name: "Milk" },
        ]}
      />,
    );

    const scrollContainer = screen.getByRole("list").parentElement;
    expect(scrollContainer).not.toBeNull();
    if (!scrollContainer) return;
    expect(screen.queryByText("Scroll to see more items")).toBeNull();

    let scrollTop = 0;
    Object.defineProperties(scrollContainer, {
      clientHeight: { configurable: true, value: 100 },
      scrollHeight: { configurable: true, value: 300 },
      scrollTop: {
        configurable: true,
        get: () => scrollTop,
        set: (value: number) => {
          scrollTop = value;
        },
      },
    });

    fireEvent.scroll(scrollContainer);
    const scrollHint = screen.getByText("Scroll to see more items");
    expect(scrollHint.parentElement).not.toBe(scrollContainer);

    scrollContainer.scrollTop = 200;
    fireEvent.scroll(scrollContainer);
    expect(screen.queryByText("Scroll to see more items")).toBeNull();
  });
});
