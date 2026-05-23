import { TodoPageProvider } from "../../context/TodoPageContext";
import AddTodoForm from "./AddTodoForm";
import TodoList from "../../components/todo/TodoList";
import DisplayTimeGraph from "./DisplayTimeGraph";
import DisplayStatusFilter from "./DisplayStatusFilter";

export default function TodoPage() {
  return (
    <TodoPageProvider>
      <div className="space-y-8 pb-12">
        <AddTodoForm />
        <DisplayTimeGraph />
        <DisplayStatusFilter />
        <TodoList />
      </div>
    </TodoPageProvider>
  );
}
