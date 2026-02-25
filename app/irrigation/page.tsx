"use client";
import { useState } from "react";

export default function Irrigation() {
  const [moisture, setMoisture] = useState(45);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Irrigation</h2>
      <div className="bg-slate-900 p-6 rounded-xl">
        <p>Soil Moisture Trigger: {moisture}%</p>
        <input
          type="range"
          min="0"
          max="100"
          value={moisture}
          onChange={(e) => setMoisture(Number(e.target.value))}
          className="w-full mt-4"
        />
      </div>
    </div>
  );
}