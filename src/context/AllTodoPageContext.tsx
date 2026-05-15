import { createContext, useContext } from "react";
import { useTodos } from "../hooks/todo";
import { deleteTodoService } from "../services/todo";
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
  handleDelete: (id: string, date?: string) => Promise<void>;
}

// ─── Context ─────────────────────────────────────────────────────────────────

export const AllTodoPageContext = createContext<AllTodoPageContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────────────────────

export const AllTodoPageProvider = ({ children }: { children: React.ReactNode }) => {

  const { todos,setTodos, loading: todosLoading,
    error: todosError,hasNextPage, nextCursor, refetch, loadMore } = useTodos();

  const handleDelete = async (id: string, _date?: string) => {
    try {
      const res = await deleteTodoService(id);
      if (!res.success) throw new Error("Error Deleting the Todo!");
      setTodos((prev) => prev.filter((todo) => todo._id !== id));      
    } catch (error) {
      console.error("Delete Error:", error);
      throw error;
    }
  };

  return (
    <AllTodoPageContext.Provider
      value={{ todos,setTodos, todosLoading, todosError, hasNextPage, nextCursor, refetch, loadMore, handleDelete }}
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


