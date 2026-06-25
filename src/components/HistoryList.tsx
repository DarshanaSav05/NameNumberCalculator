import { HistoryEntry } from "../types";
import { Button } from "./ui/button";

interface HistoryListProps {
  history: HistoryEntry[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function HistoryList({ history, onRemove, onClear }: HistoryListProps) {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-slate-700 mb-4">History</h2>
        <p className="text-slate-400 text-sm">No calculations yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-700">History</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="text-xs text-slate-500 hover:text-red-600"
        >
          Clear All
        </Button>
      </div>
      
      <div className="space-y-2">
        {history.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center justify-between p-3 bg-slate-50 rounded-lg group"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-700 truncate">{entry.name}</p>
              <p className="text-sm text-slate-500">
                Number: <span className="font-semibold text-blue-600">{entry.single}</span>
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemove(entry.id)}
              className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-600"
            >
              ×
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}