// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ItemButton } from "./index";

afterEach(cleanup);

describe("ItemButton", () => {
  it("displays the item name in a button", () => {
    render(<ItemButton name="Apple" />);

    expect(screen.getByRole("button", { name: "Apple" })).toBeTruthy();
  });
});
