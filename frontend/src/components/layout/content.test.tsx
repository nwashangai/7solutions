// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Content } from "./content";

afterEach(cleanup);

describe("Content", () => {
  it("shows the main workspace placeholder", () => {
    render(<Content />);

    expect(
      screen.getByRole("region", { name: "Your items, at a glance" }),
    ).toBeTruthy();
    expect(
      screen.getByText("This spacious area is ready for item details and actions."),
    ).toBeTruthy();
  });

  it("shows scroll hints as the workspace content overflows", () => {
    const { container } = render(<Content />);
    const workspace = container.querySelector(".app-content__scroll-container");
    expect(workspace).not.toBeNull();
    if (!workspace) return;
    expect(screen.queryByText("Scroll to see more")).toBeNull();

    let scrollTop = 0;
    Object.defineProperties(workspace, {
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

    fireEvent.scroll(workspace);
    const scrollHint = screen.getByText("Scroll to see more");
    expect(scrollHint.parentElement).toBe(
      container.querySelector(".app-content"),
    );

    workspace.scrollTop = 200;
    fireEvent.scroll(workspace);
    expect(screen.queryByText("Scroll to see more")).toBeNull();
  });
});
