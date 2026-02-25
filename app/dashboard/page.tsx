"use client";

import StatCard from "@/components/StatCard";
import LineChartCard from "@/components/LineChartCard";
import { mockStats, mockChart } from "@/lib/mockData";
import GaugeCard from "@/components/GaugeCard";

<div className="grid md:grid-cols-4 gap-6">
  <GaugeCard label="Temperature" value={28} max={50} unit="°C" />
  <GaugeCard label="Humidity" value={65} />
  <GaugeCard label="Soil Moisture" value={45} />
  <GaugeCard label="CO₂ Level" value={900} max={2000} unit="ppm" />
</div>

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Dashboard Overview</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {mockStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <LineChartCard data={mockChart} />
    </div>
  );
}