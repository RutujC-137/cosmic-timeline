// src/config/celestialData.js

export const celestialPlanets = [
  {
    id: 'mercury',
    name: 'Mercury',
    radius: 0.35,
    distance: 3.5,
    speed: 0.04,
    color: '#9ca3af',
    texture: 'https://threejs.org/examples/textures/planets/earth_specular_2048.jpg', // Placeholder fallback
    moons: [],
    timeline: [
      { year: 1974, title: "Mariner 10 Flyby", description: "First spacecraft to capture close-up images of Mercury's cratered surface.", category: "Exploration", sticker: "🛰️" }
    ]
  },
  {
    id: 'venus',
    name: 'Venus',
    radius: 0.5,
    distance: 4.8,
    speed: 0.015,
    color: '#eab308',
    texture: 'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
    moons: [],
    timeline: [
      { year: 1970, title: "Venera 7 Landing", description: "First atmospheric data transmitted directly back from the hellish Venusian surface.", category: "Research", sticker: "🛬" }
    ]
  },
  {
    id: 'earth',
    name: 'Earth',
    radius: 0.55,
    distance: 6.2,
    speed: 0.01,
    color: '#0284c7',
    texture: 'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
    moons: [{ name: 'Moon', radius: 0.12, offset: 0.9, speed: 0.08, texture: 'https://threejs.org/examples/textures/planets/moon_1024.jpg' }],
    timeline: [
      { year: 2022, title: "Omicron Tracking Matrix", description: "Global health operations scale up monitoring over modern bio-networks.", category: "Disease", sticker: "🦠" },
      { year: 1969, title: "Apollo 11 Mission", description: "Human lunar lander settles successfully onto the Sea of Tranquility.", category: "Milestone", sticker: "👨‍🚀" }
    ]
  },
  {
    id: 'mars',
    name: 'Mars',
    radius: 0.45,
    distance: 7.6,
    speed: 0.008,
    color: '#dc2626',
    texture: 'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
    moons: [{ name: 'Phobos', radius: 0.05, offset: 0.6, speed: 0.12 }, { name: 'Deimos', radius: 0.04, offset: 0.8, speed: 0.09 }],
    timeline: [
      { year: 2021, title: "Perseverance Rover", description: "Touchdown inside Jezero Crater to hunt for ancient biosignatures.", category: "Discovery", sticker: "🤖" }
    ]
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    radius: 1.1,
    distance: 11.5, // Shifted out way past the asteroid belt
    speed: 0.002,
    color: '#f97316',
    texture: 'https://gcore.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/jupiter.jpg',
    moons: [{ name: 'Io', radius: 0.1, offset: 1.6, speed: 0.05 }, { name: 'Europa', radius: 0.09, offset: 2.0, speed: 0.03 }],
    timeline: [
      { year: 1610, title: "Galilean Moons Mapped", description: "Galileo uncovers satellite tracks moving around an alien planetary frame.", category: "Discovery", sticker: "🔭" }
    ]
  },
  {
    id: 'saturn',
    name: 'Saturn',
    radius: 0.95,
    distance: 14.5,
    speed: 0.0009,
    color: '#fef08a',
    hasRings: true,
    moons: [{ name: 'Titan', radius: 0.14, offset: 1.8, speed: 0.04 }],
    timeline: [
      { year: 2004, title: "Cassini Orbit Integration", description: "Deep spacecraft tracking reveals complex ring splits and methane sea configurations.", category: "Research", sticker: "🛰️" }
    ]
  },
  {
    id: 'uranus',
    name: 'Uranus',
    radius: 0.75,
    distance: 18.0,
    speed: 0.0004,
    color: '#22d3ee',
    timeline: [
      { year: 1781, title: "Systemic Mapping Discovery", description: "William Herschel logs a faint, slow outer gas signature using custom mirror arrays.", category: "Discovery", sticker: "📜" }
    ]
  },
  {
    id: 'neptune',
    name: 'Neptune',
    radius: 0.72,
    distance: 21.0,
    speed: 0.0002,
    color: '#3b82f6',
    timeline: [
      { year: 1989, title: "Voyager 2 Cosmic Flyby", description: "Deep telemetry sweeps sweep close past the Great Dark Spot atmosphere layers.", category: "Exploration", sticker: "🚀" }
    ]
  }
];