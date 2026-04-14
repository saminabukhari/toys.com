import Image from 'next/image';

interface ToyProps {
  toy: {
    id: string;
    name: string;
    price: number;
    description: string;
    image: string;
    category: string;
  };
}

export default function ProductCard({ toy }: ToyProps) {
  return (
    <div className="bg-white border border-gray-200 group overflow-hidden transition-all hover:shadow-2xl">
      <div className="relative h-64 w-full bg-gray-100">
        <Image 
          src={toy.image} 
          alt={toy.name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-2 left-2 bg-black text-white text-[10px] px-2 py-1 uppercase tracking-widest">
          {toy.category}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 uppercase">{toy.name}</h3>
        <p className="text-gray-500 text-sm my-2 line-clamp-2">{toy.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-black text-black">${toy.price.toFixed(2)}</span>
          <button className="bg-black text-white text-xs px-4 py-2 uppercase font-bold hover:bg-yellow-600 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}