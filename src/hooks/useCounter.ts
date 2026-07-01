import { useState, useEffect, useCallback, useRef } from 'react';
import {
  getCurrentState,
  saveCurrentState,
  getThikrList,
} from '../services/db-storage';
import type { Thikr } from '../data/thikr-list';

export function useCounter() {
  const [thikrList, setThikrList] = useState<Thikr[]>([]);
  const [selectedThikr, setSelectedThikrState] = useState<string>('');
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load thikrList + persisted state from DB on mount
  useEffect(() => {
    let cancelled = false;
    async function load() {
      const [list, state] = await Promise.all([getThikrList(), getCurrentState()]);
      if (cancelled) return;
      setThikrList(list);

      // Resolve selected thikr: prefer persisted, fallback to first in list
      const savedId = state.selectedThikrId;
      const validId = list.find(t => t.id === savedId) ? savedId : list[0]?.id ?? '';
      setSelectedThikrState(validId);
      setCount(state.count);
      setLoading(false);
    }
    load();
    return () => { cancelled = true; };
  }, []);

  // Reload thikr list (call after adding/deleting a thikr in Settings)
  const reloadThikrList = useCallback(async () => {
    const list = await getThikrList();
    setThikrList(list);
    // If current selection was deleted, fall back to first
    setSelectedThikrState(prev => {
      if (list.find(t => t.id === prev)) return prev;
      return list[0]?.id ?? '';
    });
  }, []);

  // Debounced persist to DB
  const persistState = useCallback((thikrId: string, newCount: number) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveCurrentState({ selectedThikrId: thikrId, count: newCount }).catch(console.error);
    }, 300);
  }, []);

  const setSelectedThikr = useCallback((id: string) => {
    setSelectedThikrState(id);
    setCount(0);
    saveCurrentState({ selectedThikrId: id, count: 0 }).catch(console.error);
  }, []);

  const increment = useCallback(() => {
    setCount(prev => {
      const next = prev + 1;
      persistState(selectedThikr, next);
      return next;
    });
  }, [selectedThikr, persistState]);

  const decrement = useCallback(() => {
    setCount(prev => {
      const next = Math.max(0, prev - 1);
      persistState(selectedThikr, next);
      return next;
    });
  }, [selectedThikr, persistState]);

  const reset = useCallback(() => {
    setCount(0);
    saveCurrentState({ selectedThikrId: selectedThikr, count: 0 }).catch(console.error);
  }, [selectedThikr]);

  return {
    thikrList,
    reloadThikrList,
    selectedThikr,
    setSelectedThikr,
    count,
    increment,
    decrement,
    reset,
    loading,
  };
}
