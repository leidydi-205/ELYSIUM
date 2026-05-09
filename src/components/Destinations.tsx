import { motion } from 'motion/react';
import { DESTINATIONS } from '../constants';
import { ArrowUpRight, MapPin } from 'lucide-react';

export default function Destinations() {
  return (
    <section id="destinos" className="relative py-32 px-6 overflow-hidden border-b border-white/5">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://fvxpfdkjtjzacdnrsvig.supabase.co/storage/v1/object/sign/video/Futuristic_transition_202604181443.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8wOGFmZGYyZi05Mjc3LTQwNGMtYTk1OS01YmY2Mzg5OTJkMTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlby9GdXR1cmlzdGljX3RyYW5zaXRpb25fMjAyNjA0MTgxNDQzLm1wNCIsImlhdCI6MTc3ODM1MjY4MCwiZXhwIjoxODA5ODg4NjgwfQ.sVW8tVO4r8PvQjEsPtT1GALqNpQ7RKc7VGjvFfZ8dyc" type="video/mp4" />
        </video>
        {/* Adjusted gradients for better visibility and contrast */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#020408]/20 to-[#020408]/90" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#020408] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <span className="card-label">Destinos Destacados</span>
            <h2 className="text-4xl md:text-6xl font-[100] tracking-[-2px] mb-4 uppercase">Destinos</h2>
            <p className="text-white/40 max-w-md font-light text-[11px] uppercase tracking-[2px]">
              Selección curada de los puntos más energéticos y visualmente impactantes del planeta.
            </p>
          </div>
          <div className="flex gap-4">
            {['Playas', 'Montañas', 'Selvas', 'Urbano'].map((cat) => (
              <button key={cat} className="px-4 py-2 rounded-full border border-white/10 text-sm hover:border-cyan-400 transition-colors">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DESTINATIONS.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6 neon-border">
                <img 
                  src={dest.image} 
                  alt={dest.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#020408] via-transparent to-transparent">
                  <span className="inline-block px-2 py-1 glass-card border-[rgba(0,242,255,0.3)] text-[#00f2ff] text-[9px] font-bold uppercase mb-2 tracking-[1px]">
                    {dest.tag}
                  </span>
                  <p className="text-white text-xl font-light uppercase tracking-[2px]">{dest.title}</p>
                </div>
                <div className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white/50 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={18} />
                </div>
              </div>
              
              <div className="px-2">
                <div className="flex items-center gap-2 text-white/50 text-xs uppercase tracking-widest mb-2">
                  <MapPin size={12} />
                  <span>{dest.category}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/70 italic font-mono">{dest.price}</span>
                  <button className="text-xs text-cyan-400 font-bold uppercase hover:underline">Ver Experiencia</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
