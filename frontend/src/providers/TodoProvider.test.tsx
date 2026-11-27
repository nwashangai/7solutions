// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { initialItems } from "../data/todo";
import { TodoProvider, useTodo } from "./TodoProvider";

afterEach(cleanup);

const TodoStateReader = ({ label }: { label: string }) => {
  const { items, selectedItems } = useTodo();

  return (
    <section>
      <output aria-label={`${label} items`}>
        {items.map((item) => item.name).join("|")}
      </output>
      <output aria-label={`${label} selected`}>
        {JSON.stringify(selectedItems)}
      </output>
    </section>
  );
};

const TodoStateControls = () => {
  const { items, setItems, setSelectedItems } = useTodo();

  return (
    <>
      <button
        onClick={() =>
          setItems([...items, { type: "Bakery", name: "Bread" }])
        }
      >
        Add item
      </button>
      <button
        onClick={() =>
          setSelectedItems((selected) => ({
            ...selected,
            "item-1": (selected["item-1"] ?? 0) + 1,
          }))
        }
      >
        Select item
      </button>
    </>
  );
};

describe("TodoProvider", () => {
  it("provides the initial items and an empty selection", () => {
    render(
      <TodoProvider>
        <TodoStateReader label="todo" />
      </TodoProvider>,
    );

    expect(screen.getByLabelText("todo items").textContent).toBe(
      initialItems.map((item) => item.name).join("|"),
    );
    expect(screen.getByLabelText("todo selected").textContent).toBe("{}");
  });

  it("shares item and selection updates with all consumers", () => {
    render(
      <TodoProvider>
        <TodoStateReader label="first" />
        <TodoStateReader label="second" />
        <TodoStateControls />
      </TodoProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Add item" }));
    fireEvent.click(screen.getByRole("button", { name: "Select item" }));
    fireEvent.click(screen.getByRole("button", { name: "Select item" }));

    const expectedItems = [...initialItems.map((item) => item.name), "Bread"].join(
      "|",
    );

    for (const consumer of ["first", "second"]) {
      expect(screen.getByLabelText(`${consumer} items`).textContent).toBe(
        expectedItems,
      );
      expect(screen.getByLabelText(`${consumer} selected`).textContent).toBe(
        '{"item-1":2}',
      );
    }
  });

  it("throws when useTodo is rendered outside a provider", () => {
    expect(() =>
      renderToStaticMarkup(<TodoStateReader label="todo" />),
    ).toThrow("useTodo must be used within a TodoProvider");
  });
});
