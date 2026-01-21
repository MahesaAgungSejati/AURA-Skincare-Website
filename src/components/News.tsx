import NewsProduct1 from '../assets/newsproduct.png';
import NewsProduct2 from '../assets/newsproduct2.png';

const NEWS = [
  { 
    id: 1, 
    title: "The Science of Natural Glow", 
    date: "Oct 24, 2025", 
    image: NewsProduct2 
  },
  { 
    id: 2, 
    title: "Meet Our New Eco-Packaging", 
    date: "Oct 20, 2025", 
    image: NewsProduct1 
  },
];

const News = () => {
  return (
    <section className="py-28 px-6 bg-[#FAFAF9]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-[#5D7052] text-xs font-bold tracking-[0.2em] uppercase">Updates</span>
          <h2 className="font-serif text-4xl mt-3 text-[#292524]">The Journal</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {NEWS.map((news) => (
            <div key={news.id} className="group cursor-pointer">
              <div className="overflow-hidden h-80 mb-8 rounded-sm">
                <img 
                  src={news.image} 
                  alt={news.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center gap-4 mb-3 text-xs font-bold text-[#78716C] tracking-widest uppercase">
                <span>Editorial</span>
                <span className="w-px h-3 bg-[#78716C]/50"></span>
                <span>{news.date}</span>
              </div>
              <h3 className="font-serif text-3xl text-[#292524] group-hover:text-[#5D7052] transition-colors leading-tight">
                {news.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;