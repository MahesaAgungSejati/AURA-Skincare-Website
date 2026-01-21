import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
// Import gambar dari assets (naik satu folder dari components ke src, lalu ke assets)
import heroImage from '../assets/hero.png'; 

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Hero Skincare" 
          className="w-full h-full object-cover opacity-90"
        />
        {/* Gradient overlay: Penting agar teks tetap terbaca di atas background yang terang */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF9]/30 via-[#FAFAF9]/10 to-[#FAFAF9]/50" />
      </div>

      <div className="relative z-10 text-center px-6 mt-20">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#5D7052] font-medium tracking-[0.3em] mb-6 text-xs uppercase"
        >
          Pure & Organic Formulation
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-10 text-[#292524]"
        >
          Awaken Your <br/> 
          <span className="italic font-serif text-[#5D7052]">Natural</span> Glow
        </motion.h1>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.4 }}
        >
          <button className="group bg-[#292524] text-white px-10 py-4 rounded-full font-medium hover:bg-[#5D7052] transition-all duration-300 flex items-center gap-3 mx-auto shadow-xl shadow-[#5D7052]/20">
            Discover Collection 
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;