import { useState } from "react";
import { Plus, X } from "lucide-react";

interface TodoInputsProps {
  title: string;
  setTitle: (title: string) => void;
  date: string;
  setDate: (date: string) => void;
  time: string;
  setTime: (time: string) => void;
  loading: boolean;
  error: string | null;
  handleSubmit: (e: React.FormEvent) => void;
}

const TodoInputs = ({
  title,
  setTitle,
  date,
  setDate,
  time,
  setTime,
  loading,
  error,
  handleSubmit,
}: TodoInputsProps) => {
  const [display, setDisplay] = useState(false);
  return (
    <>
      <div className={`flex items-center justify-between w-full transition-all duration-300 ${display ? "opacity-0 h-0 overflow-hidden pointer-events-none" : "opacity-100"}`}>
        <p className="font-medium text-lg text-gray-500">Get started here</p>
        <button
          onClick={() => setDisplay(true)}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer font-medium"
        >
          <Plus size={20} />
          Add Task
        </button>
      </div>

      <div className={`transition-all duration-300 origin-top ${display ? "opacity-100 scale-100" : "opacity-0 scale-95 h-0 overflow-hidden pointer-events-none"}`}>
        <form
          onSubmit={handleSubmit}
          className={`bg-white border border-gray-200 p-6 rounded-lg shadow-sm relative transition-opacity duration-200 ${loading ? "opacity-50 pointer-events-none" : ""}`}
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
              {/* Input Field: Date */}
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
              {/* Input Field: Time */}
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
      </div>
      {display && error && (
        <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
      )}
    </>
  );
};

export default TodoInputs;
