import { HeroDefinition } from '../types/game';

export const HEROES_DATA: Record<string, HeroDefinition> = {
  aurelion: {
    id: 'aurelion',
    name: 'Aurelion the Dawnbringer',
    title: 'High Marshal of the Crown',
    faction: 'solaris',
    race: 'human',
    rarity: 'legendary',
    icon: '👑',
    color: '#eab308',
    description: 'Supreme general of the kingdom. Inspires front-line soldiers, increases tower durability, and commands the battlefield with thunderous leadership.',
    moveSpeed: 140,
    maxHp: 2800,
    baseStats: {
      range: 130,
      damage: 48,
      attackSpeed: 1.3,
      pierce: 3,
      damageType: 'holy',
      camoDetection: true
    },
    auraDescription: 'Frontline Valor: Nearby Barracks & Melee towers gain +25% damage and +15% damage reduction.',
    signatureAbility: {
      id: 'cmd_rally',
      name: 'Rallying Cry',
      description: 'Inspires all towers on the field, giving +40% attack speed and soldiers +50% armor for 8 seconds.',
      cooldown: 30,
      duration: 8,
      icon: '🎺'
    },
    ultimateAbility: {
      id: 'cmd_aegis',
      name: 'Crown Aegis',
      description: 'Creates a sacred holy barrier across the castle gate, absorbing up to 10 lives worth of leaking enemies.',
      cooldown: 60,
      duration: 12,
      icon: '🛡️'
    },
    thirdAbility: {
      id: 'cmd_solar_smite',
      name: 'Solar Retribution',
      description: 'Strikes down target area with pure sunlight, dealing 400 Holy damage and stunning creeps for 2.5s.',
      cooldown: 22,
      duration: 2.5,
      icon: '☀️'
    }
  },

  lyra: {
    id: 'lyra',
    name: 'Archmage Lyra',
    title: 'Sorceress of Arcane Frost',
    faction: 'arcane',
    race: 'human',
    rarity: 'legendary',
    icon: '👸',
    color: '#a855f7',
    description: 'Sovereign of the high arcane towers. Her presence lowers magical resistance and freezes monster hordes solid.',
    moveSpeed: 130,
    maxHp: 1800,
    baseStats: {
      range: 150,
      damage: 60,
      attackSpeed: 1.1,
      pierce: 4,
      damageType: 'magic',
      splashRadius: 40,
      camoDetection: true,
      slowEffect: { multiplier: 0.55, duration: 2.5 }
    },
    auraDescription: 'Arcane Dominance: All magical and elemental attacks on screen deal +25% bonus damage and ignore 30% magic resist.',
    signatureAbility: {
      id: 'sq_blizzard',
      name: 'Glacial Blizzard',
      description: 'Summons a raging blizzard covering the battlefield, freezing all active enemies in ice for 4 seconds.',
      cooldown: 35,
      duration: 4,
      icon: '❄️'
    },
    ultimateAbility: {
      id: 'sq_singularity',
      name: 'Arcane Singularity',
      description: 'Creates a cosmic gravity rift that draws in all creeps on screen and detonates for 2,200 magic damage.',
      cooldown: 55,
      duration: 5,
      icon: '🌌'
    },
    thirdAbility: {
      id: 'sq_frost_nova',
      name: 'Crystalline Nova',
      description: 'Emits a shockwave of ice shards around Lyra, dealing 350 Magic damage and slowing creeps by 70%.',
      cooldown: 20,
      duration: 4,
      icon: '🧊'
    }
  },

  kaelen: {
    id: 'kaelen',
    name: 'Kaelen the Shadowblade',
    title: 'Prince of the Hidden Veil',
    faction: 'void',
    race: 'shadow',
    rarity: 'legendary',
    icon: '🗡️',
    color: '#8b5cf6',
    description: 'A lethal phantom assassin who slips through space, instakills critical priority targets, and blinds entire wave corridors.',
    moveSpeed: 175,
    maxHp: 2100,
    baseStats: {
      range: 110,
      damage: 75,
      attackSpeed: 1.8,
      pierce: 2,
      damageType: 'true',
      camoDetection: true
    },
    auraDescription: 'Veil of Night: Towers within range gain +25% critical strike chance and stealth detection.',
    signatureAbility: {
      id: 'sp_assassinate',
      name: 'Shadow Ambush',
      description: 'Teleports to the strongest enemy on screen, striking for 1,500 True damage with guaranteed armor penetration.',
      cooldown: 24,
      icon: '🗡️'
    },
    ultimateAbility: {
      id: 'sp_eclipse',
      name: 'Void Eclipse',
      description: 'Plunges the battlefield into pitch darkness for 8 seconds. Enemies miss 60% of abilities and bleed continuously.',
      cooldown: 50,
      duration: 8,
      icon: '🌑'
    },
    thirdAbility: {
      id: 'sp_smoke_bomb',
      name: 'Vanishing Smoke',
      description: 'Drops smoke screen concealing all nearby defenses and slowing entering enemies by 50%.',
      cooldown: 18,
      duration: 6,
      icon: '💨'
    }
  },

  thorne: {
    id: 'thorne',
    name: 'Thorne the Plague Alchemist',
    title: 'Grand Transmuter of Decay',
    faction: 'void',
    race: 'undead',
    rarity: 'epic',
    icon: '☣️',
    color: '#10b981',
    description: 'A sinister bio-alchemist who dissolves armor, infects creep waves with spreading blight, and converts corpses to gold.',
    moveSpeed: 135,
    maxHp: 2200,
    baseStats: {
      range: 135,
      damage: 50,
      attackSpeed: 1.2,
      pierce: 3,
      damageType: 'magic',
      splashRadius: 35,
      camoDetection: true
    },
    auraDescription: 'Toxic Miasma: Enemies within range have armor reduced by 35% and take +20% damage from all sources.',
    signatureAbility: {
      id: 'na_transmute',
      name: 'Golden Transmutation',
      description: 'Turns up to 6 non-boss creeps instantly into solid gold statues, yielding 300 bonus match gold.',
      cooldown: 28,
      icon: '🏺'
    },
    ultimateAbility: {
      id: 'na_catalytic',
      name: 'Catalytic Plague',
      description: 'Infects all active creeps with virulent mutagen, dealing 1,800 damage over 6 seconds and spreading on death.',
      cooldown: 52,
      duration: 6,
      icon: '🧪'
    },
    thirdAbility: {
      id: 'na_acid_flask',
      name: 'Corrosive Concoction',
      description: 'Hurls an acid vial that pools on the track, shredding creep armor by 50% for 8 seconds.',
      cooldown: 18,
      duration: 8,
      icon: '🟢'
    }
  },

  nyxara: {
    id: 'nyxara',
    name: 'Nyxara the Abyssal Empress',
    title: 'Sovereign of the Nether Void',
    faction: 'void',
    race: 'demon',
    rarity: 'legendary',
    icon: '👿',
    color: '#6366f1',
    description: 'Commands Nether legions and channels abyssal rifts that consume enemy souls directly into raw void energy.',
    moveSpeed: 135,
    maxHp: 2400,
    baseStats: {
      range: 145,
      damage: 65,
      attackSpeed: 1.1,
      pierce: 4,
      damageType: 'true',
      splashRadius: 45,
      camoDetection: true
    },
    auraDescription: 'Abyssal Gravity: Creeps take 20% increased true damage and have 25% reduced movement speed near Nyxara.',
    signatureAbility: {
      id: 'nyx_rift',
      name: 'Abyssal Grasp',
      description: 'Summons ghostly nether tendrils that root all creeps in target area for 3.5 seconds and deal 450 True damage.',
      cooldown: 24,
      duration: 3.5,
      icon: '🌌'
    },
    ultimateAbility: {
      id: 'nyx_annihilation',
      name: 'Event Horizon',
      description: 'Opens a black hole that crushes all enemies on screen toward the epicenter, dealing 2,500 True damage.',
      cooldown: 60,
      duration: 4,
      icon: '🕳️'
    },
    thirdAbility: {
      id: 'nyx_drain',
      name: 'Soul Siphon',
      description: 'Drains 300 life from target wave, restoring 500 HP to Nyxara and granting +30% attack speed for 6s.',
      cooldown: 20,
      duration: 6,
      icon: '🔮'
    }
  },

  solenne: {
    id: 'solenne',
    name: 'Solenne the Tidal Siren',
    title: 'Matron of Oceanic Depths',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'epic',
    icon: '🌊',
    color: '#06b6d4',
    description: 'Wields the surging fury of oceanic tides, washing back incoming waves and inundating enemies with water vulnerabilities.',
    moveSpeed: 145,
    maxHp: 2300,
    baseStats: {
      range: 140,
      damage: 52,
      attackSpeed: 1.3,
      pierce: 4,
      damageType: 'magic',
      splashRadius: 35,
      camoDetection: true
    },
    auraDescription: 'Tidal Surging: Nearby Water and Ice towers gain +30% splash radius and +20% freeze duration.',
    signatureAbility: {
      id: 'th_tsunami',
      name: 'Roaring Tsunami',
      description: 'Sweeps a massive tidal wave backwards across the path, knocking all creeps back 250 units and dealing 400 Water damage.',
      cooldown: 30,
      icon: '🌊'
    },
    ultimateAbility: {
      id: 'th_maelstrom',
      name: 'Great Maelstrom',
      description: 'Summons a colossal whirlpool trapping all non-boss creeps in place for 6 seconds while draining 1,800 damage.',
      cooldown: 52,
      duration: 6,
      icon: '🌀'
    },
    thirdAbility: {
      id: 'th_aquatic_shield',
      name: 'Tidal Aegis',
      description: 'Envelops nearby towers in a cleansing moisture barrier, granting +25% attack speed and immunity to boss debuffs for 8s.',
      cooldown: 22,
      duration: 8,
      icon: '💧'
    }
  },

  draven: {
    id: 'draven',
    name: 'Draven the Blood Berserker',
    title: 'Warlord of Ashen Plains',
    faction: 'solaris',
    race: 'human',
    rarity: 'legendary',
    icon: '🪓',
    color: '#dc2626',
    description: 'An unstoppable juggernaut who wades directly into the thickest enemy horde, gaining damage the lower his health drops.',
    moveSpeed: 160,
    maxHp: 3200,
    baseStats: {
      range: 100,
      damage: 85,
      attackSpeed: 1.5,
      pierce: 3,
      damageType: 'physical',
      camoDetection: true
    },
    auraDescription: 'Blood Frenzy: Hero and all Barracks units gain +1% attack speed for every 2% missing castle or hero health.',
    signatureAbility: {
      id: 'drv_whirlwind',
      name: 'Bloodstorm Cleave',
      description: 'Spins in a furious whirlwind of axes, dealing 600 Physical damage to all nearby creeps and healing 15% HP.',
      cooldown: 20,
      duration: 2,
      icon: '🌪️'
    },
    ultimateAbility: {
      id: 'drv_undying_rage',
      name: 'Undying Wrath',
      description: 'Becomes immune to death for 8 seconds, gaining +100% attack speed and +100% damage.',
      cooldown: 55,
      duration: 8,
      icon: '🩸'
    },
    thirdAbility: {
      id: 'drv_battle_roar',
      name: 'Intimidating Roar',
      description: 'Roars violently, terrifying nearby enemies causing them to flee backwards for 3 seconds.',
      cooldown: 24,
      duration: 3,
      icon: '🦁'
    }
  },

  eirwen: {
    id: 'eirwen',
    name: 'Eirwen the Dragon Valkyrie',
    title: 'Skycaller of Wyrmpeak',
    faction: 'solaris',
    race: 'dragonborn',
    rarity: 'legendary',
    icon: '🐉',
    color: '#ea580c',
    description: 'A winged dragon warrior who soars over battlefield obstacles, scorches ground paths, and summons dragon flights.',
    moveSpeed: 165,
    maxHp: 2700,
    baseStats: {
      range: 155,
      damage: 62,
      attackSpeed: 1.4,
      pierce: 3,
      damageType: 'fire',
      splashRadius: 35,
      camoDetection: true
    },
    auraDescription: 'Dragonflight Dominion: Ballista, Cannons, and Ranged towers gain +30% damage against Flying and Boss targets.',
    signatureAbility: {
      id: 'dv_strafe',
      name: 'Draconic Strafing Run',
      description: 'Calls a strafing dragon wing that breathes napalm along the track, burning creeps for 800 Fire damage over 5s.',
      cooldown: 25,
      duration: 5,
      icon: '🔥'
    },
    ultimateAbility: {
      id: 'dv_roar',
      name: 'Apex Wyrm Roar',
      description: 'Unleashes a deafening draconic battlecry that stuns all flying and ground units for 4.5 seconds and burns 1,500 damage.',
      cooldown: 50,
      duration: 4.5,
      icon: '🐲'
    },
    thirdAbility: {
      id: 'dv_meteor_dive',
      name: 'Meteor Comet Dive',
      description: 'Dives from high above into target enemy cluster, dealing 500 Fire damage and knocking creeps airborne.',
      cooldown: 18,
      duration: 1.5,
      icon: '☄️'
    }
  },

  zephra: {
    id: 'zephra',
    name: 'Zephra the Gale Windrunner',
    title: 'Sniper of the Emerald Canopies',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'epic',
    icon: '🦅',
    color: '#10b981',
    description: 'Master scout and eagle sniper. Reveals hidden enemies, commands rapid-fire woodland volleys, and detects camo for allies.',
    moveSpeed: 170,
    maxHp: 1900,
    baseStats: {
      range: 180,
      damage: 45,
      attackSpeed: 1.9,
      pierce: 2,
      damageType: 'physical',
      camoDetection: true,
      projectileSpeed: 750
    },
    auraDescription: 'Eagle Sight: All towers within range gain Camo Detection and +20% attack range.',
    signatureAbility: {
      id: 'rc_barrage',
      name: 'Arrow Hailstorm',
      description: 'Fires a storm of 60 enchanted arrows across the map, shredding swarms and dealing 750 physical damage.',
      cooldown: 24,
      duration: 3,
      icon: '🏹'
    },
    ultimateAbility: {
      id: 'rc_hawks',
      name: 'Spirit Hawk Flock',
      description: 'Summons three ethereal spirit hawks that patrol the path, intercepting and attacking creeps for 15 seconds.',
      cooldown: 45,
      duration: 15,
      icon: '🦅'
    },
    thirdAbility: {
      id: 'rc_wind_gale',
      name: 'Gale Force Gust',
      description: 'Fires a concussive wind arrow that pushes back all creeps in a straight line by 180 units.',
      cooldown: 16,
      duration: 1,
      icon: '💨'
    }
  },

  malachar: {
    id: 'malachar',
    name: 'Malachar the Fallen Paladin',
    title: 'Herald of the Cursed Dawn',
    faction: 'void',
    race: 'undead',
    rarity: 'legendary',
    icon: '⚔️',
    color: '#b91c1c',
    description: 'A holy crusader turned necrotic scourge. Converts enemy life into unholy shielding and unleashes abyssal smites.',
    moveSpeed: 140,
    maxHp: 3000,
    baseStats: {
      range: 125,
      damage: 70,
      attackSpeed: 1.3,
      pierce: 3,
      damageType: 'true',
      splashRadius: 30,
      camoDetection: true
    },
    auraDescription: 'Unholy Aura: Enemies within range have health regeneration halted and take 15% more damage from all sources.',
    signatureAbility: {
      id: 'fp_smite',
      name: 'Abyssal Smite',
      description: 'Slams dark blade into the ground, dealing 550 True damage in a radius and draining 300 HP as shield.',
      cooldown: 22,
      duration: 6,
      icon: '💥'
    },
    ultimateAbility: {
      id: 'fp_apocalypse',
      name: 'Cursed Cataclysm',
      description: 'Summons columns of black hellfire under all elite and boss enemies, dealing 2,400 True damage over 4 seconds.',
      cooldown: 55,
      duration: 4,
      icon: '🌋'
    },
    thirdAbility: {
      id: 'fp_bone_shield',
      name: 'Bone Aegis',
      description: 'Forms a barrier of rotating bone shards, granting Malachar 1,000 extra shield HP and damaging colliding creeps.',
      cooldown: 25,
      duration: 10,
      icon: '🦴'
    }
  },

  brann: {
    id: 'brann',
    name: 'Brann the Storm Colossus',
    title: 'Earthshaker of the Mountain Clan',
    faction: 'ironclad',
    race: 'dwarf',
    rarity: 'legendary',
    icon: '⚡',
    color: '#0284c7',
    description: 'Colossal dwarven juggernaut forged in high thunder vaults. Overcharges mechanical towers with chain lightning voltage.',
    moveSpeed: 130,
    maxHp: 3100,
    baseStats: {
      range: 125,
      damage: 72,
      attackSpeed: 1.1,
      pierce: 5,
      damageType: 'lightning',
      splashRadius: 50,
      camoDetection: true
    },
    auraDescription: 'Conduit Battery: Siege engines and Ironclad towers gain +35% attack speed and lightning chain on attacks.',
    signatureAbility: {
      id: 'sc_thunderfall',
      name: 'Thunder Hammer Smash',
      description: 'Smashes an electrified runic warhammer into the earth, stunning all nearby enemies for 3.5 seconds and dealing 500 damage.',
      cooldown: 24,
      duration: 3.5,
      icon: '🔨'
    },
    ultimateAbility: {
      id: 'sc_stormrage',
      name: 'Tempest Overload',
      description: 'Overcharges every mechanical tower on the battlefield with arc lightning, increasing damage by 60% for 12 seconds.',
      cooldown: 52,
      duration: 12,
      icon: '⚡'
    },
    thirdAbility: {
      id: 'sc_chain_jolt',
      name: 'Forked Lightning Arc',
      description: 'Discharges high-voltage bolts that bounce across up to 8 creeps, dealing 350 Lightning damage each.',
      cooldown: 18,
      duration: 1,
      icon: '🌩️'
    }
  },

  seraphine: {
    id: 'seraphine',
    name: 'Seraphine the Phoenix Archon',
    title: 'Avatar of Perpetual Rebirth',
    faction: 'solaris',
    race: 'celestial',
    rarity: 'legendary',
    icon: '🪶',
    color: '#f97316',
    description: 'Celestial incarnation of pure solar rebirth. Reincarnates fallen commanders, restores castle health, and unleashes supernovas.',
    moveSpeed: 150,
    maxHp: 2500,
    baseStats: {
      range: 145,
      damage: 58,
      attackSpeed: 1.3,
      pierce: 4,
      damageType: 'fire',
      splashRadius: 40,
      camoDetection: true
    },
    auraDescription: 'Solar Grace: Regenerates 1 castle life every 15 seconds (up to max) and provides +20% fire damage across the map.',
    signatureAbility: {
      id: 'pa_solarflare',
      name: 'Radiant Solar Flare',
      description: 'Blinds all creeps on the path with intense solar rays, causing them to wander aimlessly for 4 seconds.',
      cooldown: 26,
      duration: 4,
      icon: '☀️'
    },
    ultimateAbility: {
      id: 'pa_supernova',
      name: 'Cataclysmic Supernova',
      description: 'Channels the core of a dying star, engulfing the battlefield in a radiant explosion that deals 2,600 damage and melts armor.',
      cooldown: 58,
      duration: 4,
      icon: '🌟'
    },
    thirdAbility: {
      id: 'pa_phoenix_rebirth',
      name: 'Phoenix Embrace',
      description: 'Heals all nearby allies and Commander for 60% max HP, granting temporary invulnerability for 3s.',
      cooldown: 35,
      duration: 3,
      icon: '🔥'
    }
  }
};

