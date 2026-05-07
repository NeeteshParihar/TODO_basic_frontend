
import { useState } from "react";
import { Plus, X } from "lucide-react";

import type { ITodo  } from "../types/todo";

// import the api 
import { createTodo } from "../services/todo";


const AddTodoForm = () => {
  // State to toggle between the "Add Task" button and the actual form
  const [display, setDisplay] = useState(false);
  // Form field states
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const [error, setError] = useState(null) ;
  const [loading, setLoading] = useState(false);

  // Logic to handle form submission and reset state
  const handleSubmit = async(e: React.FormEvent) => {

    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
        const response: ITodo = await createTodo({ title, date });
        console.log(response);
        console.log(title,date);
        console.log("no error ");
        
    } catch (error) {
        setError(error.response.data.message);
       console.log("got error while creating todo")
       console.log(error.response.data.message);
    }finally{
        setLoading(false);
    }
   
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-6 px-4">
      {/* Conditional Rendering: Show button if display is false, otherwise show form */}
      {!display ? (
      <div className="flex items-center justify-between w-ful">
        <p className="font-medium text-lg text-gray-500">
            Get started here
        </p>
          <button
          onClick={() => setDisplay(true)}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer font-medium"
        >
          <Plus size={20} />
          Add Task
        </button>
      </div>
      ) : (
        /* The Task Creation Form */
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm animate-in fade-in slide-in-from-top-2"
        >
          <div className="flex justify-between items-center mb-4">
            {/* Form Header */}
            <h2 className="font-semibold text-lg">New Task</h2>
            <button type="button" onClick={() => setDisplay(false)} className="text-gray-400 hover:text-black">
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Input Field: Title */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Title</label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
              />
            </div>
            {/* Input Field: Date */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Date</label>
              <input
                required
                type="datetime-local"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black outline-none"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDisplay(false)}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold"
            >
              Create Todo
            </button>
          </div>
        </form>
      )}

      {
        error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
      }

    </div>
  );
};

export default AddTodoForm;