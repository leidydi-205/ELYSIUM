import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import AIPlanner from './components/AIPlanner';
import ExperienceGrid from './components/ExperienceGrid';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import StorySection from './components/StorySection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-black">
      <CustomCursor />
      <Navbar />
      
      <main>
        <div id="inicio">
          <Hero />
        </div>
        
        <div className="section-divider">
          <Destinations />
        </div>

        <div className="section-divider">
          <StorySection />
        </div>
        
        <div className="section-divider">
          <ExperienceGrid />
        </div>
        
        <div className="section-divider bg-black/50">
          <AIPlanner />
        </div>
        
        <div className="section-divider">
          <Pricing />
        </div>
        
        {/* Call to action section before footer */}
        <section className="py-20 px-6 text-center bg-gradient-to-t from-cyan-900/10 to-transparent">
          <h2 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tighter">¿Listo para lo imposible?</h2>
          <button className="neon-button text-xl px-12 py-5">
            Reservar Ahora
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