// Aliases for backwards compatibility with earlier saves and initial hero IDs:
HEROES_DATA['lord_commander'] = HEROES_DATA['aurelion'];
HEROES_DATA['sorceress_queen'] = HEROES_DATA['lyra'];
HEROES_DATA['ranger_captain'] = HEROES_DATA['zephra'];
HEROES_DATA['fallen_paladin'] = HEROES_DATA['malachar'];
HEROES_DATA['shadow_prince'] = HEROES_DATA['kaelen'];
HEROES_DATA['tide_huntress'] = HEROES_DATA['solenne'];
HEROES_DATA['storm_colossus'] = HEROES_DATA['brann'];
HEROES_DATA['phoenix_archon'] = HEROES_DATA['seraphine'];
HEROES_DATA['dragon_valkyrie'] = HEROES_DATA['eirwen'];
HEROES_DATA['necro_alchemist'] = HEROES_DATA['thorne'];

import { EXPANSION4_HEROES_DATA } from './expansion4Heroes';
Object.assign(HEROES_DATA, EXPANSION4_HEROES_DATA);

import { EXPANSION_5_HEROES_DATA } from './expansion5Heroes';
// Merge Masterplan Expansion V Heroes (12 new heroes -> 39 unique commanders total)
Object.assign(HEROES_DATA, EXPANSION_5_HEROES_DATA);

import { EXPANSION7_HEROES_DATA } from './expansion7Heroes';
// Merge Masterplan Expansion VII Heroes (20 new heroes -> 59 unique commanders total)
Object.assign(HEROES_DATA, EXPANSION7_HEROES_DATA);


