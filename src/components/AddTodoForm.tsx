import { useState } from "react";
import { Plus, X, CheckCircle2, AlertCircle } from "lucide-react";
import useCreateTodo, {
  type Itodo,
  type IUseCreateTodoReturn,
} from "../hooks/createTodo";

import type { ITodo } from "../types/todo";
import { type SetTodos } from "../hooks/todo";

import DisplayTimeGraph from "./DisplayTimeGraph";

const AddTodoForm = ({
  todos,
  setTodos,
}: {
  setTodos: SetTodos;
  todos: ITodo[];
}) => {
  const [display, setDisplay] = useState(false);
  const [selectedHour, setSelectedHour] = useState<number | null>(0);
  const {
    title,
    setTitle,
    date,
    setDate,
    loading,
    error,
    createTodo,
    success,
    graph,
    setGraph,
  }: IUseCreateTodoReturn = useCreateTodo();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newTodo = await createTodo();
    console.log("inside the create todod");
    if (newTodo) {
      todos.push(newTodo);
      for (let i = todos.length - 2; i >= 0; i--) {
        if (new Date(todos[i].date) < new Date(todos[i + 1].date)) {
          const greater = todos[i + 1];
          todos[i + 1] = todos[i];
          todos[i] = greater;
        }
      }
      setTodos([...todos]);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-6 px-4">
      {/* Conditional Rendering: Show button if display is false, otherwise show form */}

      <DisplayTimeGraph graph={graph} date={new Date(date)} selectedHour={selectedHour} setSelectedHour={setSelectedHour} TimeZone="local"/>

      {!display ? (
        <div className="flex items-center justify-between w-ful">
          <p className="font-medium text-lg text-gray-500">Get started here</p>
          <button
            onClick={() => setDisplay(true)}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer font-medium"
          >
            <Plus size={20} />
            Add Task
          </button>
        </div>
      ) : (
        /* The Task Creation Form */
        <>
          <form
            onSubmit={handleSubmit}
            className={`bg-white border border-gray-200 p-6 rounded-lg shadow-sm animate-in fade-in slide-in-from-top-2 relative transition-opacity duration-200 ${loading ? "opacity-50 pointer-events-none" : ""}`}
          >
            {loading && (
              <div className="absolute top-0 left-0 w-full h-1 bg-gray-100 overflow-hidden rounded-t-lg">
                <div
                  className="h-full bg-black"
                  style={{
                    width: "50%",
                    animation: "indeterminate 1.5s infinite linear",
                  }}
                />
                <style>{`
                @keyframes indeterminate {
                  0% { transform: translateX(-100%); }
                  100% { transform: translateX(200%); }
                }
              `}</style>
              </div>
            )}
            <div className="flex justify-between items-center mb-4">
              {/* Form Header */}
              <h2 className="font-semibold text-lg">New Task</h2>
              <button
                type="button"
                onClick={() => setDisplay(false)}
                className="text-gray-400 hover:text-black"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Input Field: Title */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Title
                </label>
                <input
                  required
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="What needs to be done?"
                  className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
                />
              </div>
              {/* Input Field: Date */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Date
                </label>
                <input
                  required
                  type="datetime-local"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDisplay(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-black"
              >
                Cancel
              </button>
              <button
                disabled={loading}
                type="submit"
                className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold"
              >
                Create Todo
              </button>
            </div>
          </form>

          {/* Task Activity Graph Section */}
        </>
      )}

      {display && error && (
        <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
      )}
      {success != null && (
        <div
          className={`fixed bottom-4 left-1/2 -translate-x-1/2 w-auto p-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium shadow-md z-50 ${
            success
              ? "bg-green-50 text-green-700 border border-green-100"
              : "bg-red-50 text-red-700 border border-red-100"
          }`}
        >
          {success ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{success ? "Success" : "Failed"}</span>
        </div>
      )}
    </div>
  );
};

export default AddTodoForm;
