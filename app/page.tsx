"use client";

import { useState, useEffect } from "react";
import StatCard from "@/components/StatCard";
import GaugeCard from "@/components/GaugeCard";
import LineChartCard from "@/components/LineChartCard";
import DeviceCard from "@/components/DeviceCard";
import RuleBuilder from "@/components/RuleBuilder";

import QuickActions from "@/components/QuickActions";

export default function Home() {
  const [sensors, setSensors] = useState({
    temp: 24.5,
    humidity: 65,
    soilMoisture: 42,
    co2: 412,
  });

  const [historyData, setHistoryData] = useState([
    { time: "00:00", temp: 22 },
    { time: "04:00", temp: 20 },
    { time: "08:00", temp: 24 },
    { time: "12:00", temp: 28 },
    { time: "16:00", temp: 26 },
    { time: "20:00", temp: 23 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => ({
        temp: +(prev.temp + (Math.random() - 0.5)).toFixed(1),
        humidity: Math.max(0, Math.min(100, +(prev.humidity + (Math.random() - 0.5) * 2).toFixed(1))),
        soilMoisture: Math.max(0, Math.min(100, +(prev.soilMoisture + (Math.random() - 0.5)).toFixed(1))),
        co2: Math.max(300, +(prev.co2 + (Math.random() - 0.5) * 10).toFixed(0)),
      }));

      // Update last history point just for visual feedback of "live" data
      // In a real app we would add new points, but for simulation we just drift the current view
      setHistoryData(prev => {
        const last = prev[prev.length - 1];
        const newTemp = +(last.temp + (Math.random() - 0.5) * 0.5).toFixed(1);
        return [...prev.slice(0, -1), { ...last, temp: newTemp }];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Stats Section */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-3xl font-bold text-emerald-900 tracking-tight">Environmental Control</h2>
          <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200 animate-pulse">
            LIVE MONITORING
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Air Temp" value={sensors.temp} unit="°C" />
          <StatCard label="Humidity" value={sensors.humidity} unit="%" />
          <StatCard label="Soil Moisture" value={sensors.soilMoisture} unit="%" />
          <StatCard label="CO2 Level" value={sensors.co2} unit="ppm" />
        </div>
      </section>

      {/* Main Control Hub */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Charts and Gauges Section */}
        <section className="xl:col-span-2 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <LineChartCard data={historyData} />
            </div>
            <div>
              <GaugeCard label="Water Reservoir" value={78} />
            </div>
          </div>

          <section>
            <h2 className="text-2xl font-bold text-emerald-900 mb-6">Automation Rules</h2>
            <RuleBuilder />
          </section>
        </section>

        <aside className="space-y-8">
          {/* Quick Actions */}
          <section>
            <QuickActions />
          </section>

          {/* Device Management Section */}
          <section>
            <h3 className="text-xl font-bold text-emerald-900 mb-4 px-2">Device Management</h3>
            <div className="grid grid-cols-1 gap-4">
              <DeviceCard name="Ventilation Fan" status="Running" />
              <DeviceCard name="Main Pump" status="Idle" />
              <DeviceCard name="LED Grow Lights" status="Active" />
              <DeviceCard name="CO2 Generator" status="Off" />
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}