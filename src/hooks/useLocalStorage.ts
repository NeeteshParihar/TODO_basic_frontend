import { useEffect, useRef, useState } from "react";


const useLocalStorage = (key: string, defaultValue: string) => {

    const timerId = useRef<any>(null);
    const [value, setValue] = useState<string>(() => {
        try {
            const storedValue = localStorage.getItem(key);
            return storedValue || defaultValue;
        } catch (err) {
            return defaultValue;
        }
    })

    useEffect(() => {

        if (timerId.current) clearTimeout(timerId.current);

        timerId.current = setTimeout(() => {
            localStorage.setItem(key, value);
        }, 500);

    }, [value]);

    return [value, setValue];
}



export default useLocalStorage;