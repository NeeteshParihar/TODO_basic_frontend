
// import compomemts
import TodoFilter from "../components/TodoFilter";
import DisplayTodo from "../components/DisplayTodo";


// import the hooks
import {useTodos} from "../hooks/todo";



export default function AllTodo() {

  const { todos, loading, error, hasNextPage, nextCursor, refetch, loadMore } = useTodos();  

  

  return <div className="my-5">
    <TodoFilter nextCursor={nextCursor} hasNextPage={hasNextPage} refetch={refetch}/>
    <DisplayTodo todos={todos} hasNextPage={hasNextPage} loading={loading} onLoadMore={loadMore} />
  </div>;
}


//
