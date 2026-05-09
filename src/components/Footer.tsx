import { Compass, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <Compass className="text-[#00f2ff]" />
            <span className="text-xl font-[200] tracking-[8px] uppercase glow-text">Elysium</span>
          </div>
          <p className="text-white/40 text-sm font-light leading-relaxed mb-8">
            Diseñando momentos que desafían la realidad desde 2042. Líderes mundiales en destinos inmersivos y lujo futurista.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-white/40 hover:text-cyan-400 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-white/40 hover:text-cyan-400 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-white/40 hover:text-cyan-400 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-white/40 hover:text-cyan-400 transition-colors"><Youtube size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Descubrir</h4>
          <ul className="space-y-4 text-sm text-white/40 font-light">
            <li><a href="#" className="hover:text-white transition-colors">Destinos</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Aventuras</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Exclusiones VIP</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Mapa Estelar</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Soporte</h4>
          <ul className="space-y-4 text-sm text-white/40 font-light">
            <li><a href="#" className="hover:text-white transition-colors">Centro de Ayuda</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Seguros de Viaje</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Políticas de Privacidad</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Términos del Servicio</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Boletín</h4>
          <p className="text-xs text-white/40 mb-4 italic">Recibe coordenadas de nuevos mundos.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email"
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-cyan-400 flex-1"
            />
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-all">
              →
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/20 uppercase tracking-[0.2em]">
        <p>© 2026 ELYSIUM DESTINATIONS. EL MUNDO... COMO NUNCA LO IMAGINASTE.</p>
        <div className="flex gap-8">
          <a href="#">COOKIES</a>
          <a href="#">PRIVACIDAD</a>
          <a href="#">LEGAL</a>
        </div>
      </div>
    </footer>
  );
}
