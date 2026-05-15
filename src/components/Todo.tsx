import type { ITodo } from "../types/todo";

import { deleteTodoService } from "../services/todo";
import { Pencil, Trash2 } from "lucide-react";
import { useContext, useState } from "react";

// import the contexts
import { AllTodoPageContext } from "../context/AllTodoPageContext";
import { TodoPageContext } from "../context/TodoPageContext";

interface TodoParams extends ITodo {
  displayOption: "time" | "date";
}

const Todo = ({
  _id,
  user,
  title,
  isCompleted,
  date,
  displayOption,
}: TodoParams) => {
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const { todos, setTodos } =
    useContext(TodoPageContext) || useContext(AllTodoPageContext) || {}
  const { graph, setGraph } = useContext(TodoPageContext) || {};

  console.log("the graph is : ", graph);

  const handleDelete = async () => {
    setProcessing(true);
    setError(null);
    try {
      const res = await deleteTodoService(_id);
      if (!res.success) throw new Error("Error Deleting the Todo!");
      //  update the todo
      setTodos(todos.filter((todo) => todo._id !== _id));

      //  the graph stores time in utc we stores date and time equivalent to utc we just convert it into local when neeeded
      const hrs = new Date(date).getUTCHours();
      const mins = new Date(date).getUTCMinutes();

      if (graph && setGraph) {
        const newGraph = { ...graph };
        if (newGraph[hrs])
          newGraph[hrs] = newGraph[hrs].filter((min: number) => min !== mins);
        if (newGraph[hrs] && newGraph[hrs].length == 0) delete newGraph[hrs];

        setGraph(newGraph);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className={`flex items-center justify-between gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 transition-all group ${
      processing ? "opacity-50 pointer-events-none bg-gray-50" : ""
    }`}>

      
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={isCompleted}
          readOnly
          className="w-5 h-5 accent-black"
        />
        <div>
          <h3
            className={`font-medium ${isCompleted ? "line-through text-gray-400" : "text-gray-900"}`}
          >
            {title}
          </h3>
          <p className="text-xs text-gray-500">
            {displayOption === "time"
              ? new Date(date).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : new Date(date).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
          title="Edit task"
        >
          <Pencil size={18} />
        </button>
        <button
          onClick={handleDelete}
          disabled={processing}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50"
          title="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default Todo;
