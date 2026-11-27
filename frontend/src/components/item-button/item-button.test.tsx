// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ItemButton } from "./index";

afterEach(cleanup);

describe("ItemButton", () => {
  it("displays the item name in a button without exposing its type", () => {
    const onSelect = vi.fn();
    render(<ItemButton name="Apple" onSelect={onSelect} />);

    const button = screen.getByRole("button", { name: "Apple" });
    expect(button).toBeTruthy();
    expect(button.textContent).not.toContain("Fruit");
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("waits for the vanish animation before selecting the item", () => {
    vi.useFakeTimers();
    const onSelect = vi.fn();
    render(<ItemButton name="Apple" onSelect={onSelect} />);

    const button = screen.getByRole("button", { name: "Apple" });
    fireEvent.click(button);

    expect(button.className).toContain("item-button--vanishing");
    expect(onSelect).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1000);
    expect(onSelect).toHaveBeenCalledOnce();
    vi.useRealTimers();
  });
});
