import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ItodoParams } from "../../types/todo";
import { Filter, Calendar, Settings2 } from "lucide-react";
import { useAllTodoPage } from "../../context/AllTodoPageContext";

const filterSchema = z
  .object({
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    isCompleted: z.boolean().nullable(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return new Date(data.startDate) <= new Date(data.endDate);
      }
      return true;
    },
    {
      message: "Start date must be less than or equal to end date",
      path: ["endDate"],
    },
  );

type FilterFormData = z.infer<typeof filterSchema>;

const TodoFilter = () => {
  
  const { refetch } = useAllTodoPage();
  const [display, setDisplay] = useState(false);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FilterFormData>({
    resolver: zodResolver(filterSchema),
    defaultValues: { startDate: "", endDate: "", isCompleted: null },
  });

  const watchedStartDate = watch("startDate");
  const watchedEndDate = watch("endDate");
  const watchedIsCompleted = watch("isCompleted");

  const onSubmit = (data: FilterFormData) => {
    const params: ItodoParams = {};
    if (data.startDate) params.startDate = new Date(data.startDate);
    if (data.endDate) params.endDate = new Date(data.endDate);
    if (typeof data.isCompleted === "boolean" || data.isCompleted === null)
      params.isCompleted = data.isCompleted;
    refetch(params);
    setDisplay(false);
  };
  
  return (
    <div className="w-full max-w-4xl mx-auto fixed bottom-2 z-10 inset-x-0">
      {/* Mobile toggle */}
      <div className={`flex justify-end items-center mb-2 mx-5 bg-transparent absolute right-0 z-50 transition-all duration-300 ease-in-out ${display ? "bottom-20 md:bottom-0" : "bottom-0"}`}>
        <button
          type="button"
          onClick={() => setDisplay(!display)}
          className="bg-black text-white p-2 rounded-lg shadow-md hover:scale-105 active:scale-95 transition-all"
        >
          <Filter size={20} className={`transition-transform duration-300 ${display ? "rotate-180" : ""}`} />
        </button>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className={`bg-white px-5 py-3 flex flex-col gap-4 md:flex-row md:justify-center md:items-center transition-all duration-300 ease-in-out origin-bottom ${
          display ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Dates Dropdown */}
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDateDropdownOpen(!dateDropdownOpen)}
            className="flex items-center gap-2 border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-black focus:border-black outline-none transition-all text-gray-700 bg-white hover:bg-gray-50"
          >
            <Calendar size={16} />
            Dates
          </button>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
            {watchedStartDate || watchedEndDate ? (
              <>{watchedStartDate || "Any"} &rarr; {watchedEndDate || "Any"}</>
            ) : (
              "Any time"
            )}
          </span>
          {dateDropdownOpen && (
            <div className="absolute bottom-full left-0 mb-3 w-64 p-4 bg-white border border-gray-200 rounded shadow-lg z-10 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="startDate" className="text-sm font-medium text-gray-700">Start Date</label>
                <input
                  type="date" id="startDate"
                  {...register("startDate")}
                  max={watchedEndDate || undefined}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-black outline-none text-gray-600"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="endDate" className="text-sm font-medium text-gray-700">End Date</label>
                <input
                  type="date" id="endDate"
                  {...register("endDate")}
                  min={watchedStartDate || undefined}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-black outline-none text-gray-600"
                />
              </div>
            </div>
          )}
        </div>

        {/* Status Dropdown */}
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
            className="flex items-center gap-2 border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-black outline-none transition-all text-gray-700 bg-white hover:bg-gray-50"
          >
            <Settings2 size={16} />
            Status
          </button>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
            {watchedIsCompleted === true ? "Completed" : watchedIsCompleted === false ? "Pending" : "AllTodo"}
          </span>
          {statusDropdownOpen && (
            <div className="absolute bottom-full left-0 mb-1 w-32 bg-white border border-gray-200 rounded shadow-lg z-10 flex flex-col overflow-hidden">
              {[
                { value: null, label: "AllTodo" },
                { value: false, label: "Pending" },
                { value: true, label: "Completed" },
              ].map((option) => (
                <button
                  key={String(option.value)}
                  type="button"
                  className={`px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors ${
                    watchedIsCompleted === option.value
                      ? "bg-gray-100 font-semibold text-black"
                      : "text-gray-700"
                  }`}
                  onClick={() => {
                    setValue("isCompleted", option.value);
                    setStatusDropdownOpen(false);
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full md:w-auto bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors cursor-pointer flex items-center justify-center gap-2 font-semibold"
        >
          <Filter size={18} />
          <span>Filter</span>
        </button>
      </form>

      {(errors.startDate || errors.endDate) && (
        <span className="text-red-500 text-xs w-full text-center md:text-left">
          {errors.startDate?.message || errors.endDate?.message}
        </span>
      )}
    </div>
  );
};

export default TodoFilter;
