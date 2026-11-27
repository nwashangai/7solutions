import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useReducer,
  type PropsWithChildren,
} from "react";

import { initialItems } from "../data/todo";
import { todoReducer } from "../reducers/todoReducer";
import {
  TodoActionType,
  type TodoContextValue,
  type TodoItem,
} from "../types/todo";

const ITEM_AUTO_RETURN_DELAY_MS = 5000;

const clearItemReturnTimer = (
  timers: Map<string, number>,
  itemName: string,
) => {
  const timer = timers.get(itemName);
  if (timer === undefined) return;

  window.clearTimeout(timer);
  timers.delete(itemName);
};

const clearItemReturnTimers = (timers: Map<string, number>) => {
  timers.forEach((timer) => window.clearTimeout(timer));
  timers.clear();
};

const TodoContext = createContext<TodoContextValue | null>(null);

export const TodoProvider = ({ children }: PropsWithChildren) => {
  const timers = useRef(new Map<string, number>());
  const [state, dispatch] = useReducer(todoReducer, {
    items: initialItems,
    selectedItems: {},
  });

  useEffect(() => {
    const handlePageHide = (event: PageTransitionEvent) => {
      if (!event.persisted) {
        clearItemReturnTimers(timers.current);
      }
    };

    window.addEventListener("pagehide", handlePageHide);
    return () => {
      window.removeEventListener("pagehide", handlePageHide);
      clearItemReturnTimers(timers.current);
    };
  }, []);

  const moveItemToSelected = useCallback((item: TodoItem) => {
    clearItemReturnTimer(timers.current, item.name);
    dispatch({
      type: TodoActionType.MoveItemToSelected,
      item,
    });

    const timer = window.setTimeout(() => {
      if (timers.current.get(item.name) !== timer) return;

      timers.current.delete(item.name);
      dispatch({
        type: TodoActionType.MoveItemToAvailable,
        item,
      });
    }, ITEM_AUTO_RETURN_DELAY_MS);

    timers.current.set(item.name, timer);
  }, []);

  const moveItemToAvailable = useCallback((item: TodoItem) => {
    clearItemReturnTimer(timers.current, item.name);
    dispatch({ type: TodoActionType.MoveItemToAvailable, item });
  }, []);

  return (
    <TodoContext.Provider
      value={{
        ...state,
        moveItemToSelected,
        moveItemToAvailable,
      }}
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
