import React from "react";

// Yaad rakhein: "export default" likhna zaroori hai
export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar - Optional */}
      <aside className="w-64 bg-black text-white p-6 hidden md:block">
        <h2 className="text-xl font-black uppercase italic tracking-tighter mb-10">
          Admin <span className="text-yellow-500">Panel</span>
        </h2>
        <nav className="space-y-4 text-sm font-bold uppercase tracking-widest">
          <div className="text-yellow-500">Inventory</div>
          <div className="text-gray-400">Messages</div>
          <div className="text-gray-400">Settings</div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Header inside dashboard */}
        <header className="bg-white border-b p-4 flex justify-between items-center">
          <span className="font-bold uppercase text-xs">Dashboard / Toys Inventory</span>
          <button className="text-xs bg-red-600 text-white px-3 py-1 rounded">Logout</button>
        </header>
        
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}