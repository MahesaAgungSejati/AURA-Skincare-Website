import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

// Import gambar dari assets
import Product1 from '../assets/product1.png'; 
import Product2 from '../assets/product2.png'; 
import Product3 from '../assets/product3.png'; 

// Mengganti URL string dengan variabel import gambar
const PRODUCTS = [
  { 
    id: 1, 
    name: "Luminous Glow Serum", 
    price: "IDR 299K", 
    image: Product3, // Variabel Import
    category: "Serum" 
  },
  { 
    id: 2, 
    name: "Hydra Deep Cream", 
    price: "IDR 189K", 
    image: Product2, // Variabel Import
    category: "Moisturizer" 
  },
  { 
    id: 3, 
    name: "Purifying Clay Mask", 
    price: "IDR 159K", 
    image: Product1, // Variabel Import
    category: "Mask" 
  },
];

const ProductShowcase = () => {
  return (
    <section className="py-28 px-6 bg-[#FAFAF9]">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-[#292524]/10 pb-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl md:text-5xl mb-4 text-[#292524]">Curated Essentials</h2>
            <p className="text-[#78716C] leading-relaxed">
              Diformulasikan dengan bahan alami pilihan untuk mengembalikan keseimbangan kulit Anda.
            </p>
          </div>
          <a href="#" className="hidden md:block text-[#292524] font-medium hover:text-[#5D7052] transition-colors mt-6 md:mt-0">
            View All Products &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PRODUCTS.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden h-[450px] mb-6 rounded-sm bg-[#F0EFED]">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                
                <button className="absolute bottom-6 right-6 bg-white p-4 rounded-full shadow-lg translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out hover:bg-[#5D7052] hover:text-white">
                   <ShoppingBag size={20} />
                </button>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] text-[#78716C] uppercase tracking-[0.2em] mb-2">{product.category}</p>
                  <h3 className="font-serif text-2xl text-[#292524]">{product.name}</h3>
                </div>
                <span className="font-medium text-[#5D7052]">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;