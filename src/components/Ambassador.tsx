import { motion } from 'framer-motion';

const Ambassador = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1887&auto=format&fit=crop" 
                alt="Brand Ambassador" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-12 -right-8 bg-[#FAFAF9] p-10 max-w-xs shadow-2xl hidden md:block border border-[#292524]/5">
              <p className="font-serif italic text-2xl text-[#292524] leading-snug">"Aura helps me embrace my true skin."</p>
              <p className="mt-6 text-xs font-bold tracking-[0.2em] text-[#5D7052]">— MARIA ELENA, MODEL</p>
            </div>
          </motion.div>
          
          {/* Text Side */}
          <div className="lg:w-1/2">
            <span className="text-[#5D7052] tracking-[0.2em] text-xs font-bold uppercase block mb-4">The Muse</span>
            <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-[1.1] text-[#292524]">
              Beauty in <br/> Imperfection
            </h2>
            <div className="w-12 h-1 bg-[#5D7052] mb-8"></div>
            <p className="text-[#78716C] leading-loose text-lg mb-10">
              Kami percaya bahwa kecantikan bukanlah tentang menutupi, melainkan merawat. Bersama Elena, kami mengkampanyekan standar kecantikan baru yang lebih sehat, inklusif, dan nyata. Kulit yang sehat adalah kulit yang bernafas.
            </p>
            <button className="text-[#292524] border-b border-[#292524] pb-1 hover:text-[#5D7052] hover:border-[#5D7052] transition-all duration-300 uppercase text-sm tracking-widest">
              Read Her Story
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Ambassador;