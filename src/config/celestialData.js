export const sunData = {
  id: 'sun',
  name: 'The Sun',
  radius: 6.0,
  textureUrl: '/textures/sunmap.jpg',
  defaultColor: '#ffaa00',
  type: 'Yellow Dwarf',
  diameter: '1,392,700 km',
  temp: '5,500 °C',
  moons: 0,
  audioAsset: 'solar_wind',
  info: 'The central star of our solar system.',
  events: [{ year: -10000, text: "☀️ Powering the solar system with core nuclear fusion engine metrics." }]
};

export const celestialPlanets = [
  {
    id: 'mercury',
    name: 'Mercury',
    type: 'Terrestrial',
    radius: 0.6,
    textureUrl: '/textures/mercurymap.jpg',
    defaultColor: '#888888',
    distance: 35,
    speed: 0.03,
    diameter: '4,879 km',
    temp: '167 °C',
    moons: 0,
    audioAsset: 'magnetic_crackle',
    info: { type: 'Terrestrial', temp: '167 °C', diameter: '4,879 km' },
    subMoons: [],
    events: [{ year: 1974, text: "🛰️ Mariner 10 captures first close-up surface map." }]
  },
  {
    id: 'venus',
    name: 'Venus',
    type: 'Terrestrial',
    radius: 1.2,
    textureUrl: '/textures/venusmap.jpg',
    defaultColor: '#e3bb76',
    distance: 65,
    speed: 0.02,
    diameter: '12,104 km',
    temp: '464 °C',
    moons: 0,
    audioAsset: 'acid_green_hiss',
    info: { type: 'Terrestrial', temp: '464 °C', diameter: '12,104 km' },
    subMoons: [],
    events: [{ year: 1970, text: "🛬 Venera 7 achieves first survival landing on surface." }]
  },
  {
    id: 'earth',
    name: 'Earth',
    type: 'Terrestrial',
    radius: 1.5,
    textureUrl: '/textures/earthmap1k.jpg',
    defaultColor: '#2233ff',
    distance: 105,
    speed: 0.015,
    diameter: '12,742 km',
    temp: '15 °C',
    moons: 1,
    audioAsset: 'earth_ambient',
    info: { type: 'Terrestrial', temp: '15 °C', diameter: '12,742 km' },
    subMoons: [
      { name: 'Moon', radius: 0.4, distance: 6.5, speed: 0.04, textureUrl: '/textures/moonmap1k.jpg', defaultColor: '#64748b', visibleAfter: -20000 }
    ],
    satellites: [
      { name: 'ISS', radius: 0.03, distance: 4.6, speed: 0.09, textureUrl: '', defaultColor: '#06b6d4', visibleAfter: 1998 }
    ],
    events: [
      { year: -4000, text: "🦣 Final extinction of the Woolly Mammoth on Wrangel Island." },
      { year: 1969, text: "👨‍🚀 Apollo 11 lands; humans walk on the lunar surface." },
      { year: 2015, text: "🌀 Hurricane Patricia logs highest global wind speed: 345 km/h." }
    ]
  },
  {
    id: 'mars',
    name: 'Mars',
    type: 'Terrestrial',
    radius: 0.9,
    textureUrl: '/textures/marsmap1k.jpg',
    defaultColor: '#c1440e',
    distance: 150,
    speed: 0.012,
    diameter: '6,779 km',
    temp: '-62 °C',
    moons: 2,
    audioAsset: 'desert_wind',
    info: { type: 'Terrestrial', temp: '-62 °C', diameter: '6,779 km' },
    subMoons: [
      { name: 'Phobos', radius: 0.05, distance: 4.0, speed: 0.08, textureUrl: '', defaultColor: '#4b5563', visibleAfter: 1877 },
      { name: 'Deimos', radius: 0.04, distance: 5.5, speed: 0.06, textureUrl: '', defaultColor: '#374151', visibleAfter: 1877 }
    ],
    events: [
      { year: 1877, text: "🔭 Asaph Hall discovers Phobos and Deimos moons." },
      { year: 2021, text: "🤖 Perseverance Rover lands in Jezero Crater to seek life." }
    ]
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'Gas Giant',
    radius: 3.5,
    textureUrl: '/textures/jupitermap.jpg',
    defaultColor: '#b07f35',
    distance: 220,
    speed: 0.008,
    diameter: '139,820 km',
    temp: '-108 °C',
    moons: 95,
    audioAsset: 'gas_giant_reverb',
    info: { type: 'Gas Giant', temp: '-108 °C', diameter: '139,820 km' },
    subMoons: [
      { name: 'Io', radius: 0.11, distance: 11.6, speed: 0.05, textureUrl: '', defaultColor: '#ca8a04', visibleAfter: 1610 },
      { name: 'Europa', radius: 0.09, distance: 13.9, speed: 0.04, textureUrl: '', defaultColor: '#94a3b8', visibleAfter: 1610 },
      { name: 'Ganymede', radius: 0.15, distance: 16.8, speed: 0.03, textureUrl: '', defaultColor: '#64748b', visibleAfter: 1610 },
      { name: 'Callisto', radius: 0.13, distance: 19.6, speed: 0.02, textureUrl: '', defaultColor: '#475569', visibleAfter: 1610 }
    ],
    events: [
      { year: 1665, text: "🔴 Great Red Spot megastorm first officially documented." },
      { year: 1979, text: "🚀 Voyager 1 sweeps past and uncovers active Jovian rings." }
    ]
  },
  {
    id: 'saturn',
    name: 'Saturn',
    type: 'Gas Giant',
    radius: 2.9,
    textureUrl: '/textures/saturnmap.jpg',
    defaultColor: '#e2bf7d',
    distance: 300,
    speed: 0.005,
    diameter: '116,460 km',
    temp: '-139 °C',
    moons: 146,
    hasRings: true,
    audioAsset: 'ring_resonance',
    info: { type: 'Gas Giant', temp: '-139 °C', diameter: '116,460 km' },
    subMoons: [
      { name: 'Titan', radius: 0.14, distance: 13.3, speed: 0.03, textureUrl: '', defaultColor: '#ca8a04', visibleAfter: 1655 },
      { name: 'Rhea', radius: 0.07, distance: 15.6, speed: 0.025, textureUrl: '', defaultColor: '#cbd5e1', visibleAfter: 1672 }
    ],
    events: [{ year: 1659, text: "🪐 Christiaan Huygens identifies the exact geometry of Saturn's rings." }]
  },
  {
    id: 'uranus',
    name: 'Uranus',
    type: 'Ice Giant',
    radius: 2.0,
    textureUrl: '/textures/uranusmap.jpg',
    defaultColor: '#70bcf4',
    distance: 370,
    speed: 0.003,
    diameter: '50,724 km',
    temp: '-197 °C',
    moons: 28,
    audioAsset: 'ice_shear',
    info: { type: 'Ice Giant', temp: '-197 °C', diameter: '50,724 km' },
    subMoons: [{ name: 'Titania', radius: 0.06, distance: 8.7, speed: 0.02, textureUrl: '', defaultColor: '#94a3b8', visibleAfter: 1787 }],
    events: [{ year: 1781, text: "📜 William Herschel logs Uranus as an official planet." }]
  },
  {
    id: 'neptune',
    name: 'Neptune',
    type: 'Ice Giant',
    radius: 1.9,
    textureUrl: '/textures/neptunemap.jpg',
    defaultColor: '#3f54ba',
    distance: 440,
    speed: 0.002,
    diameter: '49,244 km',
    temp: '-201 °C',
    moons: 16,
    audioAsset: 'supersonic_winds',
    info: { type: 'Ice Giant', temp: '-201 °C', diameter: '49,244 km' },
    subMoons: [{ name: 'Triton', radius: 0.08, distance: 9.2, speed: 0.025, textureUrl: '', defaultColor: '#cbd5e1', visibleAfter: 1846 }],
    events: [{ year: 1846, text: "🌌 Mathematical predictions lead directly to locating Neptune." }]
  }
];

export const timelineMilestones = [
  { year: -4000, label: "Mammoth Extinction", targetId: "earth" },
  { year: 1610, label: "Galileo Optics", targetId: "saturn" },
  { year: 1665, label: "Great Red Spot Found", targetId: "jupiter" },
  { year: 1877, label: "Mars Moons Found", targetId: "mars" },
  { year: 1969, label: "Moon Landing", targetId: "earth" },
  { year: 1998, label: "ISS Assembly", targetId: "earth" },
  { year: 2026, label: "Present Day", targetId: "sun" }
];
