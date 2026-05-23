import { useEffect, useRef } from "react";

/**
 * Debounces a callback by `delay` ms whenever `deps` change.
 * Replaces the repeated useRef + clearTimeout + setTimeout pattern.
 */
export const useDebounce = (
  fn: () => void,
  delay: number,
  deps: React.DependencyList,
) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(fn, delay);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
