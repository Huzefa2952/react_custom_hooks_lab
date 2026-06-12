import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue = null) {
  // Create state to represent input data
  // Initial value is either the localStorage data or initialValue
  const [state, setState] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      if (item === null) {
        return initialValue;
      }
      // Try to parse as JSON, but if it fails, return the string as-is
      try {
        return JSON.parse(item);
      } catch {
        return item;
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Build useEffect that will update the localStorage of the user
  useEffect(() => {
    try {
      if (state === null || state === undefined) {
        localStorage.removeItem(key);
      } else {
        // For simple strings, store directly; for complex objects, use JSON
        if (typeof state === 'string') {
          localStorage.setItem(key, state);
        } else {
          localStorage.setItem(key, JSON.stringify(state));
        }
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, state]); // Dependency array includes both key and state

  // Return state and setter function
  return [state, setState];
}