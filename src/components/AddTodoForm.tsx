import { useCallback, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { createTodo } from "../services/todo";

import TodoInputs from "./TodoInputs";

// custom hook
import useLocalStorage from "../hooks/useLocalStorage";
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
  setGraph
  
}: AddTodoFormProps) => {

 const [title, setTitle] = useLocalStorage("title", ""); 
 const [loading, setLoading] = useState<boolean>(false);
 const [error, setError] = useState<string | null>(null);
 const [success, setSuccess] = useState<boolean | null>(null);

 const handleSubmit = useCallback( async () => {

   setLoading(true);
   setError(null);
  try{
    const res = await createTodo({title, date, time});
    if (!res.success) throw new Error("Network response not ok");

    const newTodo = res.data.todo;

    console.log("new Todo created", newTodo)

    setSuccess(true);
  }catch(err: any){
    console.log("error creating todo", err);
    setError(err?.response?.data?.message || "Failed to create todo");
    setSuccess(false);
  }finally{
    setLoading(false);
  }

 }, [title, date, time]);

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
