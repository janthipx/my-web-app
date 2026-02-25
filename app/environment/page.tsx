"use client";
import { useState } from "react";

export default function Environment() {
  const [temp, setTemp] = useState(28);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Environment Control</h2>
      <div className="bg-slate-900 p-6 rounded-xl">
        <p>Temperature Setpoint: {temp}°C</p>
        <input
          type="range"
          min="15"
          max="40"
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          className="w-full mt-4"
        />
      </div>
    </div>
  );
}