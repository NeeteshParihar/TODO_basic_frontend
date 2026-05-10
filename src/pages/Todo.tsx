
import AddTodoForm from "../components/AddTodoForm";
import DisplayTodo from "../components/DisplayTodo";

import { useTodos } from "../hooks/todo";

const getToday = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

const getNextDay = (today: Date ) => {
  const  tommarow = new Date( today.getTime() + 24*60*60*1000 ).toISOString();
  return new Date(tommarow);
}

export default function Todo() {

  const today = getToday();
  const tommarow = getNextDay(today);

  const { todos, setTodos, loading, error, hasNextPage, nextCursor, refetch, loadMore } = useTodos({
    startDate: today,
    endDate: tommarow
  });  



  return <div>
    <AddTodoForm todos={todos} setTodos={setTodos}/>
    <DisplayTodo todos={todos} hasNextPage={hasNextPage} loading={loading} onLoadMore={loadMore} />
  </div>;
}
