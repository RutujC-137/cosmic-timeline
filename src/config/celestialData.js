export const celestialPlanets = [
  {
    id: 'mercury',
    name: 'Mercury',
    radius: 0.38,
    distance: 5.5,
    speed: 0.03,
    color: '#9ca3af',
    texture: '/textures/mercurymap.jpg',
    moons: [],
    info: {
      type: 'Terrestrial',
      temp: '167°C',
      gravity: '3.7 m/s²',
      mass: '3.3011 × 10²³ kg',
      diameter: '4,879 km',
      density: '5.427 g/cm³',
      pressure: 'Minimal (Exosphere)',
      escapeVel: '4.25 km/s'
    },
    timeline: [
      { year: 1974, title: "Mariner 10 Flyby", description: "Captured close-up images of Mercury's cratered surface.", category: "Exploration", sticker: "🛰️" }
    ]
  },
  {
    id: 'venus',
    name: 'Venus',
    radius: 0.62,
    distance: 8.0,
    speed: 0.02,
    color: '#eab308',
    texture: '/textures/venusmap.jpg',
    moons: [],
    info: {
      type: 'Terrestrial',
      temp: '464°C',
      gravity: '8.87 m/s²',
      mass: '4.8675 × 10²⁴ kg',
      diameter: '12,104 km',
      density: '5.243 g/cm³',
      pressure: '92 atm (CO₂ Matrix)',
      escapeVel: '10.36 km/s'
    },
    timeline: [
      { year: 1970, title: "Venera 7 Landing", description: "Transmitted telemetry directly from the corrosive Venusian crust.", category: "Research", sticker: "🛬" }
    ]
  },
  {
    id: 'earth',
    name: 'Earth',
    radius: 0.65,
    distance: 11.5,
    speed: 0.015,
    color: '#0284c7',
    texture: '/textures/earthmap1k.jpg',
    moons: [{ name: 'Moon', radius: 0.14, offset: 1.1, speed: 0.04,     texture: '/textures/moonmap1k.jpg' }],
    info: {
      type: 'Terrestrial',
      temp: '15°C',
      gravity: '9.81 m/s²',
      mass: '5.9722 × 10²⁴ kg',
      diameter: '12,742 km',
      density: '5.514 g/cm³',
      pressure: '1 atm (N₂/O₂ Split)',
      escapeVel: '11.19 km/s'
    },
    timeline: [
      { year: 1969, title: "Apollo 11 Mission", description: "Human lunar lander settles successfully onto the Sea of Tranquility.", category: "Milestone", sticker: "👨‍🚀" }
    ]
  },
  {
    id: 'mars',
    name: 'Mars',
    radius: 0.48,
    distance: 15.0,
    speed: 0.012,
    color: '#dc2626',
    texture: '/textures/marsmap1k.jpg',
    moons: [
      { name: 'Phobos', radius: 0.05, offset: 0.7, speed: 0.08 },
      { name: 'Deimos', radius: 0.04, offset: 1.0, speed: 0.06 }
    ],
    info: {
      type: 'Terrestrial',
      temp: '-62°C',
      gravity: '3.71 m/s²',
      mass: '6.4171 × 10²³ kg',
      diameter: '6,779 km',
      density: '3.933 g/cm³',
      pressure: '0.006 atm (Thin CO₂)',
      escapeVel: '5.03 km/s'
    },
    timeline: [
      { year: 2021, title: "Perseverance Rover", description: "Touchdown inside Jezero Crater to hunt for ancient biosignatures.", category: "Discovery", sticker: "🤖" }
    ]
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    radius: 1.4,
    distance: 20.0,
    speed: 0.008,
    color: '#f97316',
    texture: '/textures/jupitermap.jpg',
    moons: [
      { name: 'Io', radius: 0.1, offset: 2.0, speed: 0.03 },
      { name: 'Europa', radius: 0.09, offset: 2.6, speed: 0.025 },
      { name: 'Ganymede', radius: 0.15, offset: 3.2, speed: 0.02 },
      { name: 'Callisto', radius: 0.14, offset: 3.8, speed: 0.018 }
    ],
    info: {
      type: 'Gas Giant',
      temp: '-108°C',
      gravity: '24.79 m/s²',
      mass: '1.8982 × 10²⁷ kg',
      diameter: '139,820 km',
      density: '1.326 g/cm³',
      pressure: 'Baroclinic Cloud Deck',
      escapeVel: '59.5 km/s'
    },
    timeline: [
      { year: 1610, title: "Galilean Moons Mapped", description: "Galileo uncovers satellite tracks moving around an alien planetary frame.", category: "Discovery", sticker: "🔭" }
    ]
  },
  {
    id: 'saturn',
    name: 'Saturn',
    radius: 1.2,
    distance: 26.0,
    speed: 0.005,
    color: '#fef08a',
    hasRings: true,
    texture: '/textures/saturnmap.jpg',
    moons: [
      { name: 'Titan', radius: 0.14, offset: 2.2, speed: 0.02 },
      { name: 'Rhea', radius: 0.08, offset: 2.8, speed: 0.018 },
      { name: 'Dione', radius: 0.06, offset: 3.4, speed: 0.016 },
      { name: 'Tethys', radius: 0.05, offset: 4.0, speed: 0.014 }
    ],
    info: {
      type: 'Gas Giant',
      temp: '-139°C',
      gravity: '10.44 m/s²',
      mass: '5.6834 × 10²⁶ kg',
      diameter: '116,460 km',
      density: '0.687 g/cm³',
      pressure: 'Super-Critical Fluid Layers',
      escapeVel: '35.5 km/s'
    },
    timeline: [
      { year: 2004, title: "Cassini Orbit Integration", description: "Deep spacecraft tracking reveals complex ring splits and methane configurations.", category: "Research", sticker: "🛰️" }
    ]
  },
  {
    id: 'uranus',
    name: 'Uranus',
    radius: 0.9,
    distance: 31.0,
    speed: 0.003,
    color: '#22d3ee',
    texture: '/textures/uranusmap.jpg',
    moons: [
      { name: 'Titania', radius: 0.08, offset: 2.0, speed: 0.015 },
      { name: 'Oberon', radius: 0.07, offset: 2.6, speed: 0.012 }
    ],
    info: {
      type: 'Ice Giant',
      temp: '-197°C',
      gravity: '8.69 m/s²',
      mass: '8.6810 × 10²⁵ kg',
      diameter: '50,724 km',
      density: '1.270 g/cm³',
      pressure: 'Methane Ice Cloud Core',
      escapeVel: '21.3 km/s'
    },
    timeline: [
      { year: 1781, title: "Systemic Mapping Discovery", description: "William Herschel logs a faint, slow outer gas signature.", category: "Discovery", sticker: "📜" }
    ]
  },
  {
    id: 'neptune',
    name: 'Neptune',
    radius: 0.88,
    distance: 36.0,
    speed: 0.002,
    color: '#3b82f6',
    texture: '/textures/neptunemap.jpg',
    moons: [
      { name: 'Triton', radius: 0.09, offset: 2.0, speed: 0.01 }
    ],
    info: {
      type: 'Ice Giant',
      temp: '-201°C',
      gravity: '11.15 m/s²',
      mass: '1.0241 × 10²⁵ kg',
      diameter: '49,244 km',
      density: '1.638 g/cm³',
      pressure: '100+ kbar Fluid Mantle',
      escapeVel: '23.5 km/s'
    },
    timeline: [
      { year: 1989, title: "Voyager 2 Cosmic Flyby", description: "Deep telemetry sweeps close past the Great Dark Spot atmosphere layers.", category: "Exploration", sticker: "🚀" }
    ]
  }
];

export const sunData = {
  id: 'sun',
  name: 'The Sun',
  radius: 2.2,
  info: {
    type: 'Yellow Dwarf (G2V)',
    temp: '5,500 °C (Surface)',
    gravity: '274 m/s²',
    mass: '1.989 × 10³⁰ kg',
    diameter: '1,392,700 km',
    density: '1.408 g/cm³',
    pressure: '247.7 billion atm',
    escapeVel: '615 km/s'
  },
  timeline: [
    { year: 1995, title: "SOHO Launch", description: "Solar and Heliospheric Observatory begins uninterrupted core stream data capturing.", category: "Research", sticker: "☀️" }
  ]
};
