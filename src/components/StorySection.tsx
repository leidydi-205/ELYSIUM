import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function StorySection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="nosotros" ref={containerRef} className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0 h-[120%]"
      >
        <img 
          src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&q=80&w=2000" 
          alt="Inspiring Mountain Landscape"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="card-label mx-auto w-fit mb-4"
        >
          Nuestra Filosofía
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-[100] tracking-[-2px] uppercase mb-8 leading-tight"
        >
          Donde el agua toca el cielo <br />
          <span className="italic">y el tiempo se detiene</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-white/70 max-w-2xl mx-auto text-lg font-light leading-relaxed"
        >
          Creemos que cada atardecer es una puerta hacia otro universo. Nuestras experiencias no son solo itinerarios, son capítulos de una historia que solo tú puedes escribir.
        </motion.p>
      </div>
    </section>
  );
}
