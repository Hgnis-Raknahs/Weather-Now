import { useState, useEffect } from "react";

export default function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        // Set a timeout to update the debounced value after the specified delay
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cleanup function to cancel the previous timeout if the value changes again
        return () => {
            clearTimeout(handler);
        };
    }, [delay, value]); // Only re-run the effect if value or delay changes

    return debouncedValue;
}
