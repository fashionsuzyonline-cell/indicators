import { useState, useEffect, useRef, useMemo, useCallback } from 'react';

/**
 * Custom hook that defers a value update to prevent blocking renders
 * Similar to React 18's useDeferredValue but with more control
 */
export function useDeferredValue<T>(value: T, delay: number = 200): T {
  const [deferredValue, setDeferredValue] = useState(value);
  
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDeferredValue(value);
    }, delay);
    
    return () => clearTimeout(timeoutId);
  }, [value, delay]);
  
  return deferredValue;
}

/**
 * Hook for debounced search input
 * Optimized to prevent excessive re-renders during typing
 */
export function useDebouncedSearch(
  initialValue: string = '',
  delay: number = 300
): {
  value: string;
  debouncedValue: string;
  setValue: (value: string) => void;
  clear: () => void;
} {
  const [value, setValue] = useState(initialValue);
  const [debouncedValue, setDebouncedValue] = useState(initialValue);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Memoize the delay to avoid unnecessary effect re-runs
  const currentDelay = useMemo(() => delay, [delay]);
  
  useEffect(() => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Set up new timeout
    timeoutRef.current = setTimeout(() => {
      setDebouncedValue(value);
    }, currentDelay);
    
    // Cleanup on unmount or value change
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, currentDelay]);
  
  const clear = useCallback(() => {
    setValue('');
    setDebouncedValue('');
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);
  
  return { value, debouncedValue, setValue, clear };
}
