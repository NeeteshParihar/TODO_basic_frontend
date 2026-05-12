import { useState } from "react";
import { Plus, X, CheckCircle2, AlertCircle } from "lucide-react";
import useCreateTodo, { type Itodo, type IUseCreateTodoReturn} from "../hooks/createTodo";

import type { ITodo } from "../types/todo";
import {type  SetTodos } from "../hooks/todo";

const AddTodoForm = ({ todos, setTodos}: { setTodos: SetTodos, todos: ITodo[]}) => {


    const [display, setDisplay] = useState(false);    
    const [selectedHour, setSelectedHour] = useState<number | null>(0);
    const { title, setTitle, date, setDate, loading, error, createTodo, success,graph, setGraph }: IUseCreateTodoReturn = useCreateTodo();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const newTodo =  await createTodo(); 
        console.log("inside the create todod")
        if( newTodo ){

          todos.push(newTodo);
          for( let i = todos.length - 2; i >= 0; i--){
            if( new Date( todos[i].date) < new Date( todos[i+1].date )){
              const greater = todos[i+1];
              todos[i+1] = todos[i];
              todos[i] = greater;
            }
          }
          setTodos( [...todos ]);
        
        }
    }

  return (
    <div className="w-full max-w-4xl mx-auto mt-6 px-4">
      {/* Conditional Rendering: Show button if display is false, otherwise show form */}

         <div className="mt-12 border-t border-gray-100 pt-8 w-full max-w-3xl mx-auto mb-5">
            <div className="flex flex-col items-center text-center mb-8">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                <div className="flex gap-1">
                  <span className="w-1.5 h-4 bg-emerald-500 rounded-full"></span>
                  <span className="w-1.5 h-4 bg-emerald-300 rounded-full"></span>
                  <span className="w-1.5 h-4 bg-emerald-100 rounded-full"></span>
                </div>
                Activity Timeline
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Visualizing tasks for {new Date(date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            <div className="flex flex-col gap-10">
              {/* Hours Grid Section */}
              <div className="w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">24-Hour Cycle</span>
                  <span className="text-[10px] text-gray-400 italic">Click an hour to see minutes</span>
                </div>
                
                <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-3">
                  {Array.from({ length: 24 }).map((_, hour) => {
                    const hasTask = graph[hour] || graph[String(hour)];
                    const isSelected = selectedHour === hour;
                    
                    return (
                      <button
                        key={hour}
                        type="button"
                        onClick={() => setSelectedHour(hour)}
                        className={`
                          relative group h-12 rounded-xl transition-all duration-300 flex flex-col items-center justify-center
                          ${hasTask ? 'bg-emerald-600 border-emerald-700 text-white shadow-md' : 'bg-emerald-50 border-emerald-100 text-emerald-700'}
                          ${isSelected ? 'ring-4 ring-emerald-500/20 scale-110 -translate-y-1 z-20 border-2' : 'hover:scale-105 border'}
                        `}
                      >
                        <span className="text-xs font-bold">{hour}</span>
                        <span className="text-[8px] opacity-60 font-medium">{hour < 12 ? 'AM' : 'PM'}</span>
                        
                        {/* Tooltip */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl z-30">
                          {hour}:00 — {hasTask ? `${hasTask.length} Tasks Recorded` : 'No Activity'}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-900"></div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minutes Grid Section */}
              <div className={`w-full transition-all duration-500 transform ${selectedHour !== null ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-40 pointer-events-none'}`}>
                <div className="bg-gray-50/50 p-6 rounded-2xl border border-dashed border-gray-200">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-emerald-600 font-bold border border-gray-100">
                        {selectedHour ?? '--'}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-800">Minute Distribution</h4>
                        <p className="text-[10px] text-gray-500">Drill-down view of the selected hour</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-10 sm:grid-cols-12 md:grid-cols-15 lg:grid-cols-20 gap-2">
                    {Array.from({ length: 60 }).map((_, minute) => {
                      const hourData = selectedHour !== null ? (graph[selectedHour] || graph[String(selectedHour)]) : null;
                      const hasTaskInMinute = hourData?.includes(minute);

                      return (
                        <div
                          key={minute}
                          className={`
                            group relative aspect-square rounded-[4px] transition-all duration-300
                            ${hasTaskInMinute ? 'bg-emerald-600 shadow-sm' : 'bg-emerald-100 ring-1 ring-emerald-200'}
                            hover:z-10 hover:scale-125 cursor-help
                          `}
                        >
                          {/* Tooltip */}
                          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-[9px] opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap z-30">
                            {selectedHour}:{minute < 10 ? `0${minute}` : minute} {hasTaskInMinute ? '• Active Task' : ''}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-8 py-4 bg-white rounded-full border border-gray-100 shadow-sm max-w-md mx-auto w-full">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-emerald-100 rounded border border-emerald-200"></div>
                  <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">No Activity</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-emerald-600 rounded shadow-sm"></div>
                  <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">Task Present</span>
                </div>
              </div>
            </div>
          </div>

      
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
      <>

        <form
          onSubmit={handleSubmit}
          className={`bg-white border border-gray-200 p-6 rounded-lg shadow-sm animate-in fade-in slide-in-from-top-2 relative transition-opacity duration-200 ${loading ? "opacity-50 pointer-events-none" : ""}`}
        >
          {loading && (
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-100 overflow-hidden rounded-t-lg">
              <div 
                className="h-full bg-black" 
                style={{
                  width: '50%',
                  animation: 'indeterminate 1.5s infinite linear'
                }}
              />
              <style>{`
                @keyframes indeterminate {
                  0% { transform: translateX(-100%); }
                  100% { transform: translateX(200%); }
                }
              `}</style>
            </div>
          )}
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
                value={title }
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
                min={new Date(new Date().getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)}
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
            disabled={loading}
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold"
            >
              Create Todo
            </button>
          </div>
        </form>

          {/* Task Activity Graph Section */}
       
      </>
      )}

      {
        display && error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
      }
      {
        success != null && (
          <div className={`fixed bottom-4 left-1/2 -translate-x-1/2 w-auto p-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium shadow-md z-50 ${
            success ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
          }`}>
            {success ? (
              <CheckCircle2 size={18} />
            ) : (
              <AlertCircle size={18} />
            )}
            <span>{success ? "Success" : "Failed"}</span>
          </div>
        )
      }
 
    </div>
  );
};

export default AddTodoForm;