"use client";
import { useState } from "react";

export default function DeviceCard({ name, status: initialStatus }: any) {
  const [isActive, setIsActive] = useState(initialStatus === "Running" || initialStatus === "Active");

  return (
    <button
      onClick={() => setIsActive(!isActive)}
      className={`glass-interactive p-6 rounded-2xl flex items-center justify-between w-full group ${isActive ? "glass-active" : ""
        }`}
    >
      <div className="text-left">
        <h3 className="text-emerald-900 font-semibold text-lg">{name}</h3>
        <p className={`mt-1 text-sm ${isActive ? "text-emerald-600 font-medium" : "text-gray-500"}`}>
          {isActive ? "Currently Active" : "Standby Mode"}
        </p>
      </div>
      <div className="relative flex items-center">
        <div className={`w-12 h-6 rounded-full transition-colors duration-300 ${isActive ? "bg-emerald-500" : "bg-gray-300"}`}>
          <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${isActive ? "translate-x-6" : "translate-x-0"}`} />
        </div>
      </div>
    </button>
  );
}