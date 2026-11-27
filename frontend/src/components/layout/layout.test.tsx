// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TodoProvider } from "../../providers/TodoProvider";
import { Layout } from "./index";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Layout", () => {
  it("arranges the header, item sidebar, and main content", () => {
    render(
      <TodoProvider>
        <Layout />
      </TodoProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Auto Delete Todo List" }),
    ).toBeTruthy();
    expect(screen.getByRole("complementary", { name: "Items" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Fruit" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Vegetable" })).toBeTruthy();
  });

  it("moves items into the correct category panels after they vanish", () => {
    vi.useFakeTimers();

    render(
      <TodoProvider>
        <Layout />
      </TodoProvider>,
    );

    for (const name of ["Apple", "Broccoli", "Banana"]) {
      const itemButton = screen.getByRole("button", { name });
      fireEvent.click(itemButton);
      expect(itemButton.className).toContain("item-button--vanishing");
      act(() => vi.advanceTimersByTime(1000));
    }

    const sidebar = screen.getByRole("complementary", { name: "Items" });
    expect(within(sidebar).queryByRole("button", { name: "Apple" })).toBeNull();
    expect(screen.getByText("8")).toBeTruthy();

    const fruitPanel = screen.getByRole("region", { name: "Fruit" });
    const vegetablePanel = screen.getByRole("region", { name: "Vegetable" });
    expect(
      within(fruitPanel)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Apple", "Banana"]);
    expect(
      within(vegetablePanel)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Broccoli"]);

    const appleButton = within(fruitPanel).getByRole("button", {
      name: "Apple",
    });
    fireEvent.click(appleButton);
    expect(appleButton.className).toContain("item-button--vanishing");
    act(() => vi.advanceTimersByTime(1000));

    expect(
      within(fruitPanel).queryByRole("button", { name: "Apple" }),
    ).toBeNull();
    const sidebarItems = within(sidebar).getAllByRole("button");
    const returnedItem = sidebarItems[sidebarItems.length - 1];
    expect(returnedItem.textContent).toContain("Apple");
    expect(returnedItem.className).toContain("item-button--appearing");
  });
});
