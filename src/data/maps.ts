import { MapDefinition } from '../types/game';

export const MAPS_DATA: Record<string, MapDefinition> = {
  // ==================== ZONE 1: KINGDOM HEARTLANDS ====================
  kingdom_fields: {
    id: 'kingdom_fields',
    name: 'Kingdom Fields',
    zone: 'Zone 1: Kingdom Heartlands',
    region: 'Kingdom Heartland',
    description: 'Verdant rolling plains leading to the Royal Citadel. Gentle curves with clear strategic defensive perimeters.',
    difficulty: 'easy',
    backgroundTheme: 'grass',
    pathWidth: 38,
    totalWaves: 25,
    startingGold: 650,
    startingLives: 100,
    paths: [
      [
        { x: 0, y: 160 },
        { x: 220, y: 160 },
        { x: 220, y: 380 },
        { x: 440, y: 380 },
        { x: 440, y: 180 },
        { x: 680, y: 180 },
        { x: 680, y: 460 },
        { x: 880, y: 460 },
        { x: 880, y: 320 },
        { x: 1000, y: 320 }
      ]
    ],
    obstacles: [
      { x: 120, y: 280, radius: 24, type: 'tree' },
      { x: 330, y: 100, radius: 28, type: 'rock' },
      { x: 330, y: 280, radius: 30, type: 'water' },
      { x: 560, y: 300, radius: 26, type: 'wall' },
      { x: 780, y: 280, radius: 24, type: 'tree' },
      { x: 560, y: 100, radius: 22, type: 'rock' }
    ]
  },

  royal_outpost: {
    id: 'royal_outpost',
    name: 'Royal Outpost Bastion',
    zone: 'Zone 1: Kingdom Heartlands',
    region: 'Citadel Gatekeeper',
    description: 'Fortified stone ramparts guarding the eastern bridge. Tight corridors allow high-efficiency Barracks and Catapult setups.',
    difficulty: 'medium',
    backgroundTheme: 'grass',
    pathWidth: 36,
    totalWaves: 30,
    startingGold: 680,
    startingLives: 100,
    paths: [
      [
        { x: 0, y: 300 },
        { x: 250, y: 300 },
        { x: 250, y: 140 },
        { x: 500, y: 140 },
        { x: 500, y: 460 },
        { x: 750, y: 460 },
        { x: 750, y: 300 },
        { x: 1000, y: 300 }
      ]
    ],
    obstacles: [
      { x: 375, y: 220, radius: 32, type: 'wall' },
      { x: 625, y: 380, radius: 32, type: 'wall' },
      { x: 120, y: 140, radius: 26, type: 'tree' },
      { x: 880, y: 140, radius: 26, type: 'tree' },
      { x: 500, y: 300, radius: 28, type: 'water' }
    ]
  },

  // ==================== ZONE 2: WHISPERING FOREST ====================
  whispering_forest: {
    id: 'whispering_forest',
    name: 'Whispering Forest',
    zone: 'Zone 2: Whispering Forest',
    region: 'Ancient Sylvan Woods',
    description: 'Enchanted woodland where the path splits into two separate lanes before converging at the ancient sanctuary.',
    difficulty: 'medium',
    backgroundTheme: 'forest',
    pathWidth: 34,
    totalWaves: 30,
    startingGold: 700,
    startingLives: 100,
    paths: [
      [
        { x: 0, y: 180 },
        { x: 200, y: 180 },
        { x: 320, y: 120 },
        { x: 520, y: 120 },
        { x: 680, y: 220 },
        { x: 820, y: 280 },
        { x: 1000, y: 280 }
      ],
      [
        { x: 0, y: 420 },
        { x: 200, y: 420 },
        { x: 320, y: 480 },
        { x: 520, y: 480 },
        { x: 680, y: 360 },
        { x: 820, y: 280 },
        { x: 1000, y: 280 }
      ]
    ],
    obstacles: [
      { x: 420, y: 280, radius: 38, type: 'tree' },
      { x: 240, y: 300, radius: 26, type: 'water' },
      { x: 600, y: 280, radius: 24, type: 'rock' },
      { x: 150, y: 100, radius: 28, type: 'tree' },
      { x: 750, y: 140, radius: 25, type: 'tree' },
      { x: 750, y: 440, radius: 25, type: 'tree' }
    ]
  },

  sylvan_canopy: {
    id: 'sylvan_canopy',
    name: 'Sylvan Canopy Maze',
    zone: 'Zone 2: Whispering Forest',
    region: 'Great World Tree Roots',
    description: 'A spiral winding grove around colossal ancient sequoias. Tight corners demand continuous splash and magic.',
    difficulty: 'hard',
    backgroundTheme: 'forest',
    pathWidth: 32,
    totalWaves: 35,
    startingGold: 720,
    startingLives: 90,
    paths: [
      [
        { x: 0, y: 100 },
        { x: 850, y: 100 },
        { x: 850, y: 500 },
        { x: 150, y: 500 },
        { x: 150, y: 240 },
        { x: 650, y: 240 },
        { x: 650, y: 380 },
        { x: 400, y: 380 },
        { x: 400, y: 310 },
        { x: 1000, y: 310 }
      ]
    ],
    obstacles: [
      { x: 500, y: 170, radius: 34, type: 'tree' },
      { x: 300, y: 310, radius: 28, type: 'water' },
      { x: 750, y: 370, radius: 30, type: 'tree' },
      { x: 500, y: 440, radius: 30, type: 'rock' }
    ]
  },

  // ==================== ZONE 3: FROSTPEAK GLACIERS ====================
  frozen_keep: {
    id: 'frozen_keep',
    name: 'Frozen Keep',
    zone: 'Zone 3: Frostpeak Glaciers',
    region: 'Frostpeak Glaciers',
    description: 'Permafrost tundra with narrow switchbacks and freezing gales. Chokepoints allow deadly frost & artillery synergy.',
    difficulty: 'hard',
    backgroundTheme: 'snow',
    pathWidth: 36,
    totalWaves: 35,
    startingGold: 750,
    startingLives: 80,
    paths: [
      [
        { x: 0, y: 120 },
        { x: 820, y: 120 },
        { x: 820, y: 260 },
        { x: 180, y: 260 },
        { x: 180, y: 420 },
        { x: 820, y: 420 },
        { x: 820, y: 540 },
        { x: 1000, y: 540 }
      ]
    ],
    obstacles: [
      { x: 500, y: 190, radius: 32, type: 'wall' },
      { x: 500, y: 340, radius: 32, type: 'wall' },
      { x: 300, y: 50, radius: 22, type: 'rock' },
      { x: 700, y: 50, radius: 22, type: 'rock' },
      { x: 80, y: 340, radius: 24, type: 'water' }
    ]
  },

  glacial_chasm: {
    id: 'glacial_chasm',
    name: 'Glacial Chasm Bridges',
    zone: 'Zone 3: Frostpeak Glaciers',
    region: 'Icebound Abyss',
    description: 'Two ice bridges spanning a bottomless crevasse. Enemies advance across both spans simultaneously.',
    difficulty: 'hard',
    backgroundTheme: 'snow',
    pathWidth: 34,
    totalWaves: 35,
    startingGold: 780,
    startingLives: 75,
    paths: [
      [
        { x: 0, y: 180 },
        { x: 300, y: 180 },
        { x: 500, y: 140 },
        { x: 700, y: 180 },
        { x: 1000, y: 180 }
      ],
      [
        { x: 0, y: 420 },
        { x: 300, y: 420 },
        { x: 500, y: 460 },
        { x: 700, y: 420 },
        { x: 1000, y: 420 }
      ]
    ],
    obstacles: [
      { x: 500, y: 300, radius: 50, type: 'water' }, // Bottomless crevasse
      { x: 150, y: 300, radius: 30, type: 'rock' },
      { x: 850, y: 300, radius: 30, type: 'rock' }
    ]
  },

  // ==================== ZONE 4: INFERNAL CALDERA ====================
  ashen_hellgate: {
    id: 'ashen_hellgate',
    name: 'Ashen Hellgate',
    zone: 'Zone 4: Infernal Caldera',
    region: 'Infernal Caldera',
    description: 'The gates of the Nether have breached. Molten fissures bisect the land as waves of demons emerge.',
    difficulty: 'nightmare',
    backgroundTheme: 'hell',
    pathWidth: 36,
    totalWaves: 40,
    startingGold: 850,
    startingLives: 60,
    paths: [
      [
        { x: 0, y: 200 },
        { x: 260, y: 200 },
        { x: 380, y: 300 },
        { x: 620, y: 300 },
        { x: 740, y: 180 },
        { x: 1000, y: 180 }
      ],
      [
        { x: 0, y: 440 },
        { x: 260, y: 440 },
        { x: 380, y: 300 },
        { x: 620, y: 300 },
        { x: 740, y: 440 },
        { x: 1000, y: 440 }
      ]
    ],
    obstacles: [
      { x: 500, y: 160, radius: 36, type: 'rock' },
      { x: 500, y: 440, radius: 36, type: 'rock' },
      { x: 200, y: 320, radius: 28, type: 'water' },
      { x: 800, y: 320, radius: 28, type: 'water' },
      { x: 100, y: 100, radius: 24, type: 'wall' }
    ]
  },

  brimstone_pit: {
    id: 'brimstone_pit',
    name: 'Brimstone Crucible',
    zone: 'Zone 4: Infernal Caldera',
    region: 'Throne of Baalor',
    description: 'Surrounded by bubbling lakes of brimstone lava. Fiends spawn from 3 distinct portals converging in the center.',
    difficulty: 'nightmare',
    backgroundTheme: 'hell',
    pathWidth: 32,
    totalWaves: 40,
    startingGold: 900,
    startingLives: 50,
    paths: [
      [
        { x: 0, y: 150 },
        { x: 350, y: 150 },
        { x: 500, y: 300 },
        { x: 800, y: 300 },
        { x: 1000, y: 300 }
      ],
      [
        { x: 0, y: 450 },
        { x: 350, y: 450 },
        { x: 500, y: 300 },
        { x: 800, y: 300 },
        { x: 1000, y: 300 }
      ]
    ],
    obstacles: [
      { x: 250, y: 300, radius: 45, type: 'water' }, // Lava lake
      { x: 650, y: 150, radius: 35, type: 'rock' },
      { x: 650, y: 450, radius: 35, type: 'rock' }
    ]
  },

  // ==================== ZONE 5: CELESTIAL VOID ====================
  astral_nexus: {
    id: 'astral_nexus',
    name: 'Astral Nexus Spire',
    zone: 'Zone 5: Celestial Void',
    region: 'Edge of Infinity',
    description: 'Floating celestial bridge suspended in cosmic ether. Cosmic horrors traverse dimensional warp points.',
    difficulty: 'nightmare',
    backgroundTheme: 'void',
    pathWidth: 36,
    totalWaves: 45,
    startingGold: 1000,
    startingLives: 50,
    paths: [
      [
        { x: 0, y: 300 },
        { x: 220, y: 160 },
        { x: 440, y: 440 },
        { x: 660, y: 160 },
        { x: 880, y: 440 },
        { x: 1000, y: 300 }
      ]
    ],
    obstacles: [
      { x: 330, y: 300, radius: 35, type: 'rock' },
      { x: 550, y: 300, radius: 35, type: 'rock' },
      { x: 770, y: 300, radius: 35, type: 'rock' },
      { x: 500, y: 100, radius: 28, type: 'water' }
    ]
  },

  // ==================== ZONE 6: TIDEBORNE SHORELINES ====================
  tideborne_coast: {
    id: 'tideborne_coast',
    name: 'Tideborne Shoals',
    zone: 'Zone 6: Sunken Reefs',
    region: 'Abyssal Coastline',
    description: 'Crashing ocean surges submerge coastal rocks. Aquatic tides enhance Merfolk water pressure and create wet combos.',
    difficulty: 'hard',
    backgroundTheme: 'grass',
    pathWidth: 38,
    totalWaves: 35,
    startingGold: 850,
    startingLives: 80,
    paths: [
      [
        { x: 0, y: 140 },
        { x: 260, y: 140 },
        { x: 340, y: 280 },
        { x: 180, y: 440 },
        { x: 480, y: 440 },
        { x: 620, y: 240 },
        { x: 800, y: 380 },
        { x: 1000, y: 380 }
      ]
    ],
    obstacles: [
      { x: 300, y: 350, radius: 34, type: 'water' },
      { x: 550, y: 160, radius: 30, type: 'water' },
      { x: 700, y: 480, radius: 28, type: 'rock' },
      { x: 140, y: 260, radius: 24, type: 'tree' }
    ]
  },

  // ==================== ZONE 7: STORMFORGED PEAKS ====================
  storm_peaks: {
    id: 'storm_peaks',
    name: 'Stormforged Crags',
    zone: 'Zone 7: Thunder Mountain',
    region: 'Stormforged Citadel',
    description: 'High-altitude crags struck by perpetual thunderbolts. Conductive ores channel lightning strikes across marching hordes.',
    difficulty: 'nightmare',
    backgroundTheme: 'snow',
    pathWidth: 36,
    totalWaves: 40,
    startingGold: 950,
    startingLives: 75,
    paths: [
      [
        { x: 0, y: 220 },
        { x: 240, y: 220 },
        { x: 380, y: 380 },
        { x: 600, y: 140 },
        { x: 780, y: 460 },
        { x: 920, y: 280 },
        { x: 1000, y: 280 }
      ]
    ],
    obstacles: [
      { x: 260, y: 380, radius: 32, type: 'rock' },
      { x: 500, y: 260, radius: 30, type: 'wall' },
      { x: 700, y: 220, radius: 26, type: 'rock' },
      { x: 860, y: 420, radius: 28, type: 'rock' }
    ]
  },

  // ==================== ZONE 8: THRONE OF ETERNIA ====================
  throne_of_eternia: {
    id: 'throne_of_eternia',
    name: 'Sanctum of Eternia',
    zone: 'Zone 8: High Divine Citadel',
    region: 'Sacred Heart of the Realm',
    description: 'The golden throne room where divine light and apocalyptic shadow collide. The ultimate crucible for the greatest tacticians.',
    difficulty: 'nightmare',
    backgroundTheme: 'void',
    pathWidth: 38,
    totalWaves: 50,
    startingGold: 1200,
    startingLives: 100,
    paths: [
      [
        { x: 0, y: 160 },
        { x: 260, y: 160 },
        { x: 380, y: 300 },
        { x: 240, y: 440 },
        { x: 500, y: 480 },
        { x: 740, y: 440 },
        { x: 620, y: 300 },
        { x: 740, y: 160 },
        { x: 1000, y: 160 }
      ],
      [
        { x: 0, y: 440 },
        { x: 240, y: 440 },
        { x: 500, y: 300 },
        { x: 760, y: 440 },
        { x: 1000, y: 440 }
      ]
    ],
    obstacles: [
      { x: 500, y: 150, radius: 38, type: 'wall' },
      { x: 500, y: 300, radius: 28, type: 'water' },
      { x: 200, y: 300, radius: 30, type: 'rock' },
      { x: 800, y: 300, radius: 30, type: 'rock' }
    ]
  }
};
