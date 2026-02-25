"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Demo login logic
    if (email === "admin@farm.com" && password === "123456") {
      router.push("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="bg-slate-900 p-8 rounded-2xl w-full max-w-md shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Smart Greenhouse Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm text-slate-400">Email</label>
            <input
              type="email"
              className="w-full mt-1 p-3 rounded-lg bg-slate-800 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm text-slate-400">Password</label>
            <input
              type="password"
              className="w-full mt-1 p-3 rounded-lg bg-slate-800 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 transition p-3 rounded-lg font-semibold"
          >
            Login
          </button>
        </form>

        <p className="text-xs text-slate-500 mt-4 text-center">
          Demo: admin@farm.com / 123456
        </p>
      </div>
    </div>
  );
}