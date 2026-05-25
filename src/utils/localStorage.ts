

export const getStoredValue = (key: string, defaultValue: string) => {
    try {
        const storedValue = localStorage.getItem(key);
        return storedValue || defaultValue;
    } catch (err) {
        return defaultValue;
    }
}