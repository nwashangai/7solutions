// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TodoProvider } from "../../providers/TodoProvider";
import { Content } from "./content";

afterEach(cleanup);

describe("Content", () => {
  it("shows empty panels for every item type by default", () => {
    render(
      <TodoProvider>
        <Content />
      </TodoProvider>,
    );

    expect(screen.getByRole("region", { name: "Workspace" })).toBeTruthy();
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(["Fruit", "Vegetable"]);

    for (const type of ["Fruit", "Vegetable"]) {
      const panel = screen.getByRole("region", { name: type });
      expect(within(panel).getByText("No items yet")).toBeTruthy();
      expect(within(panel).queryByRole("list")).toBeNull();
    }
  });

  it("shows scroll hints as the workspace content overflows", () => {
    const { container } = render(
      <TodoProvider>
        <Content />
      </TodoProvider>,
    );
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
