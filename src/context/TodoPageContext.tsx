import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useTodos } from "../hooks/todo";
import { useFetchTimeGraph } from "../hooks/useFetchTimeGraph";
import { deleteTodoService } from "../services/todo";

import type { ITodo, ItodoParams, TimeGraph } from "../types/todo";

// ─── Shape ───────────────────────────────────────────────────────────────────

interface TodoPageContextValue {
  // date / time selected in the form
  date: string;
  setDate: React.Dispatch<React.SetStateAction<string>>;
  time: string;
  setTime: React.Dispatch<React.SetStateAction<string>>;

  // todos list
  todos: ITodo[];
  setTodos: React.Dispatch<React.SetStateAction<ITodo[]>>;
  todosLoading: boolean;
  todosError: string | null;
  hasNextPage: boolean;
  nextCursor: string | null;
  refetch: (params?: ItodoParams) => void;
  loadMore: () => void;

  // time-graph
  graph: TimeGraph;
  setGraph: React.Dispatch<React.SetStateAction<TimeGraph>>;
  isGraphLoading: boolean;
  graphError: string | null;

  // actions
  handleDelete: (id: string, todoDate: string) => Promise<void>;
}

// ─── Context ─────────────────────────────────────────────────────────────────

export const TodoPageContext = createContext<TodoPageContextValue | null>(null);
// ─── Provider ────────────────────────────────────────────────────────────────

export const TodoPageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const today = new Date();
  const [date, setDate] = useState(today.toLocaleDateString("en-CA")); // it give the date in the format: YYYY:MM:DD
  const [time, setTime] = useState(
    today.toTimeString().split(" ")[0].slice(0, 5),
  );

  const [year, month, day] = date.split("-").map(Number);
  const startDate = new Date(year, month - 1, day, 0, 0, 0, 0);
  const endDate = new Date(year, month - 1, day, 23, 59, 59, 999);

  const {
    todos,
    setTodos,
    loading: todosLoading,
    error: todosError,
    hasNextPage,
    nextCursor,
    refetch,
    loadMore,
  } = useTodos({ startDate, endDate });

  const {
    error: graphError,
    graph,
    isGraphLoading,
    setGraph,
  } = useFetchTimeGraph(date);

  const fetchId = useRef<any>(null);

  const handleDelete = async (id: string, todoDate: string) => {
    try {
      const res = await deleteTodoService(id);
      if (!res.success) throw new Error("Error Deleting the Todo!");

      // Update todos list
      setTodos((prev) => prev.filter((todo) => todo._id !== id));

      // Update graph
      const dateObj = new Date(todoDate);
      const hrs = dateObj.getUTCHours();
      const mins = dateObj.getUTCMinutes();

      const newGraph = { ...graph };
      if (newGraph[hrs]) {
        newGraph[hrs] = newGraph[hrs].filter((min: number) => min !== mins);
        if (newGraph[hrs].length === 0) {
          delete newGraph[hrs];
        }
        setGraph(newGraph);
      }
    } catch (error) {
      console.error("Delete Error:", error);
      throw error;
    }
  };

  useEffect(() => {
    if (fetchId.current) clearTimeout(fetchId.current);
    fetchId.current = setTimeout(() => {
      setTodos([]);
      refetch({ startDate, endDate });
    }, 500);
  }, [date]);

  return (
    <TodoPageContext.Provider
      value={{
        date,
        setDate,
        time,
        setTime,
        todos,
        setTodos,
        todosLoading,
        todosError,
        hasNextPage,
        nextCursor,
        refetch,
        loadMore,
        graph,
        setGraph,
        isGraphLoading,
        graphError,
        handleDelete,
      }}
    >
      {children}
    </TodoPageContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useTodoPage = (): TodoPageContextValue => {
  const ctx = useContext(TodoPageContext);
  if (!ctx)
    throw new Error("useTodoPage must be used inside <TodoPageProvider>");
  return ctx;
};
