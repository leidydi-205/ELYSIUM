import { motion } from 'motion/react';
import { EXPERIENCES } from '../constants';
import * as LucideIcons from 'lucide-react';

export default function ExperienceGrid() {
  return (
    <section id="experiencias" className="relative py-32 px-6 overflow-hidden">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
        >
          <source src="https://fvxpfdkjtjzacdnrsvig.supabase.co/storage/v1/object/sign/video/Smooth_subtle_futuristic_202604181417.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8wOGFmZGYyZi05Mjc3LTQwNGMtYTk1OS01YmY2Mzg5OTJkMTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlby9TbW9vdGhfc3VidGxlX2Z1dHVyaXN0aWNfMjAyNjA0MTgxNDE3Lm1wNCIsImlhdCI6MTc3ODM1Mzg4NiwiZXhwIjoxODA5ODg5ODg2fQ.5bbzpC7a8_Zc5-63H32W6xpnlxr0xyCHiPWzRrrjoHU" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="card-label mx-auto w-fit">Seleccionar Experiencia</span>
          <h2 className="text-4xl md:text-7xl font-[100] tracking-[-3px] mb-6 uppercase">No vendemos viajes,</h2>
          <h2 className="text-4xl md:text-7xl font-[100] tracking-[-3px] mb-12 text-white/20 italic uppercase">vendemos sensaciones</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp, i) => {
            const Icon = (LucideIcons as any)[exp.icon];
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 glass-card hover:bg-white/[0.08] transition-all duration-500 cursor-pointer text-center"
              >
                <div className="inline-flex p-4 rounded-2xl bg-white/5 text-white/40 group-hover:text-cyan-400 group-hover:scale-110 transition-all mb-8">
                  {Icon && <Icon size={32} />}
                </div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">{exp.title}</h3>
                <p className="text-white/40 font-light text-sm">{exp.description}</p>
                <div className="mt-8 h-[1px] w-0 group-hover:w-full bg-cyan-400 transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
