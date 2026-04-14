"use client";
import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  };

  const handleAddProduct = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    await fetch('/api/products', { method: 'POST', body: formData });
    e.target.reset();
    location.reload();
  };

  const handleDelete = async (id: string) => {
    await fetch('/api/products', { method: 'DELETE', body: JSON.stringify({ id }) });
    location.reload();
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Toy Inventory Manager</h1>
      
      <form onSubmit={handleAddProduct} className="bg-white p-6 rounded-xl shadow-md space-y-4 mb-10">
        <input name="name" placeholder="Toy Name" className="w-full border p-3 rounded" required />
        <div className="flex gap-4">
          <input name="price" type="number" placeholder="Price" className="w-1/2 border p-3 rounded" required />
          <input name="category" placeholder="Category" className="w-1/2 border p-3 rounded" required />
        </div>
        <textarea name="description" placeholder="Description" className="w-full border p-3 rounded" required />
        <input name="image" type="file" className="w-full" required />
        <button className="w-full bg-blue-600 text-white p-3 rounded font-bold hover:bg-blue-700">Add New Toy</button>
      </form>

      {/* Delete product list mapping yahan aayegi */}
    </div>
  );
}