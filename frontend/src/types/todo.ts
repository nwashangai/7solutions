export type ItemType = string; // I have used "string" instead of just "Fruit" | "Vegetable" because of flexibility in actual usage where types can vary beyond just the sample used in this test

export interface TodoItem {
  type: ItemType;
  name: string;
}

export interface TodoState {
  items: TodoItem[];
  selectedItems: Record<ItemType, TodoItem[]>;
}

export enum TodoActionType {
  MoveItemToSelected = "move-item-to-selected",
  MoveItemToAvailable = "move-item-to-available",
}

export type TodoAction =
  | { type: TodoActionType.MoveItemToSelected; item: TodoItem }
  | { type: TodoActionType.MoveItemToAvailable; item: TodoItem };

export interface TodoContextValue extends TodoState {
  moveItemToSelected: (item: TodoItem) => void;
  moveItemToAvailable: (item: TodoItem) => void;
}
