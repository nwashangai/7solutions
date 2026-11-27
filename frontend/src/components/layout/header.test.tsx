// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Header } from "./header";

afterEach(cleanup);

describe("Header", () => {
  it("shows the workspace title and description", () => {
    render(<Header />);

    expect(
      screen.getByRole("heading", { name: "Auto Delete Todo List" }),
    ).toBeTruthy();
    expect(
      screen.getByText("Click on items to organize under their category."),
    ).toBeTruthy();
  });
});
