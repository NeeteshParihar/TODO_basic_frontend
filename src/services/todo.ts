
import api from "./axios";

// import the types
import type { ItodoParams, ITodoResponse, IinputTodo } from "../types/todo";

export const getTodos = async ({
    startDate,
    endDate,
    isCompleted,
    limit = 15,
    nextCursor
}: ItodoParams): Promise<ITodoResponse> => {

    

    const params = Object.fromEntries(
        Object.entries({
            startDate,
            endDate,
            isCompleted,
            limit,
            cursor: nextCursor
        }).filter(([_, value]) => value !== undefined && value !== null)
    );
    const res = await api.get(`/todo/get`, {
        withCredentials: true,
        params
    })


    return res.data as any as ITodoResponse;
}


export const createTodo = async ({
    title,
    date,
    time
}: IinputTodo) => {

    const todoDate = new Date(`${date}T${time}`).toISOString();
    const res = await api.post(
        "/todo",
        { title, date: todoDate },
        {
            withCredentials: true,
        }
    );
    return res.data;
};


export const getTodoDateGraph = async (date: string) => {

    const res = await api.get(`/todo/graph`, {
        params: {
            targetDate: date
        },
        withCredentials: true,
    })  

    return res.data;
};

export const deleteTodoService = async ( _id: string ) =>{
    const res = await api.delete(`/todo/${_id}`, {
        withCredentials: true,
    })
    return res.data;
}

export const updateTodoService = async ( {
    _id,
    title,
    date,
    time,
    isCompleted
}: {
    _id: string;
    title?: string;
    date?: string;
    time?: string;
    isCompleted?: boolean;
}) => {

    const data: any = {};

    if (title !== undefined && title !== null) data.title = title;
    if (isCompleted !== undefined && isCompleted !== null) data.isCompleted = isCompleted;

    if (date && time) {
        data.date = new Date(`${date}T${time}`).toISOString();
    } else if (date) {
        data.date = new Date(date).toISOString();
    }

    const res = await api.patch(`/todo/${_id}`, data, {
        withCredentials: true,
    })
    return res.data;
}