import { useState, useEffect, useCallback } from 'react';
import { getCurrentState, saveCurrentState } from '../services/storage';

const DEBOUNCE_MS = 300;

export function useCounter() {
  const [selectedThikr, setSelectedThikrState] = useState<string>('subhanallah');
  const [count, setCount] = useState<number>(0);
  const [lastSaveTime, setLastSaveTime] = useState<number>(0);

  // Load from localStorage on mount
  useEffect(() => {
    const state = getCurrentState();
    setSelectedThikrState(state.selectedThikr);
    setCount(state.count);
  }, []);

  // Persist to localStorage with debounce
  useEffect(() => {
    const now = Date.now();
    if (now - lastSaveTime < DEBOUNCE_MS) return;

    saveCurrentState({
      selectedThikr,
      count,
      lastUpdated: new Date().toISOString(),
    });
    setLastSaveTime(now);
  }, [selectedThikr, count]);

  const setSelectedThikr = useCallback((id: string) => {
    setSelectedThikrState(id);
    setCount(0);
    saveCurrentState({
      selectedThikr: id,
      count: 0,
      lastUpdated: new Date().toISOString(),
    });
  }, []);

  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount(prev => Math.max(0, prev - 1));
  }, []);

  const reset = useCallback(() => {
    setCount(0);
    saveCurrentState({
      selectedThikr,
      count: 0,
      lastUpdated: new Date().toISOString(),
    });
  }, [selectedThikr]);

  const setCountDirect = useCallback((newCount: number) => {
    setCount(Math.max(0, newCount));
  }, []);

  return {
    selectedThikr,
    setSelectedThikr,
    count,
    increment,
    decrement,
    reset,
    setCountDirect,
  };
}
