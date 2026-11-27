import { TodoActionType, type TodoAction, type TodoState } from "../types/todo";

export const todoReducer = (
  state: TodoState,
  action: TodoAction,
): TodoState => {
  if (action.type === TodoActionType.MoveItemToSelected) {
    const item = state.items.find(({ name }) => name === action.item.name);
    if (!item) return state;

    return {
      items: state.items.filter(({ name }) => name !== action.item.name),
      selectedItems: {
        ...state.selectedItems,
        [action.item.type]: [
          ...(state.selectedItems[action.item.type] ?? []),
          item,
        ],
      },
    };
  }

  const selectedItems = state.selectedItems[action.item.type] ?? [];
  const item = selectedItems.find(({ name }) => name === action.item.name);
  if (!item) return state;

  return {
    items: [...state.items, item],
    selectedItems: {
      ...state.selectedItems,
      [action.item.type]: selectedItems.filter(
        ({ name }) => name !== action.item.name,
      ),
    },
  };
};
