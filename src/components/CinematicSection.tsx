const CinematicSection = () => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center bg-fixed bg-center bg-cover" 
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1935&auto=format&fit=crop')` }}
    >
      <div className="absolute inset-0 bg-[#292524]/20 backdrop-brightness-75" />
      
      <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
        <span className="block text-xs font-medium tracking-[0.3em] mb-6 opacity-80 uppercase">The Process</span>
        <h2 className="font-serif text-5xl md:text-7xl mb-6">Pure. Potent. Proven.</h2>
        <p className="text-white/90 text-lg leading-relaxed mb-10 font-light">
          "Kecantikan sejati dimulai dari kemurnian bahan. Kami menggabungkan sains modern dengan botani kuno untuk menciptakan formula yang tidak hanya bekerja, tetapi juga memanjakan indera Anda."
        </p>
        <button className="border border-white/40 text-white px-10 py-3 rounded-full hover:bg-white hover:text-[#292524] transition-all duration-300 backdrop-blur-sm">
          Watch Our Story
        </button>
      </div>
    </section>
  );
};

export default CinematicSection;