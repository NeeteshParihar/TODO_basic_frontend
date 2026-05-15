import { UpdateTodoContextProvider } from "../context/UpdateTodoContext";
import type { ITodo } from "../types/todo";
import DisplayTimeGraphInUpdate from "./DisplayTimeGraphInUpdate";

const UpdateTodo = ({
  originalTodo,
  setEditMode,
}: {
  originalTodo: ITodo;
  setEditMode: (value: boolean) => void;
}) => {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-white/80 backdrop-blur-sm">
      <UpdateTodoContextProvider originalTodo={originalTodo}>
        <DisplayTimeGraphInUpdate />
      </UpdateTodoContextProvider>
    </div>
  );
};  

export default UpdateTodo;
