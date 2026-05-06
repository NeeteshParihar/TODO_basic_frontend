import { useState } from "react";import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ItodoParams } from "../types/todo";
import { Filter } from "lucide-react";

// Zod schema with cross-field refinement: startDate <= endDate
const filterSchema = z
  .object({
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    isCompleted: z.boolean().optional(),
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
    }
  );

//    this type is used to tell ts what data useform will return
type FilterFormData = z.infer<typeof filterSchema>;

interface TodoFilterProps {
  nextCursor: string | null;
  hasNextPage: boolean;
  refetch: (params?: ItodoParams) => void;
}

const TodoFilter = ({ nextCursor, hasNextPage, refetch }: TodoFilterProps) => {

    //  use this for mobile view
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FilterFormData>({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      startDate: "",
      endDate: "",
      isCompleted: false,
    },
  });

  // watch helps us watch for changes in the specific inputs and when these change occurs the comoment rerenders because of this we can constraint the start and end dates
  const watchedStartDate = watch("startDate");
  const watchedEndDate = watch("endDate");


  // handles submit events
  const onSubmit = (data: FilterFormData) => {

    

    if( !hasNextPage ) {
      return;
    }

    
    const params: ItodoParams = { nextCursor };

    if (data.startDate) {
      params.startDate = new Date(data.startDate);
    }
    if (data.endDate) {
      params.endDate = new Date(data.endDate);
    }
    if (data.isCompleted) {
      params.isCompleted = data.isCompleted;
    }

    refetch(params);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-5">
      {/* Mobile Toggle Button */}
      <div className="sm:hidden flex justify-between mb-2 mx-5">
        <p className="font-semibold">
            FILTERS
        </p>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-black text-white p-2 rounded-lg shadow-md"
        >
          <Filter size={20} />
        </button>
      </div>

      {/* Desktop Form (Hidden on mobile) */}
      <form onSubmit={handleSubmit(onSubmit)} className="hidden sm:flex flex-col items-center gap-2 border border-gray-200 p-4 rounded-lg shadow-sm bg-white">
        <div className="flex items-center justify-center gap-5">
      
      {/* Start Date */}
      <div className="flex items-center gap-3">
        <label htmlFor="startDate" className="text-sm font-medium whitespace-nowrap text-gray-700">
          Start Date
        </label>
        <input
          type="date"
          id="startDate"
          {...register("startDate")}
          max={watchedEndDate || undefined}
          className="border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-black focus:border-black outline-none transition-all text-gray-600"
        />
      </div>

      {/* End Date */}
      <div className="flex items-center gap-3">
        <label htmlFor="endDate" className="text-sm font-medium whitespace-nowrap text-gray-700">
          End Date
        </label>
        <input
          type="date"
          id="endDate"
          {...register("endDate")}
          min={watchedStartDate || undefined}
          className="border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-black focus:border-black outline-none transition-all text-gray-600"
        />
      </div>

      {/* Completed Checkbox */}
      <div className="flex items-center gap-2 pb-2">
        <input
          type="checkbox"
          id="isCompleted"
          {...register("isCompleted")}
          className="w-4 h-4 accent-black"
        />
        <label htmlFor="isCompleted" className="text-sm font-medium text-gray-700">
          Completed
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors cursor-pointer"
      >
        <Filter size={20} />
      </button>
        </div>

        {/* Error Messages */}
        {(errors.startDate || errors.endDate) && (
          <span className="text-red-500 text-xs">
            {errors.startDate?.message || errors.endDate?.message}
          </span>
        )}
      </form>

      {/* Mobile Form (Vertical, toggled) */}
      {isMobileMenuOpen && (
        <form 
          onSubmit={handleSubmit((data) => {
            onSubmit(data);
            setIsMobileMenuOpen(false);
          })} 
          className="sm:hidden flex flex-col gap-4 border border-gray-200 p-6 rounded-lg shadow-lg bg-white mb-4"
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="startDate-mob" className="text-sm font-medium text-gray-700">
              Start Date
            </label>
            <input
              type="date"
              id="startDate-mob"
              {...register("startDate")}
              max={watchedEndDate || undefined}
              className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:ring-1 focus:ring-black"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="endDate-mob" className="text-sm font-medium text-gray-700">
              End Date
            </label>
            <input
              type="date"
              id="endDate-mob"
              {...register("endDate")}
              min={watchedStartDate || undefined}
              className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:ring-1 focus:ring-black"
            />
          </div>

          <div className="flex items-center gap-3 py-2">
            <input
              type="checkbox"
              id="isCompleted-mob"
              {...register("isCompleted")}
              className="w-5 h-5 accent-black"
            />
            <label htmlFor="isCompleted-mob" className="text-sm font-medium text-gray-700">
              Completed Tasks Only
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
          >
            <Filter size={18} /> Apply Filters
          </button>

          {/* Error Messages */}
          {(errors.startDate || errors.endDate) && (
            <span className="text-red-500 text-xs text-center">
              {errors.startDate?.message || errors.endDate?.message}
            </span>
          )}
        </form>
      )}

      </div>
  );
};

export default TodoFilter;
