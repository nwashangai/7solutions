import { describe, expect, it } from "vitest";

import type { ItemType, TodoItem } from "../types/todo";
import { getItemTypes } from "./todo";

describe("getItemTypes", () => {
  it("returns each type found in the items, in first-seen order", () => {
    const items: TodoItem[] = [
      { type: "Bakery", name: "Bread" },
      { type: "Dairy", name: "Milk" },
      { type: "Bakery", name: "Rolls" },
    ];
    const itemTypes: ItemType[] = getItemTypes(items);

    expect(itemTypes).toEqual(["Bakery", "Dairy"]);
  });

  it("returns no types when the list is empty", () => {
    expect(getItemTypes([])).toEqual([]);
  });
});
