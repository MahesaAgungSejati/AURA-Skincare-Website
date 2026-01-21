import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#292524] text-[#E7E5E4] py-20 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-2 pr-10">
          <h2 className="font-serif text-3xl mb-6 text-white tracking-widest">AURA.</h2>
          <p className="max-w-sm text-white/60 mb-8 font-light leading-relaxed">
            Skincare that honors your skin and the planet. Minimalist formulation for maximum impact. Born in nature, backed by science.
          </p>
          <div className="flex gap-6 text-white/80">
            <Instagram className="hover:text-white hover:scale-110 transition-all cursor-pointer" size={20}/>
            <Twitter className="hover:text-white hover:scale-110 transition-all cursor-pointer" size={20}/>
            <Facebook className="hover:text-white hover:scale-110 transition-all cursor-pointer" size={20}/>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-serif text-lg mb-6 text-white">Shop</h4>
          <ul className="space-y-4 text-white/60 text-sm font-light tracking-wide">
            <li className="hover:text-white cursor-pointer transition-colors">All Products</li>
            <li className="hover:text-white cursor-pointer transition-colors">Best Sellers</li>
            <li className="hover:text-white cursor-pointer transition-colors">New Arrivals</li>
            <li className="hover:text-white cursor-pointer transition-colors">Sets & Bundles</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6 text-white">Company</h4>
          <ul className="space-y-4 text-white/60 text-sm font-light tracking-wide">
            <li className="hover:text-white cursor-pointer transition-colors">Our Story</li>
            <li className="hover:text-white cursor-pointer transition-colors">Sustainability</li>
            <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
            <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-light">
        <p>© 2026 AURA Skincare | Mahesa Agung Sejati. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;