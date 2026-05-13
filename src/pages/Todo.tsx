import { useState } from "react";
import AddTodoForm from "../components/AddTodoForm";
import DisplayTodo from "../components/DisplayTodo";
import DisplayTimeGraph from "../components/DisplayTimeGraph";

import { useTodos } from "../hooks/todo";
import useCreateTodo from "../hooks/createTodo";

import { useFetchTimeGraph, type IUseFetchTimeGraph } from "../hooks/useFetchTimeGraph";

export default function Todo() {

  const today = new Date();

  const [date, setDate] = useState(today.toISOString().split("T")[0]);
  const [time, setTime] = useState(
    today.toTimeString().split(" ")[0].slice(0, 5),
  );

  const startDate = new Date(date);
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date(startDate);
  endDate.setHours(23, 59, 59, 999);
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
    startDate,
    endDate,
  });

  const {error, graph, isGraphLoading, setGraph}: IUseFetchTimeGraph = useFetchTimeGraph(date);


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
      if (!createTodoHook.graph[hrs].includes(mins))
        createTodoHook.graph[hrs].push(mins);

      createTodoHook.setGraph({ ...createTodoHook.graph });
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <AddTodoForm
       date={date}
       setDate={setDate}
       time={time}
       setTime={setTime}
       todos={todos}
       setTodos={setTodos}
       graph={graph}
       setGraph={setGraph}
      />

      <DisplayTimeGraph
        graph={createTodoHook.graph}
        date={createTodoHook.date}       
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
