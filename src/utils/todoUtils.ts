import type { ITodo } from "../types/todo";

/**
 * Re-inserts an updated todo into the list after a date change,
 * maintaining descending date order. Used by both page contexts.
 */
export const reorderTodos = (todos: ITodo[], updatedTodo: ITodo): ITodo[] => {
  const withoutOld = todos.filter((t) => t._id !== updatedTodo._id);
  withoutOld.push(updatedTodo);
  for (let i = withoutOld.length - 2; i >= 0; i--) {
    if (new Date(withoutOld[i].date) < new Date(withoutOld[i + 1].date)) {
      const temp = withoutOld[i];
      withoutOld[i] = withoutOld[i + 1];
      withoutOld[i + 1] = temp;
    }
  }
  return withoutOld;
};

/** Returns "YYYY-MM-DD" from an ISO date string, ignoring time. */
export const getDateKey = (dateStr: string): string => {
  const d = new Date(dateStr);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/** Formats "YYYY-MM-DD" into a human-readable heading e.g. "Wednesday, 7 May 2026" */
export const formatHeading = (dateKey: string): string => {
  const [year, month, day] = dateKey.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
