import { useEffect, useState, useCallback } from "react";
import { createTodo as createTodoInDB } from "../services/todo";
import type { ITodo } from "../types/todo";

export interface Itodo {
    title: string,
    date: string
}

//  do not modify the file untill i type "mopdify";

export interface IUseCreateTodoReturn {
    todoInput: Itodo;
    setTodoInput: React.Dispatch<React.SetStateAction<Itodo>>;
    loading: boolean;
    success: boolean | null;
    error: string | null;
    createTodo: () => Promise<ITodo | null>;
}

const useCreateTodo = (defaultInput?: Itodo): IUseCreateTodoReturn => {

    // this state will be used to store if todo is created successfully or not
    const [todoInput, setTodoInput] = useState<Itodo>(() => {
        try {
            const storedInput: Itodo = JSON.parse(localStorage.getItem('todoInput') as string);
            const title = storedInput.title;
            const date = new Date(storedInput.date);
            if (isNaN(date.getTime())) throw Error("invalid date");

            return { title, date: date.toISOString().slice(0, 16) };
        } catch (err) {
            return defaultInput || { title: "GYM", date: new Date().toISOString().slice(0, 16) };
        }
    });

    // use loading state to flag the network call
    const [loading, setloading] = useState<boolean>(false);

    // use success state to flag the success of the network call
    const [success, setSuccess] = useState<boolean | null>(null);

    // use error state to flag the error of the network call
    const [error, setError] = useState<string | null>(null);


    const createTodo = useCallback(async () => {
        setError(null);
        setSuccess(null);
        setloading(true);

        try {
            const response = await createTodoInDB(todoInput);
            if (!response.success) throw new Error("Network response not ok");

            const createdTodo: ITodo = response.data.todo;
            console.log(createTodo)
            setSuccess(true);   
            return createdTodo;            

        } catch (error: any) {
            setError(error.message || "failed to create todo");
            setSuccess(false);
            setError( error?.response?.data?.message || "failed to create todo");
        } finally {
            setloading(false);
             setTimeout(() => {
                setSuccess(null);
            }, 2000);

        }

        return null;
    }, [todoInput]);


    useEffect( () => {
        console.log("todoInput changed")
        localStorage.setItem("todoInput", JSON.stringify(todoInput));
    }, [todoInput])

    return {
        todoInput,
        setTodoInput,
        loading,
        success,
        error,
        createTodo
    };
};



export default useCreateTodo;