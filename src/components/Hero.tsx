import { motion } from 'motion/react';
import { MousePointer2, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with parallax-like layers */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://fvxpfdkjtjzacdnrsvig.supabase.co/storage/v1/object/sign/video/Futuristic_transition_202604181443.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8wOGFmZGYyZi05Mjc3LTQwNGMtYTk1OS01YmY2Mzg5OTJkMTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlby9GdXR1cmlzdGljX3RyYW5zaXRpb25fMjAyNjA0MTgxNDQzLm1wNCIsImlhdCI6MTc3ODM1MjY4MCwiZXhwIjoxODA5ODg4NjgwfQ.sVW8tVO4r8PvQjEsPtT1GALqNpQ7RKc7VGjvFfZ8dyc" type="video/mp4" />
        </video>
        {/* Minimalist overlay for text readability only at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-cyan-400 mb-8"
        >
          <Sparkles size={14} />
          <span>El mundo te espera</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-[84px] font-[100] tracking-[-3px] mb-8 leading-[0.9] uppercase"
        >
          No vendemos viajes... <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] via-purple-500 to-green-400 glow-text">
            creamos recuerdos
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-sm tracking-[4px] uppercase text-white/50 mb-12 max-w-2xl mx-auto font-light"
        >
          Sumérgete en lo imposible. Destinos que desafían la realidad y experiencias diseñadas para almas que buscan escapar de lo ordinario.
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.6 }}
           className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="neon-button text-lg group">
            Explorar Destinos
            <motion.span 
              animate={{ x: [0, 5, 0] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="inline-block ml-2"
            >
              →
            </motion.span>
          </button>
          
          <button className="flex items-center gap-2 text-white/50 hover:text-white transition-colors">
            <MousePointer2 size={18} />
            <span>Ver Experiencia VIP</span>
          </button>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-400 to-transparent" />
        <span className="text-[10px] uppercase tracking-widest text-white/30">Scroll</span>
      </motion.div>
    </section>
  );
}
