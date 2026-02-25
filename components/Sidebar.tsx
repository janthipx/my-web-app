"use client";
import Link from "next/link";
import {
  LayoutDashboard,
  Thermometer,
  Droplets,
  Leaf,
  Cpu,
  Settings,
  BarChart3,
  Zap
} from "lucide-react";

export default function Sidebar() {
  const links = [
    { name: "dashboard", icon: LayoutDashboard },
    { name: "environment", icon: Thermometer },
    { name: "irrigation", icon: Droplets },
    { name: "crops", icon: Leaf },
    { name: "automation", icon: Zap },
    { name: "devices", icon: Cpu },
    { name: "reports", icon: BarChart3 },
    { name: "settings", icon: Settings },
  ];

  return (
    <aside className="w-64 glass-sidebar min-h-screen p-6 space-y-6">
      <div className="space-y-1">
        {links.map((link) => (
          <Link
            key={link.name}
            href={`/${link.name}`}
            className="group flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:bg-emerald-50 text-emerald-900/70 hover:text-emerald-900 font-medium capitalize"
          >
            <link.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
            <span>{link.name}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}