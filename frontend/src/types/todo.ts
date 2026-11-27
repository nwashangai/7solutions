export type ItemType = string; // I have used "string" instead of just "Fruit" | "Vegetable" because of flexibility in actual usage where types can vary beyond just the sample used in this test

export interface TodoItem {
  type: ItemType;
  name: string;
}

export interface TodoState {
  items: TodoItem[];
  selectedItems: Record<string, number>;
}
