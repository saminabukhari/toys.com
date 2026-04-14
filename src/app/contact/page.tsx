"use client";

import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus({ type: "success", msg: "Message received! We will contact you soon." });
        (e.target as HTMLFormElement).reset(); // Form clear ho jayega
      } else {
        setStatus({ type: "error", msg: result.error || "Something went wrong." });
      }
    } catch (error) {
      setStatus({ type: "error", msg: "Failed to connect to the server." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-20 px-5">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-2">
            Contact <span className="text-yellow-600">Us</span>
          </h1>
          <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="bg-white border-2 border-black p-8 md:p-12 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-400">
                  Full Name
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full border-b-2 border-gray-100 p-3 outline-none focus:border-black transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-400">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full border-b-2 border-gray-100 p-3 outline-none focus:border-black transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-400">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="How can we help you?"
                className="w-full border-b-2 border-gray-100 p-3 outline-none focus:border-black transition-colors resize-none"
              ></textarea>
            </div>

            <button
              disabled={loading}
              className="w-full bg-black text-white font-bold py-4 uppercase tracking-[0.2em] text-xs hover:bg-yellow-600 hover:text-black transition-all disabled:bg-gray-400"
            >
              {loading ? "Sending Message..." : "Send Message"}
            </button>
          </form>

          {status && (
            <div className={`mt-8 p-4 text-center font-bold uppercase text-xs tracking-widest border-2 ${
              status.type === "success" ? "border-green-500 text-green-600 bg-green-50" : "border-red-500 text-red-600 bg-red-50"
            }`}>
              {status.msg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}