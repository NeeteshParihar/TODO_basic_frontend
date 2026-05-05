
import { useState, useEffect, useCallback } from "react";

import { getTodos } from "../services/todo";
import type { ITodo, ItodoParams } from "../types/todo";

interface UseTodosReturn {
    todos: ITodo[];
    loading: boolean;
    error: string | null;
    hasNextPage: boolean;
    nextCursor: string | null;
    refetch: (params?: ItodoParams) => void;
}

export const useTodos = (initialParams: ItodoParams = {}): UseTodosReturn => {

    const [todos, setTodos] = useState<ITodo[]>([]);
    const [hasNextPage, setHasNextPage] = useState<boolean>(false);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchTodos = useCallback(async (params: ItodoParams = initialParams) => {
        setLoading(true);
        setError(null);

        try {
            const response = await getTodos(params);

            if (response.success) {
                setTodos(response.data.todos);
                setHasNextPage(response.data.hasNextPage);
                setNextCursor(response.data.nextCursor);
            }
        } catch (err: any) {
            const message =
                err?.response?.data?.message || err?.message || "Failed to fetch todos";
            setError(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTodos(initialParams);
    }, []);

    return {
        todos,
        loading,
        error,
        hasNextPage,
        nextCursor,
        refetch: fetchTodos,
    };
};

