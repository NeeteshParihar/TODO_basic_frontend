import { useEffect, useRef, useState } from "react";
import AddTodoForm from "../components/AddTodoForm";
import DisplayTodo from "../components/DisplayTodo";
import DisplayTimeGraph from "../components/DisplayTimeGraph";

import { useTodos } from "../hooks/todo";

import { useFetchTimeGraph, type IUseFetchTimeGraph } from "../hooks/useFetchTimeGraph";

export default function Todo() {

  const today = new Date();
  const [date, setDate] = useState(today.toISOString().split("T")[0]);
  const [time, setTime] = useState(
    today.toTimeString().split(" ")[0].slice(0, 5),
  );

  const startDate = new Date(date);
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date(date);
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

  const fetchId = useRef<any>(null);

  useEffect(( ) => {

    if( fetchId.current ) clearTimeout(fetchId.current);
    setTimeout( () =>{
      setTodos([]);
        refetch({
          startDate: startDate,
          endDate: endDate
        })
    }, 500)

  }, [date])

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
        graph={graph}
        date={date}       
        TimeZone="local"
        isLoading={isGraphLoading}
        error={error}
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
