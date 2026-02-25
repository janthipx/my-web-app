"use client";
import { useState } from "react";

export default function RuleBuilder() {
  const [condition, setCondition] = useState("Temperature");
  const [operator, setOperator] = useState(">");
  const [value, setValue] = useState(30);
  const [action, setAction] = useState("Open Vent");

  return (
    <div className="glass p-6 rounded-2xl space-y-4">
      <div className="flex gap-4 flex-wrap">
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="bg-white/40 backdrop-blur-sm border border-white/30 p-2 rounded-lg text-emerald-900"
        >
          <option>Temperature</option>
          <option>Humidity</option>
          <option>Soil Moisture</option>
        </select>

        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          className="bg-white/40 backdrop-blur-sm border border-white/30 p-2 rounded-lg text-emerald-900"
        >
          <option>{">"}</option>
          <option>{"<"}</option>
        </select>

        <input
          type="number"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="bg-white/40 backdrop-blur-sm border border-white/30 p-2 rounded-lg w-24 text-emerald-900"
        />

        <select
          value={action}
          onChange={(e) => setAction(e.target.value)}
          className="bg-white/40 backdrop-blur-sm border border-white/30 p-2 rounded-lg text-emerald-900"
        >
          <option>Open Vent</option>
          <option>Start Irrigation</option>
          <option>Turn On Fan</option>
        </select>
      </div>

      <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg transition-colors font-medium shadow-lg shadow-emerald-500/20">
        Save Rule
      </button>

      <div className="text-emerald-700 mt-4 font-mono text-sm bg-white/20 p-3 rounded-lg">
        IF {condition} {operator} {value} THEN {action}
      </div>
    </div>
  );
}