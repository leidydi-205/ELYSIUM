import { motion } from 'motion/react';
import { PRICING_PLANS } from '../constants';
import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="precios" className="py-32 px-6 bg-[#020408] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="card-label mx-auto w-fit">Estatus de Membresía</span>
          <h2 className="text-4xl md:text-6xl font-[100] tracking-[-2px] mb-6 uppercase">Membresías</h2>
          <p className="text-white/40 max-w-2xl mx-auto font-light text-sm uppercase tracking-[4px]">
            Elige el nivel de inmersión que deseas para tu próximo escape de la realidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`p-10 flex flex-col glass-card ${
                plan.highlight 
                ? 'relative shadow-[0_0_40px_rgba(0,242,255,0.1)] !border-[#00f2ff]' 
                : ''
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-400 text-black text-[10px] font-black uppercase rounded-full">
                  Más Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-white/40 text-sm italic"> / viaje</span>
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm text-white/70 font-light">
                    <Check size={16} className="text-cyan-400 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all ${
                plan.highlight 
                ? 'bg-cyan-400 text-black hover:scale-[1.02] shadow-lg' 
                : 'border border-white/10 hover:border-white'
              }`}>
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
