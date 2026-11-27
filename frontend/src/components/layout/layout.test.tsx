// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TodoProvider } from "../../providers/TodoProvider";
import { Layout } from "./index";

afterEach(cleanup);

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
    expect(
      screen.getByRole("heading", { name: "Your items, at a glance" }),
    ).toBeTruthy();
  });
});
