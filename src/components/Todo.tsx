import type { ITodo } from "../types/todo";

interface TodoParams extends ITodo {
  displayOption: "time" | "date"
}


const Todo = ({ 
  _id, 
  user, 
  title, 
  isCompleted, 
  date, 
  displayOption
}: TodoParams) => {


  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-4">
        <input type="checkbox" checked={isCompleted} readOnly className="w-5 h-5 accent-black" />
        <div>
          <h3 className={`font-medium ${isCompleted ? "line-through text-gray-400" : "text-gray-900"}`}>{title}</h3>
          <p className="text-xs text-gray-500">
            {displayOption === "time"
              ? new Date(date).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : new Date(date).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Todo;