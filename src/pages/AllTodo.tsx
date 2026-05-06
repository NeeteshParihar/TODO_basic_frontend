
// import compomemts
import TodoFilter from "../components/TodoFilter";


// import the hooks
import {useTodos} from "../hooks/todo";



export default function AllTodo() {

  const { todos, loading, error, hasNextPage, nextCursor, refetch } = useTodos();  

  // console the hook values
  console.log(hasNextPage);
  console.log(todos)

  return <div>
    <TodoFilter nextCursor={nextCursor} hasNextPage={hasNextPage} refetch={refetch}/>
  </div>;
}


//
