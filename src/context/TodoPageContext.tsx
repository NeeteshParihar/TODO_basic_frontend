import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useTodos } from "../hooks/todo";
import { useFetchTimeGraph } from "../hooks/useFetchTimeGraph";
import useCreateTodo from "../hooks/useCreateTodo";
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

  // form state
  title: string;
  setTitle: (value: string) => void;
  createLoading: boolean;
  createError: string | null;
  createSuccess: boolean | null;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

// ─── Context ─────────────────────────────────────────────────────────────────

export const TodoPageContext = createContext<TodoPageContextValue | null>(null);
// ─── Provider ────────────────────────────────────────────────────────────────


export const TodoPageProvider = ({ children }: { children: React.ReactNode }) => {
  
  const today = new Date();
  const [date, setDate] = useState(today.toLocaleDateString('en-CA')); // it give the date in the format: YYYY:MM:DD
  const [time, setTime] = useState(today.toTimeString().split(" ")[0].slice(0, 5));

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

  const {
    title,
    setTitle,
    loading: createLoading,
    error: createError,
    success: createSuccess,
    handleSubmit,
  } = useCreateTodo({
    date,
    time,
    todos,
    setTodos,
    graph,
    setGraph,
  });

  const fetchId = useRef<any>(null);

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
        title,
        setTitle,
        createLoading,
        createError,
        createSuccess,
        handleSubmit,
      }}
    >
      {children}
    </TodoPageContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useTodoPage = (): TodoPageContextValue => {
  const ctx = useContext(TodoPageContext);
  if (!ctx) throw new Error("useTodoPage must be used inside <TodoPageProvider>");
  return ctx;
};
