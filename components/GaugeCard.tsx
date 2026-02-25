"use client";

import { useState, useEffect } from "react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";

interface GaugeCardProps {
  label: string;
  value: number;
  max?: number;
  unit?: string;
}

export default function GaugeCard({
  label,
  value,
  max = 100,
  unit = "%",
}: GaugeCardProps) {
  const [isMounted, setIsMounted] = useState(false);
  const percentage = (value / max) * 100;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const data = [
    {
      name: label,
      value: percentage,
      fill: "#10b981",
    },
  ];

  if (!isMounted) {
    return (
      <div className="glass p-6 rounded-2xl h-72 animate-pulse bg-white/20" />
    );
  }

  return (
    <div className="glass p-6 rounded-2xl h-72 flex flex-col transition-transform hover:scale-[1.02]">
      <h3 className="text-emerald-800 font-semibold mb-4">{label}</h3>

      <div className="flex-1 min-h-[180px]">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <RadialBarChart
            innerRadius="70%"
            outerRadius="100%"
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            <RadialBar
              background
              dataKey="value"
              cornerRadius={10}
            />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>

      <div className="text-center text-3xl font-bold mt-2 text-emerald-900">
        {value} {unit}
      </div>
    </div>
  );
}