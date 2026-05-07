
import axios from "axios";

// import the types
import type { ItodoParams, ITodoResponse } from "../types/todo";

export const getTodos = async ({
    startDate,
    endDate,
    isCompleted,
    limit = 5,
    nextCursor
}: ItodoParams): Promise<ITodoResponse> => {

    const params = Object.fromEntries(
        Object.entries({
            startDate,
            endDate,
            isCompleted,
            limit,
            cursor:nextCursor
        }).filter(([_, value]) => value !== undefined && value !== null)
    );

    const res = await axios.get(`http://localhost:3000/api/todo/get`, {
        withCredentials: true,
        params
    })

   
    return res.data as any as ITodoResponse;
}