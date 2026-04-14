"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (response.ok) {
        // Login success hone par dashboard pe redirect
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        setError("Invalid Admin Password");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="max-w-md w-full bg-white p-10 shadow-2xl rounded-sm">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black tracking-tighter uppercase italic">
            TOY<span className="text-yellow-600">VERSE</span>
          </h1>
          <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest">
            Admin Access Terminal
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
              Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b-2 border-gray-100 p-3 focus:border-black outline-none transition-colors text-center text-lg tracking-widest"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="text-red-500 text-xs font-bold text-center uppercase tracking-tighter">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white font-bold py-4 uppercase tracking-[0.2em] text-xs hover:bg-yellow-600 transition-all disabled:bg-gray-400"
          >
            {loading ? "Verifying..." : "Authorize Login"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => router.push("/")}
            className="text-[10px] text-gray-400 uppercase hover:text-black transition"
          >
            ← Back to Storefront
          </button>
        </div>
      </div>
    </div>
  );
}