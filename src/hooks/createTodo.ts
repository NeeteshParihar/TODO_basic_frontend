import { useEffect, useState, useCallback, useRef } from "react";
import { createTodo as createTodoInDB, getTodoDateGraph } from "../services/todo";
import type { ITodo } from "../types/todo";

export interface Itodo {
    title: string,
    date: string
}

export interface IGraph {
    [key: number | string]: number[];
}

export interface IUseCreateTodoReturn {
    title: string;
    setTitle: React.Dispatch<React.SetStateAction<string>>;
    date: string;
    setDate: React.Dispatch<React.SetStateAction<string>>;
    time: string;
    setTime: React.Dispatch<React.SetStateAction<string>>;
    loading: boolean;
    success: boolean | null;
    error: string | null;
    createTodo: () => Promise<ITodo | null>;
    graph: IGraph,
    setGraph: React.Dispatch<React.SetStateAction<IGraph>>;
    isGraphLoading: boolean;
}

const useCreateTodo = (defaultTitle?: string, defaultDate?: string): IUseCreateTodoReturn => {

    const [title, setTitle] = useState<string>(() => {
        try {
            const storedTitle = localStorage.getItem('todoTitle');
            return storedTitle || defaultTitle || "GYM";
        } catch (err) {
            return defaultTitle || "GYM";
        }
    });

    const [date, setDate] = useState<string>(() => {
        // Use local date in YYYY-MM-DD format
        const now = new Date();
        const offset = now.getTimezoneOffset() * 60000;
        const localISOTime = new Date(now.getTime() - offset).toISOString().split('T')[0];
        return defaultDate || localISOTime;
    });

    const [time, setTime] = useState<string>(() => {
        const now = new Date();
        return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    });

    // varibales for flagging the create request
    const [loading, setloading] = useState<boolean>(false);
    const [success, setSuccess] = useState<boolean | null>(null);
    const [error, setError] = useState<string | null>(null);

    // graph and its graph flags
    const [graph, setGraph] = useState<IGraph>({});
    const [isGraphLoading, setIsGraphLoading] = useState<boolean>(false);

    const timerId = useRef<null | any>(null);

    const createTodo = useCallback(async () => {

        setError(null);
        setSuccess(null);
        setloading(true);

        try {

            console.log(date, time)
            // Combine date and time into a full ISO string
            const fullDateTime = `${date}T${time}:00`;
            const response = await createTodoInDB({ title, date: fullDateTime });          
            if (!response.success) throw new Error("Network response not ok");

            const createdTodo: ITodo = response.data.todo;
            setSuccess(true);
            return createdTodo;

        } catch (error: any) {
            setError(error.message || "failed to create todo");
            setSuccess(false);
            setError(error?.response?.data?.message || "failed to create todo");
        } finally {
            setloading(false);
            setTimeout(() => {
                setSuccess(null);
            }, 2000);
        }

        return null;
    }, [title, date, time]);

    const getTodoGraph = useCallback(async () => {
        setIsGraphLoading(true);
        try {
            const res = await getTodoDateGraph(date);
            if (!res.success) throw new Error("Network response not ok");           
            setGraph(res.data.graph);
        } catch (err) {
            console.log(err);
        } finally {
            setIsGraphLoading(false);
        }
    }, [date]);

    useEffect(() => {
        if (timerId.current) clearTimeout(timerId.current);

        setIsGraphLoading(true); // Show loading immediately when date changes
        timerId.current = setTimeout(() => {
            getTodoGraph()
        }, 2000);

        return () => clearTimeout(timerId.current);
    }, [date, getTodoGraph]);

    useEffect(() => {
        localStorage.setItem("todoTitle", title);
    }, [title])

    return {
        title,
        setTitle,
        date,
        setDate,
        time,
        setTime,
        loading,
        success,
        error,
        createTodo,
        graph,
        setGraph,
        isGraphLoading
    };
};

export default useCreateTodo;