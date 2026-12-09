import { useEffect, useRef } from "react";

type Timer = ReturnType<typeof setTimeout>;
type CallbackFn = (...args: never[]) => void;

export function useDebounce<Callback extends CallbackFn>(
  callback: Callback,
  delay = 1000,
) {
  const timer = useRef<Timer | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (!timer.current) return;
      clearTimeout(timer.current);
    };
  }, []);

  return ((...args) => {
    const newTimer = setTimeout(() => {
      callback(...args);
    }, delay);
    clearTimeout(timer.current);
    timer.current = newTimer;
  }) as Callback;
}
