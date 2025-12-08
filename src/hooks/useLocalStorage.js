import { useState, useEffect } from "react";

function getStoredValue(key, initialValue) {
  if (typeof window === "undefined") {
    return initialValue;
  }
  try {
    const stored = window.localStorage.getItem(key);
    if (stored == null) {
      return initialValue;
    }
    return JSON.parse(stored);
  } catch {
    return initialValue;
  }
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => getStoredValue(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
