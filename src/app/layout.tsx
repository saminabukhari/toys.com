import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'ToyVerse | Premium Toys Store',
  description: 'High-quality toys for everyone',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white">
        <Navbar />
        {children}
        <footer className="bg-black text-gray-500 py-10 text-center border-t border-gray-800">
          <p className="text-sm">© 2026 TOYVERSE PREMIUM. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}