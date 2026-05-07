import { useState } from "react";
import { useForm } from "react-hook-form";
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
    },
  );

type FilterFormData = z.infer<typeof filterSchema>;

interface TodoFilterProps {
  refetch: (params?: ItodoParams) => void;
}

const TodoFilter = ({ refetch }: TodoFilterProps) => {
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

  // watch to constrain min/max on date inputs
  const watchedStartDate = watch("startDate");
  const watchedEndDate = watch("endDate");

  const onSubmit = (data: FilterFormData) => {
    const params: ItodoParams = {};

    if (data.startDate) params.startDate = new Date(data.startDate);
    if (data.endDate) params.endDate = new Date(data.endDate);
    if (typeof data.isCompleted === "boolean")
      params.isCompleted = data.isCompleted;

    refetch(params);

    // close the mobile panel after applying
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-5">
      {/* Mobile toggle button — only visible below sm */}
      <div className="md:hidden flex justify-between items-center mb-2 mx-5">
        <p className="font-semibold">FILTERS</p>
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="bg-black text-white p-2 rounded-lg shadow-md"
        >
          <Filter size={20} />
        </button>
      </div>

      {/*
        SINGLE <form> — fields registered exactly once.
        Visibility is controlled by Tailwind classes:
          • Mobile  (<md): hidden unless isMobileMenuOpen is true
          • Desktop (md+): always flex regardless of isMobileMenuOpen
      */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={`
          flex
          flex-col md:flex-row
          items-start md:items-center
          gap-4
          border border-gray-200
          p-4 rounded-lg shadow-sm bg-white
          mx-5 md:mx-0
          md:justify-center
        `}
      >
        {/* Start Date */}
        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 w-full md:w-auto">
          <label
            htmlFor="startDate"
            className="text-sm font-medium whitespace-nowrap text-gray-700"
          >
            Start
          </label>
          <input
            type="date"
            id="startDate"
            {...register("startDate")}
            max={watchedEndDate || undefined}
            className="w-full md:w-auto border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-black focus:border-black outline-none transition-all text-gray-600"
          />
        </div>

        {/* End Date */}
        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 w-full md:w-auto">
          <label
            htmlFor="endDate"
            className="text-sm font-medium whitespace-nowrap text-gray-700"
          >
            End
          </label>
          <input
            type="date"
            id="endDate"
            {...register("endDate")}
            min={watchedStartDate || undefined}
            className="w-full md:w-auto border border-gray-300 rounded px-3 py-2 focus:ring-1 focus:ring-black focus:border-black outline-none transition-all text-gray-600"
          />
        </div>

        {/* Completed Checkbox */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isCompleted"
            {...register("isCompleted")}
            className="w-4 h-4 accent-black"
          />
          <label
            htmlFor="isCompleted"
            className="text-sm font-medium whitespace-nowrap text-gray-700"
          >
            Completed
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full md:w-auto bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors cursor-pointer flex items-center justify-center gap-2 font-semibold"
        >
          <Filter size={18} />
          <span> Filter</span>
        </button>
      </form>

      {/* Validation error */}
      {(errors.startDate || errors.endDate) && (
        <span className="text-red-500 text-xs w-full text-center md:text-left">
          {errors.startDate?.message || errors.endDate?.message}
        </span>
      )}
    </div>
  );
};

export default TodoFilter;
