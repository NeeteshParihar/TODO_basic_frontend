import { useTodoPage } from "../../context/TodoPageContext";
import useCreateTodo from "../../hooks/useCreateTodo";
import LoadingBar from "../../components/ui/LoadingBar";
import StatusBadge from "../../components/ui/StatusBadge";

/**
 * Add-todo form for the Todo (day view) page.
 * Merged from AddTodoForm.tsx (wrapper) + TodoInputs.tsx (logic+UI).
 */
const AddTodoForm = () => {
  const {
    date,
    setDate,
    time,
    setTime,
    todos,
    setTodos,
    graph,
    setGraph,
    todoStatusRef,
  } = useTodoPage();

  const { title, setTitle, loading, error, success, handleSubmit } = useCreateTodo({
    date,
    time,
    todos,
    setTodos,
    graph,
    setGraph,
    todoStatusRef,
  });

  return (
    <div className="w-full max-w-4xl mx-auto mt-6 px-4">
      <div className="transition-all duration-300 origin-top opacity-100 scale-100">
        <form
          onSubmit={handleSubmit}
          className={`bg-white border border-gray-200 p-6 rounded-lg shadow-sm relative transition-opacity duration-200 ${
            loading ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          {loading && <LoadingBar />}

          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">New Task</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            <div className="flex gap-4">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-sm font-medium text-gray-700">Date</label>
                <input
                  required
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
                />
              </div>
              <div className="flex flex-col gap-1 flex-1">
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
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              disabled={loading}
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold"
            >
              Create Todo
            </button>
          </div>
        </form>
      </div>

      {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
      {success !== null && (
        <StatusBadge success={success} successMsg="Todo Created!" failMsg="Failed" />
      )}
    </div>
  );
};

export default AddTodoForm;
