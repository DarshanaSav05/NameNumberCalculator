import { useState, useEffect } from "react";
import { HistoryEntry } from "../types";

const STORAGE_KEY = "ichnum_history";

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  const saveToStorage = (entries: HistoryEntry[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  };

  const addToHistory = (name: string, compound: number, single: number) => {
    const newEntry: HistoryEntry = {
      id: Date.now().toString(),
      name,
      compound,
      single,
      timestamp: new Date().toISOString()
    };
    
    setHistory(prev => {
      const updated = [newEntry, ...prev.filter(h => h.name.toLowerCase() !== name.toLowerCase())].slice(0, 10);
      saveToStorage(updated);
      return updated;
    });
  };

  const removeFromHistory = (id: string) => {
    setHistory(prev => {
      const updated = prev.filter(h => h.id !== id);
      saveToStorage(updated);
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { history, addToHistory, removeFromHistory, clearHistory };
}