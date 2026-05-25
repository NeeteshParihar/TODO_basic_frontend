import { useEffect, useRef, useContext } from "react";
import { TodoPageContext } from "../../context/TodoPageContext";
import { AllTodoPageContext } from "../../context/AllTodoPageContext";
import { getDateKey, formatHeading } from "../../utils/todoUtils";
import TodoItem from "./TodoItem";
import type { ITodo } from "../../types/todo";

const TodoList = () => {

  const todoPageCtx = useContext(TodoPageContext);
  const allTodoPageCtx = useContext(AllTodoPageContext);
  const ctx = todoPageCtx || allTodoPageCtx;

  if (!ctx) {
    throw new Error(
      "TodoList must be used within either TodoPageProvider or AllTodoPageProvider",
    );
  }

  const todos = ctx.todos;
  const hasNextPage = ctx.hasNextPage;
  const loading = ctx.todosLoading;
  const error = ctx.todosError;
  const onLoadMore = ctx.loadMore;

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !loading && !error) {
          onLoadMore();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, loading, onLoadMore]);

  console.log("inside the todoList");
  console.log(ctx.todosError);
  console.log(todos.length);

  if (todos.length === 0 && !loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <p className="text-lg font-medium">No todos found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  const grouped = todos.reduce<Record<string, ITodo[]>>((acc, todo) => {
    const key = getDateKey(todo.date);
    if (!acc[key]) acc[key] = [];
    acc[key].push(todo);
    return acc;
  }, {});

  const sortedKeys = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto mt-4 px-4">
      {sortedKeys.map((dateKey) => (
        <section key={dateKey}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2 px-1">
            {formatHeading(dateKey)}
          </h2>
          <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
            {grouped[dateKey].map((todo) => (
              <TodoItem key={todo._id} {...todo} displayOption="time" />
            ))}
          </div>
        </section>
      ))}

      {
        !error? <div ref={sentinelRef} className="h-1" aria-hidden="true" /> : <div>
          {error}
        </div>
      }

      {loading && (
        <div className="flex justify-center py-6">
          <div className="w-6 h-6 border-2 border-gray-300 border-t-black rounded-full animate-spin" />
        </div>
      )}

      {!hasNextPage && todos.length > 0 && (
        <p className="text-center text-xs text-gray-400 pb-8">
          You've reached the end
        </p>
      )}
    </div>
  );
};

export default TodoList;
