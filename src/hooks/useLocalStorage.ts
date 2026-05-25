import { useState } from "react";
import { useDebounce } from "./useDebounce";
import { getStoredValue } from "../utils/localStorage";
export interface IUseLocalStorage {
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
}

const useLocalStorage = (key: string, defaultValue: string): [string, React.Dispatch<React.SetStateAction<string>>] => {

    const [value, setValue] = useState<string>( ()=>getStoredValue(key, defaultValue) );
    useDebounce(() => {
        localStorage.setItem(key, value)
    }, 200, [value]);

    return [value, setValue];
}

export default useLocalStorage;