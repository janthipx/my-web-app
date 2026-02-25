"use client";

import { Droplets, Wind, Lightbulb, ThermometerSnowflake } from "lucide-react";

export default function QuickActions() {
    const actions = [
        { label: "Manual Mist", icon: Droplets, color: "text-blue-500" },
        { label: "Purge Air", icon: Wind, color: "text-sky-400" },
        { label: "Max Light", icon: Lightbulb, color: "text-amber-400" },
        { label: "Boost CO2", icon: ThermometerSnowflake, color: "text-emerald-500" },
    ];

    return (
        <div className="glass p-6 rounded-2xl">
            <h3 className="text-emerald-900 font-semibold mb-6">Quick Overrides</h3>
            <div className="grid grid-cols-2 gap-4">
                {actions.map((action, i) => (
                    <button
                        key={i}
                        className="glass-interactive p-4 rounded-xl flex flex-col items-center gap-2 group border-transparent hover:border-emerald-200"
                    >
                        <action.icon className={`w-6 h-6 ${action.color} group-hover:scale-110 transition-transform`} />
                        <span className="text-xs font-semibold text-emerald-800">{action.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
