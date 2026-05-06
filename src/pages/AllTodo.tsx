
// import compomemts
import TodoFilter from "../components/TodoFilter";
import DisplayTodo from "../components/DisplayTodo";


// import the hooks
import {useTodos} from "../hooks/todo";



export default function AllTodo() {

  const { todos, loading, error, hasNextPage, nextCursor, refetch } = useTodos();  

  // console the hook values
  console.log(hasNextPage);
  console.log(todos)

  return <div className="my-5">
    <TodoFilter nextCursor={nextCursor} hasNextPage={hasNextPage} refetch={refetch}/>
    <DisplayTodo todos={todos}/>
  </div>;
}


//
