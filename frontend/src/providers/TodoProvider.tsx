import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from "react";

import { initialItems } from "../data/todo";
import type { TodoItem, TodoState } from "../types/todo";

interface TodoContextValue extends TodoState {
  setItems: Dispatch<SetStateAction<TodoItem[]>>;
  setSelectedItems: Dispatch<SetStateAction<Record<string, number>>>;
}

const TodoContext = createContext<TodoContextValue | null>(null);

export const TodoProvider = ({ children }: PropsWithChildren) => {
  const [items, setItems] = useState<TodoItem[]>(initialItems);
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>(
    {},
  );

  return (
    <TodoContext.Provider
      value={{ items, selectedItems, setItems, setSelectedItems }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export const useTodo = (): TodoContextValue => {
  const context = useContext(TodoContext);
  if (context === null) {
    throw new Error("useTodo must be used within a TodoProvider");
  }
  return context;
}
