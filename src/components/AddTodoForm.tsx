import { useState } from "react";
import { Plus, X, CheckCircle2, AlertCircle } from "lucide-react";
import useCreateTodo, {
  type Itodo,
  type IUseCreateTodoReturn,
} from "../hooks/createTodo";

import type { ITodo } from "../types/todo";
import { type SetTodos } from "../hooks/todo";

import TodoInputs from "./TodoInputs";
import DisplayTimeGraph from "./DisplayTimeGraph";

const AddTodoForm = ({
  todos,
  setTodos,
}: {
  setTodos: SetTodos;
  todos: ITodo[];
}) => {
  const [selectedHour, setSelectedHour] = useState<number>(0);
  const {
    title,
    setTitle,
    date,
    setDate,
    time,
    setTime,
    loading,
    error,
    createTodo,
    success,
    graph,
    setGraph,
    isGraphLoading,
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

    const newTodoDate = newTodo?.date;
    const hrs = new Date(newTodoDate as string).getUTCHours();
    const mins = new Date( newTodoDate as string ).getUTCMinutes();    

     if( !graph[hrs]) graph[hrs] = [];
     if( !graph[hrs].includes(mins)) graph[hrs].push(mins);


     setGraph({...graph});
    
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-6 px-4">
      {/* Conditional Rendering: Show button if display is false, otherwise show form */}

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

      <DisplayTimeGraph
        graph={graph}
        date={date}
        selectedHour={selectedHour}
        setSelectedHour={setSelectedHour}
        TimeZone="local"
        isLoading={isGraphLoading}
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
