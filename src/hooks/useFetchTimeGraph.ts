import { useState, useCallback } from "react";
import type { TimeGraph } from "../types/todo";
import { getTodoDateGraph } from "../services/todo";
import { useDebounce } from "./useDebounce";

export interface IUseFetchTimeGraph {
    isGraphLoading: boolean;
    error: string | null;
    graph: TimeGraph;
    setGraph: React.Dispatch<React.SetStateAction<TimeGraph>>;
}

export const useFetchTimeGraph = (date: string): IUseFetchTimeGraph => {

    const [graph, setGraph] = useState<TimeGraph>({});
    const [isGraphLoading, setIsGraphLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);


    const getTodoGraph = useCallback(async () => {
        setIsGraphLoading(true);
        try {
            const res = await getTodoDateGraph(date);
            if (!res.success) throw new Error("Network response not ok");
            setGraph(res.data.graph);
        } catch (err: any) {
            if (err instanceof Error) setError(err.message);
            else setError("Something went wrong please refresh the page!");
            console.log(err?.response?.data?.message);
        } finally {
            setIsGraphLoading(false);
        }
    }, [date])

    useDebounce(getTodoGraph, 1000, [date], ()=>setIsGraphLoading(true));

    return { isGraphLoading, error, graph, setGraph };

}