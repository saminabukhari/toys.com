import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-black text-white py-4 px-10 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      <Link href="/" className="text-2xl font-black tracking-tighter italic">
        TOY<span className="text-yellow-500">VERSE</span>
      </Link>
      
      <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium">
        <Link href="/" className="hover:text-yellow-500 transition">Home</Link>
        <Link href="/about" className="hover:text-yellow-500 transition">About</Link>
        <Link href="/contact" className="hover:text-yellow-500 transition">Contact</Link>
      </div>

      <Link href="/admin/dashboard" className="border border-yellow-500 text-yellow-500 px-5 py-2 text-xs font-bold uppercase hover:bg-yellow-500 hover:text-black transition">
        Admin Panel
      </Link>
    </nav>
  );
}