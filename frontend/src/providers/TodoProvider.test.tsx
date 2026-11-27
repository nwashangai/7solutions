// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { initialItems } from "../data/todo";
import { TodoProvider, useTodo } from "./TodoProvider";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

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
  const { items, selectedItems, moveItemToSelected, moveItemToAvailable } =
    useTodo();

  return (
    <>
      <button
        onClick={() => moveItemToSelected(items[0])}
      >
        Move first item
      </button>
      <button
        onClick={() => moveItemToAvailable(selectedItems.Fruit[0])}
      >
        Return first fruit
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

  it("moves an item into its type group and shares the update with consumers", () => {
    render(
      <TodoProvider>
        <TodoStateReader label="first" />
        <TodoStateReader label="second" />
        <TodoStateControls />
      </TodoProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Move first item" }));
    fireEvent.click(screen.getByRole("button", { name: "Move first item" }));

    const expectedItems = initialItems
      .slice(2)
      .map((item) => item.name)
      .join("|");
    const expectedSelectedItems = JSON.stringify({
      Fruit: [initialItems[0]],
      Vegetable: [initialItems[1]],
    });

    for (const consumer of ["first", "second"]) {
      expect(screen.getByLabelText(`${consumer} items`).textContent).toBe(
        expectedItems,
      );
      expect(screen.getByLabelText(`${consumer} selected`).textContent).toBe(
        expectedSelectedItems,
      );
    }
  });

  it("appends a grouped item to the end of the available items", () => {
    vi.useFakeTimers();

    render(
      <TodoProvider>
        <TodoStateReader label="todo" />
        <TodoStateControls />
      </TodoProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Move first item" }));
    expect(vi.getTimerCount()).toBe(1);
    fireEvent.click(screen.getByRole("button", { name: "Return first fruit" }));
    expect(vi.getTimerCount()).toBe(0);
    act(() => vi.advanceTimersByTime(5000));

    expect(screen.getByLabelText("todo items").textContent).toBe(
      [...initialItems.slice(1), initialItems[0]]
        .map((item) => item.name)
        .join("|"),
    );
    expect(screen.getByLabelText("todo selected").textContent).toBe(
      JSON.stringify({ Fruit: [] }),
    );
  });

  it("clears active timers when the provider unmounts", () => {
    vi.useFakeTimers();

    const { unmount } = render(
      <TodoProvider>
        <TodoStateControls />
      </TodoProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Move first item" }));
    expect(vi.getTimerCount()).toBe(1);

    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("returns each item after its own five-second timer", () => {
    vi.useFakeTimers();

    render(
      <TodoProvider>
        <TodoStateReader label="todo" />
        <TodoStateControls />
      </TodoProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Move first item" }));
    act(() => vi.advanceTimersByTime(2500));
    fireEvent.click(screen.getByRole("button", { name: "Move first item" }));

    act(() => vi.advanceTimersByTime(2500));
    expect(screen.getByLabelText("todo items").textContent).toBe(
      [...initialItems.slice(2), initialItems[0]]
        .map((item) => item.name)
        .join("|"),
    );
    expect(screen.getByLabelText("todo selected").textContent).toBe(
      JSON.stringify({
        Fruit: [],
        Vegetable: [initialItems[1]],
      }),
    );

    act(() => vi.advanceTimersByTime(2500));
    expect(screen.getByLabelText("todo items").textContent).toBe(
      [...initialItems.slice(2), initialItems[0], initialItems[1]]
        .map((item) => item.name)
        .join("|"),
    );
    expect(screen.getByLabelText("todo selected").textContent).toBe(
      JSON.stringify({ Fruit: [], Vegetable: [] }),
    );
  });

  it("clears active timers when the page unloads", () => {
    vi.useFakeTimers();

    render(
      <TodoProvider>
        <TodoStateControls />
      </TodoProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Move first item" }));
    expect(vi.getTimerCount()).toBe(1);

    act(() => {
      window.dispatchEvent(new Event("pagehide"));
    });

    expect(vi.getTimerCount()).toBe(0);
  });

  it("throws when useTodo is rendered outside a provider", () => {
    expect(() =>
      renderToStaticMarkup(<TodoStateReader label="todo" />),
    ).toThrow("useTodo must be used within a TodoProvider");
  });
});
