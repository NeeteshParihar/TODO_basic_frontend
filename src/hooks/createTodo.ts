import { useEffect, useState, useCallback, useRef } from "react";
import { createTodo as createTodoInDB, getTodoDateGraph } from "../services/todo";
import type { ITodo } from "../types/todo";
import { toLocalTimeGraph } from "../utils/dateConversions";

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
    loading: boolean;
    success: boolean | null;
    error: string | null;
    createTodo: () => Promise<ITodo | null>;
    graph: IGraph,
    setGraph: React.Dispatch<React.SetStateAction<IGraph>>
}

const useCreateTodo = (defaultTitle?: string, defaultDate?: string): IUseCreateTodoReturn => {

    // this state will be used to store if todo is created successfully or not
    const [title, setTitle] = useState<string>(() => {
        try {
            const storedTitle = localStorage.getItem('todoTitle');
            return storedTitle || defaultTitle || "GYM";
        } catch (err) {
            return defaultTitle || "GYM";
        }
    });

    const [date, setDate] = useState<string>(() => {
        return defaultDate || new Date().toISOString().slice(0, 16);
    });

    // use loading state to flag the network call
    const [loading, setloading] = useState<boolean>(false);

    // use success state to flag the success of the network call
    const [success, setSuccess] = useState<boolean | null>(null);

    // use error state to flag the error of the network call
    const [error, setError] = useState<string | null>(null);
    const [graph, setGraph] = useState<IGraph>({});


    const timerId = useRef<null | number>(null);

    const createTodo = useCallback(async () => {

        setError(null);
        setSuccess(null);
        setloading(true);

        try {
            const response = await createTodoInDB({ title, date });          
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
    }, [title, date]);

    const getTodoGraph = useCallback(async () => {
        try {
            const res = await getTodoDateGraph(date);
            if (!res.success) throw new Error("Network response not ok");           
            setGraph(res.data.graph);
            
        } catch (err) {
            console.log(err);
        }
    }, [date]);

    useEffect(() => {

        // clear the previous timer
        if (timerId.current) clearTimeout(timerId.current);

        timerId.current = setTimeout(() => {
            getTodoGraph()
        }, 2000);

        return () => clearTimeout(timerId.current as any);

    }, [date]);

    useEffect(() => {
        console.log("title changed")
        localStorage.setItem("todoTitle", title);
    }, [title])

    return {
        title,
        setTitle,
        date,
        setDate,
        loading,
        success,
        error,
        createTodo,
        graph,
        setGraph
    };
};

export default useCreateTodo;