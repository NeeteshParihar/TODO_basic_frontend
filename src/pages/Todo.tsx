import { useState } from "react";
import AddTodoForm from "../components/AddTodoForm";
import DisplayTodo from "../components/DisplayTodo";
import DisplayTimeGraph from "../components/DisplayTimeGraph";

import { useTodos } from "../hooks/todo";
import useCreateTodo from "../hooks/createTodo";

const getToday = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

const getNextDay = (today: Date) => {
  const tommarow = new Date(
    today.getTime() + 24 * 60 * 60 * 1000,
  ).toISOString();
  return new Date(tommarow);
};

export default function Todo() {
  
  const today = getToday();
  const tommarow = getNextDay(today);

  const {
    todos,
    setTodos,
    loading: todosLoading,
    error: todosError,
    hasNextPage,
    nextCursor,
    refetch,
    loadMore,
  } = useTodos({
    startDate: today,
    endDate: tommarow,
  });

  const createTodoHook = useCreateTodo();
  const [selectedHour, setSelectedHour] = useState<number>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newTodo = await createTodoHook.createTodo();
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

      const newTodoDate = newTodo.date;
      const hrs = new Date(newTodoDate).getUTCHours();
      const mins = new Date(newTodoDate).getUTCMinutes();

      if (!createTodoHook.graph[hrs]) createTodoHook.graph[hrs] = [];
      if (!createTodoHook.graph[hrs].includes(mins)) createTodoHook.graph[hrs].push(mins);

      createTodoHook.setGraph({ ...createTodoHook.graph });
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <AddTodoForm 
        createTodoHook={createTodoHook}
        handleSubmit={handleSubmit}
      />
      
      <DisplayTimeGraph 
        graph={createTodoHook.graph} 
        date={createTodoHook.date} 
        selectedHour={selectedHour} 
        setSelectedHour={setSelectedHour} 
        TimeZone="local" 
        isLoading={createTodoHook.isGraphLoading}
      />

      <DisplayTodo
        todos={todos}
        hasNextPage={hasNextPage}
        loading={todosLoading}
        onLoadMore={loadMore}
      />
    </div>
  );
}
