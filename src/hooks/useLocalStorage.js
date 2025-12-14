import { useState, useEffect } from "react";

function callIfFunction(val) {
  return typeof val === "function" ? val() : val;
}

function getStoredValue(key, initialValue) {
  if (typeof window === "undefined") {
    return callIfFunction(initialValue);
  }
  try {
    const stored = window.localStorage.getItem(key);
    if (stored != null) {
      return JSON.parse(stored);
    }
    return callIfFunction(initialValue);
  } catch {
    return callIfFunction(initialValue);
  }
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => getStoredValue(key, initialValue));

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write errors (quota, private mode, etc.)
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
