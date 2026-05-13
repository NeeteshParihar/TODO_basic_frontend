import { CheckCircle2, AlertCircle } from "lucide-react";
import { type IUseCreateTodoReturn } from "../hooks/createTodo";
import TodoInputs from "./TodoInputs";

const AddTodoForm = ({
  createTodoHook,
  handleSubmit,
}: {
  createTodoHook: IUseCreateTodoReturn;
  handleSubmit: (e: React.FormEvent) => void;
}) => {
  const {
    title,
    setTitle,
    date,
    setDate,
    time,
    setTime,
    loading,
    error,
    success,
  } = createTodoHook;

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
