
// import the hooks
import {useTodos} from "../hooks/todo";



export default function AllTodo() {

  const { todos, loading, error, hasNextPage, nextCursor, refetch } = useTodos();  

  return <div>AllTodo</div>;
}


//
