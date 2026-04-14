"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // API route ko password bhej rahe hain
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        // Agar password sahi hai toh dashboard pe redirect
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        setError("Invalid credentials. Access Denied.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      {/* Login Card */}
      <div className="max-w-md w-full bg-white p-10 shadow-[0_20px_50px_rgba(255,215,0,0.1)] border-t-4 border-yellow-600">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black tracking-tighter uppercase italic text-black">
            TOY<span className="text-yellow-600">VERSE</span>
          </h1>
          <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-[0.3em] font-bold">
            Authorized Personnel Only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
              System Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b-2 border-gray-100 p-3 focus:border-yellow-600 outline-none transition-all text-center text-lg tracking-[0.5em]"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 p-3 border-l-4 border-red-500">
              <p className="text-red-600 text-[10px] font-black uppercase tracking-tighter">
                {error}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white font-bold py-4 uppercase tracking-[0.2em] text-xs hover:bg-yellow-600 hover:text-black transition-all duration-300 disabled:bg-gray-300"
          >
            {loading ? "Verifying Access..." : "Grant Access"}
          </button>
        </form>

        <div className="mt-10 text-center">
          <button 
            onClick={() => router.push("/")}
            className="text-[9px] text-gray-400 uppercase tracking-widest hover:text-black transition-colors"
          >
            ← Return to Storefront
          </button>
        </div>
      </div>
    </div>
  );
}