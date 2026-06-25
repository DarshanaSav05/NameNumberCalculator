import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";

// Types
interface HistoryEntry {
  id: string;
  name: string;
  number: number;
  date: Date;
}

// Chaldean Numerology Mapping
const CHALDEAN_MAP: Record<string, number> = {
  a: 1, b: 2, c: 3, d: 4, e: 5, f: 8, g: 3, h: 5, i: 1,
  j: 1, k: 2, l: 3, m: 4, n: 5, o: 7, p: 8, q: 1, r: 2,
  s: 3, t: 4, u: 6, v: 6, w: 6, x: 5, y: 1, z: 7,
};

// Calculate Chaldean number
function calculateChaldeanNumber(name: string): { nameNumber: number; singleDigit: number } {
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, "");
  let total = 0;
  
  for (const char of cleanName) {
    if (CHALDEAN_MAP[char]) {
      total += CHALDEAN_MAP[char];
    }
  }
  
  const nameNumber = total;
  let singleDigit = total;
  
  while (singleDigit > 9) {
    singleDigit = String(singleDigit).split("").reduce((sum, digit) => sum + parseInt(digit), 0);
  }
  
  return { nameNumber, singleDigit };
}

// Custom hook for history management
function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("ichnum-history");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setHistory(parsed.map((entry: HistoryEntry) => ({
          ...entry,
          date: new Date(entry.date)
        })));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ichnum-history", JSON.stringify(history));
  }, [history]);

  const addToHistory = (name: string, number: number) => {
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      name,
      number,
      date: new Date(),
    };
    setHistory((prev) => [entry, ...prev]);
  };

  const removeFromHistory = (id: string) => {
    setHistory((prev) => prev.filter((entry) => entry.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return { history, addToHistory, removeFromHistory, clearHistory };
}

// Calculator Component
function Calculator({ onCalculate }: { onCalculate: (name: string, number: number) => void }) {
  const [name, setName] = useState("");
  const [result, setResult] = useState<{ nameNumber: number; singleDigit: number } | null>(null);

  const handleCalculate = () => {
    if (!name.trim()) return;
    
    const { nameNumber, singleDigit } = calculateChaldeanNumber(name);
    setResult({ nameNumber, singleDigit });
    onCalculate(name, singleDigit);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCalculate();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">Calculate Your Name Number</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">Enter Your Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your name..."
            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        
        <button
          onClick={handleCalculate}
          className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
        >
          Calculate
        </button>
      </div>

      {result && (
        <div className="mt-6 pt-6 border-t border-slate-200">
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <p className="text-slate-500 text-sm mb-1">Name Number</p>
              <p className="text-5xl font-bold text-blue-700">{result.nameNumber}</p>
            </div>
            <div className="text-center">
              <p className="text-slate-500 text-sm mb-1">Single Digit</p>
              <p className="text-5xl font-bold text-amber-600">{result.singleDigit}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// History List Component
function HistoryList({ 
  history, 
  onRemove, 
  onClear 
}: { 
  history: HistoryEntry[]; 
  onRemove: (id: string) => void; 
  onClear: () => void;
}) {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">History</h2>
        <p className="text-slate-400 text-center py-8">No calculations yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-800">History</h2>
        <button
          onClick={onClear}
          className="text-sm text-red-500 hover:text-red-600 transition-colors"
        >
          Clear All
        </button>
      </div>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {history.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center justify-between bg-slate-50 rounded-xl p-3 group hover:bg-slate-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">{entry.number}</span>
              </div>
              <div>
                <p className="font-medium text-slate-700">{entry.name}</p>
                <p className="text-xs text-slate-400">
                  {entry.date.toLocaleDateString()}
                </p>
              </div>
            </div>
            <button
              onClick={() => onRemove(entry.id)}
              className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-all"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main App
export default function App() {
  const { history, addToHistory, removeFromHistory, clearHistory } = useHistory();

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-blue-700">Ichnum</h1>
          <p className="text-slate-500 mt-1">Name Number Calculator</p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          <Calculator onCalculate={addToHistory} />
          <HistoryList
            history={history}
            onRemove={removeFromHistory}
            onClear={clearHistory}
          />
        </div>
      </div>
    </div>
  );
}