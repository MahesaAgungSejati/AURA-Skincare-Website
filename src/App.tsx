import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import CinematicSection from './components/CinematicSection';
import Ambassador from './components/Ambassador';
import News from './components/News';
import Footer from './components/Footer';

function App() {
  return (
    // Wrapper utama dengan background warna brand
    <div className="min-h-screen bg-[#FAFAF9] font-sans selection:bg-[#5D7052] selection:text-white">
      
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <ProductShowcase />
        <CinematicSection />
        <Ambassador />
        <News />
      </main>

      {/* Footer */}
      <Footer />
      
    </div>
  );
}

export default App;