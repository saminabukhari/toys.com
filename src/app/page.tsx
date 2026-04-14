import { prisma } from "@/lib/prisma";
import Image from "next/image";

// We define an Interface to tell TypeScript exactly what a 'Toy' looks like
interface Toy {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export default async function HomePage() {
  // Fetching products directly from Neon DB via Prisma
  const products: Toy[] = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="max-w-7xl mx-auto p-10 min-h-screen">
      <header className="text-center mb-16">
        {/* Fixed: changed text-5x1 to text-5xl */}
        <h1 className="text-5xl font-black text-gray-900 mb-4 uppercase italic">
          Premium Toy Collection
        </h1>
        <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">
          Discover the joy of high-quality toys for every age.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {products.map((toy) => (
          <div
            key={toy.id}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform border border-gray-100 group"
          >
            <div className="relative h-56 w-full overflow-hidden bg-gray-100">
              {/* FIXED: Added fallback '|| ""' to solve the TypeScript error */}
              <Image
                src={toy.image || "/placeholder.jpg"}
                alt={toy.name || "Toy Image"}
                fill
                className="object-cover group-hover:scale-110 transition-duration-500"
              />
            </div>

            <div className="p-6">
              <span className="text-xs font-bold text-yellow-600 uppercase tracking-wider">
                {toy.category}
              </span>
              <h3 className="text-xl font-bold mt-1 uppercase text-gray-900">
                {toy.name}
              </h3>
              <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                {toy.description}
              </p>
              
              <div className="mt-6 flex justify-between items-center border-t pt-4">
                <span className="text-2xl font-black text-black">
                  ${toy.price.toFixed(2)}
                </span>
                <button className="bg-black text-white px-5 py-2 rounded-full text-xs font-bold uppercase hover:bg-yellow-600 transition-colors">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <div className="col-span-full text-center py-20 text-gray-400 font-bold uppercase tracking-widest">
            No toys found in the database.
          </div>
        )}
      </div>
    </main>
  );
}