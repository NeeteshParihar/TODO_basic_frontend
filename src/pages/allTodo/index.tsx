import { AllTodoPageProvider } from "../../context/AllTodoPageContext";
import TodoFilter from "./TodoFilter";
import TodoList from "../../components/todo/TodoList";

export default function AllTodo() {
  return (
    <AllTodoPageProvider>
      <div className="my-5">
        <TodoFilter />
        <TodoList />
      </div>
    </AllTodoPageProvider>
  );
}
