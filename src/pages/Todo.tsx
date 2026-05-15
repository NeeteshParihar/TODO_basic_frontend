import { TodoPageProvider } from "../context/TodoPageContext";
import AddTodoForm from "../components/AddTodoForm";
import DisplayTodo from "../components/DisplayTodo";
import DisplayTimeGraph from "../components/DisplayTimeGraph";

export default function Todo() {
  return (
    <TodoPageProvider>
      <div className="space-y-8 pb-12">
        <AddTodoForm />
        <DisplayTimeGraph />
        <DisplayTodo />
      </div>
    </TodoPageProvider>
  );
}
