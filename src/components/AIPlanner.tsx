import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Send, Loader2, Plane } from 'lucide-react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function AIPlanner() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<null | { destination: string; description: string; why: string }>(null);

  const handlePlan = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analiza la personalidad del usuario basada en esta frase: "${input}". 
        RECOMIENDA un destino de viaje ficticio o real pero con un toque futurista.
        Responde exclusivamente en formato JSON con las llaves: 
        "destination" (nombre del lugar), 
        "description" (una frase poética del lugar), 
        "why" (por qué encaja con su personalidad).
        Usa español.`,
        config: {
            responseMimeType: 'application/json'
        }
      });
      
      const res = JSON.parse(response.text || '{}');
      setRecommendation(res);
    } catch (error) {
       console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
          alt="Digital World Plane"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 aurora-bg opacity-50" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto glass-card p-8 md:p-20 shadow-[0_0_50px_rgba(0,243,255,0.05)]">
        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="inline-block p-4 rounded-full bg-[#00f2ff]/10 text-[#00f2ff] mb-6"
          >
            <Sparkles size={32} />
          </motion.div>
          <span className="card-label mx-auto w-fit">Consulta por Inteligencia Artificial</span>
          <h2 className="text-3xl md:text-5xl font-[100] tracking-[-1px] mb-4 uppercase">¿A dónde te lleva tu alma?</h2>
          <p className="text-white/40 font-light max-w-lg mx-auto text-sm uppercase tracking-[2px]">
            Dile a nuestra IA cómo te sientes hoy o qué buscas en tu vida, y diseñaremos tu próxima coordenada.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ej: Busco paz, quiero ver luces neón y sentir el viento del mar..."
            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-400 transition-colors text-white placeholder:text-white/20"
          />
          <button
            onClick={handlePlan}
            disabled={loading}
            className="neon-button !rounded-2xl px-8 flex items-center justify-center gap-2 group disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <><Send size={18} /> Planear</>}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {recommendation && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/5 border border-cyan-500/30 rounded-3xl p-8 text-center relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 blur-[60px]" />
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 text-cyan-400 mb-2 font-mono text-sm tracking-widest uppercase">
                    <Plane size={16} />
                    <span>Tu Destino Elysium</span>
                </div>
                <h3 className="text-4xl font-bold text-white mb-4 glow-text uppercase">{recommendation.destination}</h3>
                <p className="text-white/80 italic text-xl mb-6 font-light">"{recommendation.description}"</p>
                <div className="h-[1px] w-20 bg-cyan-500/50 mx-auto mb-6" />
                <p className="text-white/50 text-sm leading-relaxed max-w-md mx-auto">
                  {recommendation.why}
                </p>
                <button className="mt-8 px-6 py-2 rounded-full border border-cyan-400/30 text-xs font-bold uppercase hover:bg-cyan-400 hover:text-black transition-all">
                  Reservar esta cápsula
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
