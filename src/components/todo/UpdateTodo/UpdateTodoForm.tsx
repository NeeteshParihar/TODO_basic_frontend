import { useState } from "react";
import { useUpdateTodo } from "../../../context/UpdateTodoContext";
import type { ITodo } from "../../../types/todo";
import LoadingBar from "../../ui/LoadingBar";
import StatusBadge from "../../ui/StatusBadge";
import { getApiError } from "../../../utils/apiError";

const UpdateTodoForm = ({
  originalTodo,
  setEditMode,
}: {
  originalTodo: ITodo;
  setEditMode: (value: boolean) => void;
}) => {
  const {
    title,
    setTitle,
    date,
    setDate,
    time,
    setTime,
    isCompleted,
    setIsCompleted,
    handleUpdate,
  } = useUpdateTodo();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean | null>(null);

  const temp = {
    ...originalTodo,
    title: title.trim(),
    date: new Date(`${date}:${time}`).toISOString(),
    isCompleted,
  };
  const isTodoChanged = JSON.stringify(temp) !== JSON.stringify(originalTodo);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const updatesInTodo: {
        title?: string;
        date?: string;
        time?: string;
        isCompleted?: boolean;
      } = {};

      if (title !== originalTodo.title) updatesInTodo.title = title;
      if (isCompleted !== originalTodo.isCompleted)
        updatesInTodo.isCompleted = isCompleted;
      if (
        new Date(originalTodo.date).toISOString() !==
        new Date(`${date}:${time}`).toISOString()
      ) {
        updatesInTodo.date = date;
        updatesInTodo.time = time;
      }

      await handleUpdate(updatesInTodo, originalTodo);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(null);
        setEditMode(false);
      }, 1500);
    } catch (err: any) {
      setError(getApiError(err));
      setSuccess(false);
      setTimeout(() => setSuccess(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form
        onSubmit={onSubmit}
        className={`bg-white border border-gray-200 p-6 rounded-lg shadow-sm relative transition-opacity duration-200 ${
          loading ? "opacity-50 pointer-events-none" : ""
        }`}
      >
        {loading && <LoadingBar />}

        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg">Update Task</h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Title</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Date</label>
              <input
                required
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Time</label>
              <input
                required
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="isCompleted"
              checked={isCompleted}
              onChange={(e) => setIsCompleted(e.target.checked)}
              className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
            />
            <label htmlFor="isCompleted" className="text-sm font-medium text-gray-700">
              Mark as completed
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setEditMode(false)}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-black"
          >
            Cancel
          </button>
          <button
            disabled={loading || !isTodoChanged}
            type="submit"
            className={`bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold ${
              !isTodoChanged ? "bg-black/80 cursor-not-allowed" : ""
            }`}
          >
            {isTodoChanged ? "Save Changes" : "Make change first"}
          </button>
        </div>
      </form>

      {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
      {success !== null && (
        <StatusBadge success={success} successMsg="Update Success" failMsg="Update Failed" />
      )}
    </>
  );
};

export default UpdateTodoForm;
