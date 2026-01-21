import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        {/* REVISI: Menggunakan Grid untuk centering yang sempurna */}
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-3 items-center">
          
          {/* 1. Logo (Align Left) */}
          <div className="justify-self-start z-50 relative">
            <h1 className="font-serif text-2xl font-semibold tracking-widest text-[#292524]">
              AURA<span className="text-[#5D7052]">.</span>
            </h1>
          </div>

          {/* 2. Desktop Menu (Dead Center) */}
          <div className="hidden md:flex justify-self-center space-x-10 text-xs font-medium tracking-[0.15em] uppercase text-[#78716C]">
            <a href="#" className="hover:text-[#5D7052] transition-colors">Shop</a>
            <a href="#" className="hover:text-[#5D7052] transition-colors">Our Story</a>
            <a href="#" className="hover:text-[#5D7052] transition-colors">Journal</a>
          </div>

          {/* 3. Icons (Align Right) */}
          <div className="justify-self-end flex items-center gap-6 z-50 relative">
            <button className="relative group">
              <ShoppingBag size={20} className="text-[#292524] group-hover:text-[#5D7052] transition-colors" />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5D7052] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5D7052]"></span>
              </span>
            </button>
            
            <button 
              className="md:hidden text-[#292524] focus:outline-none"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Menu Overlay (Tetap sama, logic sudah bagus) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "tween", duration: 0.4, ease: "circOut" }}
            className="fixed inset-0 bg-[#FAFAF9] z-[60] flex flex-col justify-center items-center md:hidden"
          >
            <button 
              onClick={() => setIsOpen(false)} 
              className="absolute top-8 right-6 text-[#292524] p-2 hover:rotate-90 transition-transform duration-300"
            >
              <X size={32} />
            </button>

            <div className="flex flex-col gap-10 text-center">
              {['Shop', 'Our Story', 'Journal'].map((item, index) => (
                <motion.a 
                  key={item}
                  href="#" 
                  onClick={handleLinkClick}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * (index + 1) }}
                  className="font-serif text-4xl text-[#292524] hover:text-[#5D7052] transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 text-[#78716C] text-xs tracking-[0.3em] uppercase"
            >
              Pure & Organic
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;