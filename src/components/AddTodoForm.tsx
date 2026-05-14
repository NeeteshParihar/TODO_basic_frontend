import { CheckCircle2, AlertCircle } from "lucide-react";
import TodoInputs from "./TodoInputs";
import useCreateTodo from "../hooks/useCreateTodo";
import type { ITodo, TimeGraph } from "../types/todo";

interface AddTodoFormProps {
  todos: ITodo[];
  setTodos: React.Dispatch<React.SetStateAction<ITodo[]>>;
  date: string;
  setDate: React.Dispatch<React.SetStateAction<string>>;
  time: string;
  setTime: React.Dispatch<React.SetStateAction<string>>;
  graph: TimeGraph;
  setGraph: React.Dispatch<React.SetStateAction<TimeGraph>>;
}

const AddTodoForm = ({
  date,
  setDate,
  time,
  setTime,
  todos,
  setTodos,
  graph,
  setGraph,
}: AddTodoFormProps) => {
  
  const { title, setTitle, loading, error, success, handleSubmit } = useCreateTodo({
    date,
    time,
    todos,
    setTodos,
    graph,
    setGraph,
  });

  return (
    <div className="w-full max-w-4xl mx-auto mt-6 px-4">
      <TodoInputs
        title={title}
        setTitle={setTitle}
        date={date}
        setDate={setDate}
        time={time}
        setTime={setTime}
        loading={loading}
        error={error}
        handleSubmit={handleSubmit}
      />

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
