import { UpdateTodoContextProvider } from "../context/updateTodoContext";
import type { ITodo } from "../types/todo";
import DisplayTimeGraph from "./DisplayTimeGraph";

const UpdateTodo = (originalTodo: ITodo) => {
  return (
    <UpdateTodoContextProvider originalTodo={originalTodo}>
      <DisplayTimeGraph />
    </UpdateTodoContextProvider>
  );
};

