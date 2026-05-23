import { useUpdateTodo } from "../../../context/UpdateTodoContext";
import TimeGraph from "../../timegraph/TimeGraph";
import { toLocalTimeGraph } from "../../../utils/dateConversions";

const TimeGraphInUpdate = ({
  timeFormat = "12hrs",
  TimeZone = "local",
}: {
  timeFormat?: "24hrs" | "12hrs";
  TimeZone?: "local" | "utc";
}) => {
  const { graph, date, isGraphLoading: isLoading, graphError: error } = useUpdateTodo();
  const localGraph = TimeZone === "local" ? toLocalTimeGraph(graph, date) : graph;

  return (
    <TimeGraph
      localGraph={localGraph}
      date={date}
      isLoading={isLoading}
      error={error}
      timeFormat={timeFormat}
      dropDownOpen={false}
    />
  );
};

export default TimeGraphInUpdate;
