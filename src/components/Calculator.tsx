import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { calculateChaldeanNumber } from "../utils/chaldean";

interface CalculatorProps {
  onCalculate: (name: string, compound: number, single: number) => void;
}

export function Calculator({ onCalculate }: CalculatorProps) {
  const [name, setName] = useState("");
  const [result, setResult] = useState<{ compound: number; single: number } | null>(null);

  const handleCalculate = () => {
    if (!name.trim()) return;
    
    const { compound, single } = calculateChaldeanNumber(name);
    setResult({ compound, single });
    onCalculate(name.trim(), compound, single);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-lg font-semibold text-slate-700 mb-4">Calculate Your Name Number</h2>
      
      <div className="flex gap-2 mb-6">
        <Input
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCalculate()}
          className="flex-1"
        />
        <Button onClick={handleCalculate} className="bg-blue-600 hover:bg-blue-700">
          Calculate
        </Button>
      </div>

      {result && (
        <div className="flex items-center justify-center gap-8">
          <div className="text-center">
            <p className="text-sm text-slate-500">Compound Number</p>
            <p className="text-3xl font-bold text-slate-700">{result.compound}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-500">Single Number</p>
            <p className="text-4xl font-bold text-blue-600">{result.single}</p>
          </div>
        </div>
      )}
    </div>
  );
}