"use client";
import { Sprout, Bell, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 glass-nav flex items-center justify-between px-8 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
          <Sprout className="text-white w-6 h-6" />
        </div>
        <span className="font-bold text-xl tracking-tight text-emerald-900">
          Greenhouse<span className="text-emerald-500 underline decoration-2 underline-offset-4">Pro</span>
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-emerald-50 rounded-full transition-colors relative">
          <Bell className="w-5 h-5 text-emerald-800" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
        <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center">
          <User className="w-4 h-4 text-emerald-700" />
        </div>
      </div>
    </nav>
  );
}