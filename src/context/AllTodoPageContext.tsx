import { createContext, useContext } from "react";
import { useTodos } from "../hooks/todo";
import type { ITodo, ItodoParams } from "../types/todo";

// ─── Shape ───────────────────────────────────────────────────────────────────

interface AllTodoPageContextValue {
  todos: ITodo[];
  setTodos: React.Dispatch<React.SetStateAction<ITodo[]>>;
  todosLoading: boolean;
  todosError: string | null;
  hasNextPage: boolean;
  nextCursor: string | null;
  refetch: (params?: ItodoParams) => void;
  loadMore: () => void;
}

// ─── Context ─────────────────────────────────────────────────────────────────

export const AllTodoPageContext = createContext<AllTodoPageContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────────────────────

export const AllTodoPageProvider = ({ children }: { children: React.ReactNode }) => {

  const { todos,setTodos, loading: todosLoading,
    error: todosError,hasNextPage, nextCursor, refetch, loadMore } = useTodos();

  return (
    <AllTodoPageContext.Provider
      value={{ todos,setTodos, todosLoading, todosError, hasNextPage, nextCursor, refetch, loadMore }}
    >
      {children}
    </AllTodoPageContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useAllTodoPage = (): AllTodoPageContextValue => {
  const ctx = useContext(AllTodoPageContext);
  if (!ctx) throw new Error("useAllTodoPage must be used inside <AllTodoPageProvider>");
  return ctx;
};


