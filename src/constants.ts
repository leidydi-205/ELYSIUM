export const DESTINATIONS = [
  {
    id: 'beach-1',
    title: 'Islas de Cristal',
    category: 'Playas paradisíacas',
    image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&q=80&w=800',
    price: 'Desde $1,200',
    tag: 'Top vendido',
    description: 'Aguas tan claras que parecen inexistentes. Un refugio de paz absoluta.'
  },
  {
    id: 'mountain-1',
    title: 'Picos de Aura',
    category: 'Montañas mágicas',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    price: 'Desde $1,500',
    tag: 'Aventura extrema',
    description: 'Donde las nubes se tiñen de colores neón al atardecer.'
  },
  {
    id: 'jungle-1',
    title: 'Selva Bioluminiscente',
    category: 'Selvas exóticas',
    image: 'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&q=80&w=800',
    price: 'Desde $1,800',
    tag: 'Experiencia VIP',
    description: 'Camina entre vegetación que brilla con luz propia bajo la luna.'
  },
  {
    id: 'exclusive-1',
    title: 'Neo Tokyo Skyview',
    category: 'Destinos exclusivos',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=800',
    price: 'Desde $3,500',
    tag: 'Elysium Prime',
    description: 'Lujo en las alturas con una vista que desafía la realidad.'
  }
];

export const EXPERIENCES = [
  {
    id: 'lux',
    title: 'Viajes de Lujo',
    description: 'Exclusividad total sin límites.',
    icon: 'Gem'
  },
  {
    id: 'adv',
    title: 'Aventura Extrema',
    description: 'Desafía tus miedos en entornos hostiles.',
    icon: 'Compass'
  },
  {
    id: 'rom',
    title: 'Escapadas Románticas',
    description: 'Conexión profunda en lugares sagrados.',
    icon: 'Heart'
  },
  {
    id: 'well',
    title: 'Bienestar & Relajación',
    description: 'Reencuentra tu centro en el silencio.',
    icon: 'Sparkles'
  }
];

export const PRICING_PLANS = [
  {
    name: 'Básico',
    price: '$999',
    features: ['Vuelos incluidos', 'Hospitaje estándar', 'Guía grupal', 'Acceso a destinos base'],
    buttonText: 'Empezar aventura'
  },
  {
    name: 'Premium',
    price: '$2,499',
    features: ['Vuelos en Business', 'Hospitaje de lujo', 'Guía privado', 'Acceso exclusivo a eventos', 'Seguros VIP'],
    buttonText: 'Reserva Premium',
    highlight: true
  },
  {
    name: 'Elysium VIP',
    price: '$5,999',
    features: ['Vuelos en Jet Privado', 'Villas ultramodernas', 'Conserje 24/7', 'Experiencias personalizadas AI', 'Acceso a sitios restringidos'],
    buttonText: 'Ser un VIP'
  }
];
