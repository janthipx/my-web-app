"use client";
import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function LineChartCard({ data }: { data: any[] }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="glass p-6 rounded-2xl h-96 animate-pulse bg-white/20" />
    );
  }

  return (
    <div className="glass p-6 rounded-2xl h-96 transition-transform hover:scale-[1.01]">
      <h3 className="mb-4 font-semibold text-emerald-900">Temperature Trend</h3>
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <LineChart data={data}>
            <XAxis dataKey="time" stroke="#166534" />
            <YAxis stroke="#166534" />
            <Tooltip
              contentStyle={{
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "12px",
                color: "#166534",
              }}
            />
            <Line type="monotone" dataKey="temp" stroke="#22c55e" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}