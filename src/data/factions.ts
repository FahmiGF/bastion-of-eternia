import { Faction, FactionDefinition } from '../types/game';

export const FACTIONS_DATA: Record<Faction, FactionDefinition> = {
  solaris: {
    id: 'solaris',
    name: 'Kingdom of Solaris',
    title: 'Crown Holy Vanguard',
    icon: '👑',
    color: '#eab308',
    description: 'Disciplined human knights, militia squires, and castle defenders dedicated to the preservation of the Realm.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Royal Formation',
        description: 'Barracks soldiers gain +15% Max HP and +3 Armor.'
      },
      {
        requiredCount: 4,
        name: 'Ironclad Phalanx',
        description: 'Soldiers block +1 additional monster and reflect 20% physical damage back to attackers.'
      }
    ]
  },

  sylvan: {
    id: 'sylvan',
    name: 'Sylvan Concord',
    title: 'Woodland Rangers & Fey',
    icon: '🍃',
    color: '#22c55e',
    description: 'Elven scouts, druids, and woodland marksmen guarding ancient sacred glades with lethal bowmanship.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Sylvan Stride',
        description: 'Increases attack range of all friendly ranged units by +25.'
      },
      {
        requiredCount: 4,
        name: 'All-Seeing Grove',
        description: 'All deployed towers gain innate Camo / Stealth Detection and +15% attack speed.'
      }
    ]
  },

  infernal: {
    id: 'infernal',
    name: 'Infernal Netherguard',
    title: 'Demons & Dark Summoners',
    icon: '🔥',
    color: '#ef4444',
    description: 'Lords of the Abyss wielding destructive hellfire, sacrifice rituals, and apocalyptic True damage.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Brimstone Pact',
        description: 'Fire & burn attacks deal +25% increased damage and strip enemy armor.'
      },
      {
        requiredCount: 3,
        name: 'Soul Harvest',
        description: 'Critical hits deal True damage; defeated enemies yield +2 bonus Gold.'
      }
    ]
  },

  arcane: {
    id: 'arcane',
    name: 'Citadel Academia',
    title: 'Masters of High Sorcery',
    icon: '🔮',
    color: '#a855f7',
    description: 'Scholars of the mystical arts, manipulating lightning, ice, and cosmic gravitational singularities.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Mana Resonance',
        description: '+1 Pierce to all magical spells and +20% splash impact radius.'
      },
      {
        requiredCount: 3,
        name: 'Chrono Warp',
        description: 'Reduces the cooldowns of all active hero and tower abilities by 20%.'
      }
    ]
  },

  mercenary: {
    id: 'mercenary',
    name: 'Trade Guild & Outlaws',
    title: 'Fortune Seekers & Beast Tamers',
    icon: '💰',
    color: '#f59e0b',
    description: 'Sellswords, merchants, bards, and wild dragon masters fueled by boundless ambition and profit.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Golden Tithe',
        description: '+25% Gold generated at the conclusion of each wave.'
      },
      {
        requiredCount: 4,
        name: 'Trade Guild Monopoly',
        description: 'All tower purchases and upgrades cost 15% less Gold in-match.'
      }
    ]
  },

  tideborne: {
    id: 'tideborne',
    name: 'Tideborne Dominions',
    title: 'Abyssal Merfolk & Ocean Elementals',
    icon: '🌊',
    color: '#06b6d4',
    description: 'Ancient rulers of the oceanic depths who wash away enemy advances with torrents, whirlpools, and wet drenching strikes.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Tidal Surging',
        description: 'Water attacks apply "Wet" status to enemies and knock small creeps backward on the path.'
      },
      {
        requiredCount: 4,
        name: 'Maelstrom Vortex',
        description: 'Striking Wet enemies with Lightning or Frost triggers Electrocute / Shatter combos dealing 2.5x Critical Damage!'
      }
    ]
  },

  stormforged: {
    id: 'stormforged',
    name: 'Stormforged Clan',
    title: 'Dwarven Mechanists & Runegolems',
    icon: '⚡',
    color: '#e0e7ff',
    description: 'Deep mountain dwarven artisans and galvanic golem creators harnessing perpetual lightning, electrified traps, and siege dynamos.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Static Overcharge',
        description: 'Lightning attacks chain to +2 additional targets and have a 25% chance to stun.'
      },
      {
        requiredCount: 4,
        name: 'Superconductor Matrix',
        description: 'All Stormforged and mechanical towers gain +30% attack speed and emit a continuous electrifying defense field.'
      }
    ]
  },

  ironclad: {
    id: 'ironclad',
    name: 'Ironclad Dominion',
    title: 'Dwarven Heavy Siege & Steamworks',
    icon: '⚙️',
    color: '#64748b',
    description: 'Masters of reinforced armor, pneumatic artillery, and heavy siege engines designed to withstand endless demonic onslaughts.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Armor Fortification',
        description: 'Siege and physical towers gain +25% damage and ignore 40% of enemy armor.'
      },
      {
        requiredCount: 4,
        name: 'Hydraulic Titan Drive',
        description: 'Towers gain +35% attack speed and attacks cause ground tremors that slow creeps by 40%.'
      }
    ]
  },

  void: {
    id: 'void',
    name: 'Void Nether Order',
    title: 'Shadow Phantoms & Abyssal Entities',
    icon: '🕳️',
    color: '#6366f1',
    description: 'Entities dwelling beyond the veil who manipulate dark antimatter, execute wounded creeps, and siphon souls.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Abyssal Decay',
        description: 'Towers deal +20% True damage and reduce enemy magic resist by 30%.'
      },
      {
        requiredCount: 4,
        name: 'Event Horizon Execution',
        description: 'Non-boss creeps falling below 15% HP are instantly executed into raw void ether.'
      }
    ]
  },

  ignis: {
    id: 'ignis',
    name: 'Ignis Volcanic Syndicate',
    title: 'Masters of Slag & Magma',
    icon: '🌋',
    color: '#ef4444',
    description: 'Subterranean dwarven forges and fire elementals that immolate creeps and melt enemy armor.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Molten Heat',
        description: 'Fire towers burn enemies for +25% damage over time.'
      },
      {
        requiredCount: 4,
        name: 'Volcanic Meltdown',
        description: 'Attacks melt 50% enemy armor and leave persistent lava pools.'
      }
    ]
  },

  arcana: {
    id: 'arcana',
    name: 'Arcana Prismatic Order',
    title: 'High Weavers of Crystalheim',
    icon: '💎',
    color: '#06b6d4',
    description: 'Masters of refracted light and hard-quartz harmonics that bounce spell attacks across clusters.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Refraction Beam',
        description: 'Magic towers gain +20% range and attacks chain to 1 additional enemy.'
      },
      {
        requiredCount: 4,
        name: 'Harmonic Resonance',
        description: 'Critical magic damage is doubled and creates crystal shatter waves.'
      }
    ]
  },

  abyssal: {
    id: 'abyssal',
    name: 'Abyssal Drowned Dominion',
    title: 'Lords of the Trench',
    icon: '🌊',
    color: '#0f766e',
    description: 'Maritime sirens and deep-sea sea creatures controlling high-pressure oceanic tides.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Oceanic Pressure',
        description: 'Water attacks slow enemy movement speed by an additional 25%.'
      },
      {
        requiredCount: 4,
        name: 'Tidal Undertow',
        description: 'Every 5th attack knocks marching creeps backwards along the road.'
      }
    ]
  },

  machina: {
    id: 'machina',
    name: 'Machina Clockwork Union',
    title: 'Architects of the Mechanical Age',
    icon: '⚙️',
    color: '#d97706',
    description: 'Brass automatons and steam engineers capable of overclocking firing speeds to extreme limits.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Overclocked Gears',
        description: 'Mechanical and Artillery towers gain +25% attack speed.'
      },
      {
        requiredCount: 4,
        name: 'Thermodynamic Drive',
        description: 'Towers ignore 40% physical armor and periodically release steam blasts.'
      }
    ]
  },

  umbra: {
    id: 'umbra',
    name: 'Umbra Hollow Covenant',
    title: 'Keepers of the Catacomb Graves',
    icon: '📿',
    color: '#6b21a8',
    description: 'Undying spectral priests and deathless knights who drain souls and bypass physical armor.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Soul Siphon',
        description: 'Attacks siphon 15% damage as gold and heal nearby friendly units.'
      },
      {
        requiredCount: 4,
        name: 'Requiem of the Crypt',
        description: 'Slain creeps rise as temporary spectral shades fighting for the kingdom.'
      }
    ]
  },

  frostfall: {
    id: 'frostfall',
    name: 'Frostfall Enclave',
    title: 'Keepers of the Glacial Frost',
    icon: '❄️',
    color: '#38bdf8',
    description: 'Masters of subzero frost magic, crystalline blizzards, and permanent permafrost defenses.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Chilling Glaze',
        description: 'Attacks slow target movement speed by an additional 25% for 3 seconds.'
      },
      {
        requiredCount: 4,
        name: 'Absolute Zero',
        description: 'Frozen enemies shatter upon defeat, dealing 200 AOE frost damage to adjacent creeps.'
      }
    ]
  },

  skyreach: {
    id: 'skyreach',
    name: 'Skyreach Horizon',
    title: 'Dancers of the Floating Peaks',
    icon: '🪶',
    color: '#06b6d4',
    description: 'Aerial rangers and cloud weavers wielding gale-force winds and mobile ranged strikes.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Gale Velocity',
        description: 'Ranged towers gain +20% attack range and +15% projectile velocity.'
      },
      {
        requiredCount: 4,
        name: 'Zephyr Slipstream',
        description: 'Allied heroes gain +30% movement speed and dodge the first projectile attack in combat.'
      }
    ]
  },

  celestial: {
    id: 'celestial',
    name: 'Celestial Zenith',
    title: 'Sentinels of the Astral Spheres',
    icon: '✨',
    color: '#facc15',
    description: 'Ascended guardians channeling starlight, cosmic shields, and pure solar radiance.',
    synergies: [
      {
        requiredCount: 2,
        name: 'Starlight Ward',
        description: 'Generates a protective shield absorbing 500 damage across all active bastions.'
      },
      {
        requiredCount: 4,
        name: 'Cosmic Convergence',
        description: 'Tower ultimate abilities charge 35% faster and inflict true starlight damage.'
      }
    ]
  }
};
