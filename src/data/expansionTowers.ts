import { TowerDefinition } from '../types/game';

export const EXPANSION_TOWERS: Record<string, TowerDefinition> = {
  // 1. Mirror Spire (Specialized)
  mirror_spire: {
    id: 'mirror_spire',
    name: 'Mirror Spire',
    title: 'Prismatic Refraction Obelisk',
    class: 'arcane',
    faction: 'arcane',
    race: 'crystal',
    rarity: 'rare',
    baseCost: 350,
    description: 'Refracts light and arcane energy into duplicate beams, multiplying attacks toward multiple incoming enemies.',
    color: '#38bdf8',
    accentColor: '#0284c7',
    icon: '🪞',
    baseStats: {
      range: 135,
      damage: 28,
      attackSpeed: 1.4,
      pierce: 3,
      damageType: 'magic',
      camoDetection: true,
      projectileSpeed: 600
    },
    upgradePaths: [
      [
        { id: 'ms_1_1', name: 'Polished Quartz', tier: 1, cost: 120, description: '+15 Range and +4 Damage', statBoosts: { range: 15, damage: 4 } },
        { id: 'ms_1_2', name: 'Dual Refraction', tier: 2, cost: 260, description: 'Splits each shot into 2 refract beams', statBoosts: { pierce: 1, damage: 6 } },
        { id: 'ms_1_3', name: 'Tri-Beam Prism', tier: 3, cost: 650, description: 'Splits beams into 3 targets simultaneously', statBoosts: { pierce: 2, damage: 15 } },
        { id: 'ms_1_4', name: 'Hexagonal Matrix', tier: 4, cost: 1800, description: 'Fires 6 refracted laser beams every attack', statBoosts: { pierce: 3, damage: 35, attackSpeed: 0.3 } },
        { id: 'ms_1_5', name: 'Infinite Kaleidocrystal', tier: 5, cost: 5800, description: 'Beams bounce perpetually between all enemies on screen', statBoosts: { damage: 120, pierce: 10 } }
      ],
      [
        { id: 'ms_2_1', name: 'Focused Lens', tier: 1, cost: 140, description: '+8 Damage to primary target', statBoosts: { damage: 8 } },
        { id: 'ms_2_2', name: 'Solar Intensifier', tier: 2, cost: 280, description: 'Converts beams to Fire/Magic hybrid damage', statBoosts: { damage: 14 } },
        { id: 'ms_2_3', name: 'Thermal Laser', tier: 3, cost: 700, description: 'Ignites creeps for continuous burn over time', statBoosts: { damage: 30, splashRadius: 20 } },
        { id: 'ms_2_4', name: 'Gamma Ray Emitter', tier: 4, cost: 1950, description: 'Pierces through all armor and shields with True damage', statBoosts: { damage: 75 } },
        { id: 'ms_2_5', name: 'Supernova Beacon', tier: 5, cost: 6200, description: 'Channels a persistent mega-laser incinerating entire waves', statBoosts: { damage: 260, attackSpeed: 0.6 } }
      ],
      [
        { id: 'ms_3_1', name: 'Glint Beacon', tier: 1, cost: 100, description: 'Reveals stealth/camo creeps within range', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'ms_3_2', name: 'Prismatic Aura', tier: 2, cost: 220, description: 'Adjacent magic towers gain +15% attack speed', statBoosts: { range: 20 } },
        { id: 'ms_3_3', name: 'Dazzling Flash', tier: 3, cost: 580, description: 'Periodic flash blinds enemies, stunning them for 1.5s', statBoosts: { damage: 20 }, grantsAbility: { id: 'ms_flash', name: 'Blinding Flash', description: 'Stuns all creeps in range for 3s', cooldown: 25, icon: '✨' } },
        { id: 'ms_3_4', name: 'Mirrored Cloak', tier: 4, cost: 1600, description: 'Reflects boss magic attacks back at the caster', statBoosts: { damage: 60, range: 35 } },
        { id: 'ms_3_5', name: 'Architect of Mirages', tier: 5, cost: 5200, description: 'Creates holographic copies of nearby towers that fire real attacks', statBoosts: { damage: 180, attackSpeed: 0.5 } }
      ]
    ]
  },

  // 2. Magnetar Obelisk (Specialized)
  magnetar_obelisk: {
    id: 'magnetar_obelisk',
    name: 'Magnetar Obelisk',
    title: 'Magnetic Flux Generator',
    class: 'siege',
    faction: 'ironclad',
    race: 'dwarf',
    rarity: 'epic',
    baseCost: 420,
    description: 'Generates intense magnetic polarities, slowing armored creeps, ripping metal plating, and crushing enemies together.',
    color: '#0284c7',
    accentColor: '#0369a1',
    icon: '🧲',
    baseStats: {
      range: 120,
      damage: 32,
      attackSpeed: 1.0,
      pierce: 5,
      damageType: 'physical',
      knockbackPower: 25,
      splashRadius: 40
    },
    upgradePaths: [
      [
        { id: 'mo_1_1', name: 'Iron Shavings', tier: 1, cost: 130, description: '+6 Damage and shreds 2 Armor per pulse', statBoosts: { damage: 6 } },
        { id: 'mo_1_2', name: 'Ferro-Fluid Pulse', tier: 2, cost: 300, description: 'Pulsing magnetic waves slow metal creeps by 40%', statBoosts: { damage: 12, splashRadius: 15 } },
        { id: 'mo_1_3', name: 'Armor Stripper', tier: 3, cost: 750, description: 'Permanently removes 50% armor from all hit creeps', statBoosts: { damage: 30, knockbackPower: 20 } },
        { id: 'mo_1_4', name: 'Magnetic Implosion', tier: 4, cost: 2100, description: 'Pulls creeps violently toward epicenter and detonates for 300 damage', statBoosts: { damage: 85, splashRadius: 30 } },
        { id: 'mo_1_5', name: 'Singularity Core', tier: 5, cost: 6800, description: 'Generates a micro black hole that compresses and crushes wave clusters', statBoosts: { damage: 280, knockbackPower: 60 } }
      ],
      [
        { id: 'mo_2_1', name: 'Tesla Induction', tier: 1, cost: 150, description: 'Adds lightning shock damage to magnetic pulses', statBoosts: { damage: 8 } },
        { id: 'mo_2_2', name: 'Arc Discharger', tier: 2, cost: 320, description: 'Arcs electricity across 3 adjacent metallic targets', statBoosts: { damage: 16, pierce: 2 } },
        { id: 'mo_2_3', name: 'Chain Volts', tier: 3, cost: 800, description: 'Electric chains jump to 6 enemies, dealing Lightning damage', statBoosts: { damage: 40, attackSpeed: 0.2 } },
        { id: 'mo_2_4', name: 'Electromagnetic EMP', tier: 4, cost: 2250, description: 'Active Ability: EMP blasts all creeps, disabling abilities and shields for 5s', statBoosts: { damage: 95 }, grantsAbility: { id: 'mo_emp', name: 'EMP Burst', description: 'Disables creep abilities & shields for 6s', cooldown: 30, icon: '⚡' } },
        { id: 'mo_2_5', name: 'Thunder god Dynamo', tier: 5, cost: 7200, description: 'Constant supercharged lightning discharges across entire map', statBoosts: { damage: 320, attackSpeed: 0.7 } }
      ],
      [
        { id: 'mo_3_1', name: 'Extended Coils', tier: 1, cost: 110, description: '+25 Range and faster magnet recharge', statBoosts: { range: 25 } },
        { id: 'mo_3_2', name: 'Metal Seeker', tier: 2, cost: 240, description: 'Automatically targets highest armor or boss enemy', statBoosts: { range: 20, camoDetection: true } },
        { id: 'mo_3_3', name: 'Scrap Magnetizer', tier: 3, cost: 620, description: 'Slain creeps drop +20% bonus gold', statBoosts: { damage: 25, goldPerWave: 150 } },
        { id: 'mo_3_4', name: 'Repulsor Field', tier: 4, cost: 1750, description: 'Pushes non-boss creeps backwards along the track', statBoosts: { damage: 70, knockbackPower: 40 } },
        { id: 'mo_3_5', name: 'Colossus Polarizer', tier: 5, cost: 5900, description: 'Inverts polarity of bosses, reversing their movement for 3 seconds', statBoosts: { damage: 210, range: 45 } }
      ]
    ]
  },

  // 3. Alchemist Lab (Specialized)
  alchemist_lab: {
    id: 'alchemist_lab',
    name: 'Alchemist Lab',
    title: 'Transmutation Atelier',
    class: 'support',
    faction: 'ironclad',
    race: 'human',
    rarity: 'rare',
    baseCost: 280,
    description: 'Hurls volatile chemical concoctions onto the track, creating acid pools, melting armor, and transmuting defeated creeps into gold.',
    color: '#10b981',
    accentColor: '#059669',
    icon: '⚗️',
    baseStats: {
      range: 125,
      damage: 18,
      attackSpeed: 1.1,
      pierce: 4,
      damageType: 'magic',
      splashRadius: 35
    },
    upgradePaths: [
      [
        { id: 'al_1_1', name: 'Concentrated Acid', tier: 1, cost: 90, description: '+5 Acid puddle damage', statBoosts: { damage: 5 } },
        { id: 'al_1_2', name: 'Corrosive Sludge', tier: 2, cost: 210, description: 'Acid strips 3 armor per tick from passing creeps', statBoosts: { damage: 10, splashRadius: 10 } },
        { id: 'al_1_3', name: 'Sulfuric Inundation', tier: 3, cost: 520, description: 'Leaves pools of acid that persist for 6 seconds on the track', statBoosts: { damage: 25, pierce: 2 } },
        { id: 'al_1_4', name: 'Unstable Nitroglycerin', tier: 4, cost: 1450, description: 'Acid pools ignite into fiery explosions upon enemy entry', statBoosts: { damage: 65, splashRadius: 25 } },
        { id: 'al_1_5', name: 'Philosopher Catalyst', tier: 5, cost: 4800, description: 'Dissolves all creep armor instantly into pure true damage', statBoosts: { damage: 190, pierce: 8 } }
      ],
      [
        { id: 'al_2_1', name: 'Midas Powder', tier: 1, cost: 120, description: '+1 bonus gold per creep killed in puddle', statBoosts: { goldPerWave: 60 } },
        { id: 'al_2_2', name: 'Lead to Silver', tier: 2, cost: 270, description: 'Generates +120 Gold at the end of each wave', statBoosts: { goldPerWave: 120 } },
        { id: 'al_2_3', name: 'Gold Transmutation', tier: 3, cost: 680, description: 'Chance to turn non-boss creeps into solid gold', statBoosts: { damage: 20, goldPerWave: 250 } },
        { id: 'al_2_4', name: 'Golden Touch', tier: 4, cost: 1700, description: 'Enemies coated in gold take +35% damage from all allied towers', statBoosts: { damage: 50, range: 25 } },
        { id: 'al_2_5', name: 'Midas Sovereign Atelier', tier: 5, cost: 5400, description: 'Generates 1,500 gold per wave and turns bosses to gold on defeat for massive payout', statBoosts: { damage: 150, goldPerWave: 1500 } }
      ],
      [
        { id: 'al_3_1', name: 'Stimulant Draught', tier: 1, cost: 110, description: 'Adjacent towers gain +10% attack speed', statBoosts: { range: 20 } },
        { id: 'al_3_2', name: 'Berserk Vapor', tier: 2, cost: 250, description: 'Adjacent towers gain +20% attack speed and +10% range', statBoosts: { attackSpeed: 0.2 } },
        { id: 'al_3_3', name: 'Elixir of Clarity', tier: 3, cost: 600, description: 'Grants camo detection and +15% crit chance to all nearby towers', statBoosts: { camoDetection: true } },
        { id: 'al_3_4', name: 'Overclock Mist', tier: 4, cost: 1600, description: 'Active: Boosts attack speed of all towers on screen by 50% for 8s', statBoosts: { damage: 40 }, grantsAbility: { id: 'al_overclock', name: 'Overclock Mist', description: '+50% attack speed to all towers for 8s', cooldown: 35, icon: '💨' } },
        { id: 'al_3_5', name: 'Grand Panacea', tier: 5, cost: 5100, description: 'Empowers entire army with permanent +40% damage and castle life regen', statBoosts: { damage: 140, attackSpeed: 0.5 } }
      ]
    ]
  },

  // 4. Chrono Tower (Specialized)
  chrono_tower: {
    id: 'chrono_tower',
    name: 'Chrono Tower',
    title: 'Clockwork Timebender',
    class: 'support',
    faction: 'arcane',
    race: 'human',
    rarity: 'rare',
    baseCost: 320,
    description: 'Bends the flow of battlefield time, decelerating incoming creeps and accelerating ally reload times.',
    color: '#8b5cf6',
    accentColor: '#7c3aed',
    icon: '⏳',
    baseStats: {
      range: 130,
      damage: 15,
      attackSpeed: 1.0,
      pierce: 6,
      damageType: 'magic',
      slowEffect: { multiplier: 0.65, duration: 2.5 }
    },
    upgradePaths: [
      [
        { id: 'ct_1_1', name: 'Temporal Sludge', tier: 1, cost: 110, description: 'Increases slow effect to 45%', statBoosts: { slowEffect: { multiplier: 0.55, duration: 3.0 } } },
        { id: 'ct_1_2', name: 'Time Warp Snare', tier: 2, cost: 240, description: 'Slow duration extended to 4.5 seconds', statBoosts: { range: 20 } },
        { id: 'ct_1_3', name: 'Reverse Gear', tier: 3, cost: 600, description: 'Every 5 seconds rewinds the lead creep backwards along track', statBoosts: { knockbackPower: 30 } },
        { id: 'ct_1_4', name: 'Time Dilation Grid', tier: 4, cost: 1650, description: 'All creeps in range are slowed by 70% continuously', statBoosts: { damage: 35, splashRadius: 30 } },
        { id: 'ct_1_5', name: 'Absolute Chronostasis', tier: 5, cost: 5500, description: 'Completely freezes creeps in time for 4s upon entering radius', statBoosts: { damage: 120, range: 40 } }
      ],
      [
        { id: 'ct_2_1', name: 'Clockwork Gears', tier: 1, cost: 120, description: 'Nearby towers gain +12% attack speed', statBoosts: { range: 15 } },
        { id: 'ct_2_2', name: 'Spring Haste', tier: 2, cost: 260, description: 'Nearby towers gain +25% attack speed', statBoosts: { range: 25 } },
        { id: 'ct_2_3', name: 'Temporal Echo', tier: 3, cost: 650, description: 'Nearby towers have 20% chance to duplicate projectile attacks', statBoosts: { attackSpeed: 0.3 } },
        { id: 'ct_2_4', name: 'Chrono Surge', tier: 4, cost: 1750, description: 'Reduces all Hero and Tower ability cooldowns by 30%', statBoosts: { damage: 45 } },
        { id: 'ct_2_5', name: 'Temporal Overdrive', tier: 5, cost: 5800, description: 'Triples attack speed of adjacent 3 towers permanently', statBoosts: { damage: 160, attackSpeed: 0.6 } }
      ],
      [
        { id: 'ct_3_1', name: 'Future Sight', tier: 1, cost: 90, description: 'Grants camo detection to self and allies in radius', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'ct_3_2', name: 'Tachyon Darts', tier: 2, cost: 220, description: 'Fires instant tachyon bolts dealing true damage', statBoosts: { damage: 20, pierce: 2 } },
        { id: 'ct_3_3', name: 'Entropy Decay', tier: 3, cost: 580, description: 'Creeps age rapidly, losing 4% max HP per second', statBoosts: { damage: 40 } },
        { id: 'ct_3_4', name: 'Temporal Rift', tier: 4, cost: 1550, description: 'Active: Rewinds current wave 300 units backwards on track', statBoosts: { damage: 80 }, grantsAbility: { id: 'ct_rewind', name: 'Wave Rewind', description: 'Rewinds creeps 300 units backwards', cooldown: 35, icon: '⏪' } },
        { id: 'ct_3_5', name: 'Master of Chronos', tier: 5, cost: 5200, description: 'Erases lower tier creeps from existence when they leak', statBoosts: { damage: 200, range: 50 } }
      ]
    ]
  },

  // 5. Stormcaller (Specialized)
  stormcaller: {
    id: 'stormcaller',
    name: 'Stormcaller',
    title: 'Tempest Shaman',
    class: 'arcane',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'rare',
    baseCost: 310,
    description: 'Channels high atmospheric thunder, shocking creeps with chain lightning bolts that arc between nearby targets.',
    color: '#06b6d4',
    accentColor: '#0891b2',
    icon: '⚡',
    baseStats: {
      range: 135,
      damage: 26,
      attackSpeed: 1.2,
      pierce: 4,
      damageType: 'lightning',
      chainCount: 4
    },
    upgradePaths: [
      [
        { id: 'sc_1_1', name: 'Static Charge', tier: 1, cost: 100, description: '+6 Damage and +1 chain target', statBoosts: { damage: 6, chainCount: 1 } },
        { id: 'sc_1_2', name: 'High Voltage', tier: 2, cost: 230, description: '+12 Damage and shocks creeps for 1s', statBoosts: { damage: 12, chainCount: 2 } },
        { id: 'sc_1_3', name: 'Ball Lightning', tier: 3, cost: 600, description: 'Fires rolling lightning spheres that shock all creeps in line', statBoosts: { damage: 28, splashRadius: 30 } },
        { id: 'sc_1_4', name: 'Thunderclap', tier: 4, cost: 1600, description: 'Lightning strikes stun targets for 2 seconds', statBoosts: { damage: 70, chainCount: 4 } },
        { id: 'sc_1_5', name: 'God of Thunder', tier: 5, cost: 5400, description: 'Massive lightning tempest arcs across 15 targets with 350 damage', statBoosts: { damage: 220, chainCount: 8 } }
      ],
      [
        { id: 'sc_2_1', name: 'Swift Storm', tier: 1, cost: 110, description: '+20% Attack Speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'sc_2_2', name: 'Forked Arc', tier: 2, cost: 250, description: 'Fires 2 lightning bolts per attack', statBoosts: { attackSpeed: 0.3, damage: 10 } },
        { id: 'sc_2_3', name: 'Plasma Discharge', tier: 3, cost: 650, description: 'Discharges superheated plasma melting armor', statBoosts: { damage: 32, pierce: 3 } },
        { id: 'sc_2_4', name: 'Storm Overdrive', tier: 4, cost: 1700, description: 'Rapidly fires continuous electricity with 2.5x speed', statBoosts: { damage: 65, attackSpeed: 0.8 } },
        { id: 'sc_2_5', name: 'Plasma Vortex', tier: 5, cost: 5600, description: 'Envelops track in persistent plasma vortex incinerating creeps', statBoosts: { damage: 240, attackSpeed: 1.2 } }
      ],
      [
        { id: 'sc_3_1', name: 'Ozone Detection', tier: 1, cost: 80, description: 'Detects stealth/camo creeps and +15 Range', statBoosts: { camoDetection: true, range: 15 } },
        { id: 'sc_3_2', name: 'Sky Watcher', tier: 2, cost: 200, description: '+40% damage against flying creeps (wyverns)', statBoosts: { range: 25, damage: 12 } },
        { id: 'sc_3_3', name: 'Cyclone Shield', tier: 3, cost: 550, description: 'Pushes flying and light creeps back along the path', statBoosts: { knockbackPower: 25 } },
        { id: 'sc_3_4', name: 'Typhoon Summon', tier: 4, cost: 1500, description: 'Active: Summons a wandering tornado lifting creeps airborne', statBoosts: { damage: 55 }, grantsAbility: { id: 'sc_tornado', name: 'Typhoon', description: 'Lifts creeps airborne for 5s', cooldown: 30, icon: '🌪️' } },
        { id: 'sc_3_5', name: 'Eye of the Hurricane', tier: 5, cost: 5100, description: 'Dominates battlefield weather, protecting all defenses from storm hazards', statBoosts: { damage: 180, range: 50 } }
      ]
    ]
  },

  // 6. Void Gate (Specialized)
  void_gate: {
    id: 'void_gate',
    name: 'Void Gate',
    title: 'Abyssal Nether Portal',
    class: 'arcane',
    faction: 'void',
    race: 'demon',
    rarity: 'epic',
    baseCost: 450,
    description: 'Tears open a gateway to the Void, summoning shadow sentinels and swallowing creep health directly into raw true damage.',
    color: '#4f46e5',
    accentColor: '#3730a3',
    icon: '🕳️',
    baseStats: {
      range: 120,
      damage: 38,
      attackSpeed: 1.0,
      pierce: 5,
      damageType: 'true',
      splashRadius: 35
    },
    upgradePaths: [
      [
        { id: 'vg_1_1', name: 'Dark Pull', tier: 1, cost: 140, description: '+8 Damage and pulls creeps toward portal', statBoosts: { damage: 8, knockbackPower: -15 } },
        { id: 'vg_1_2', name: 'Soul Siphon', tier: 2, cost: 320, description: 'Drains 15 health per second from creeps in range', statBoosts: { damage: 18 } },
        { id: 'vg_1_3', name: 'Event Horizon', tier: 3, cost: 800, description: 'Creeps below 12% HP are instantly swallowed and executed', statBoosts: { damage: 45, splashRadius: 20 } },
        { id: 'vg_1_4', name: 'Nether Rift', tier: 4, cost: 2200, description: 'Fires dark antimatter bolts dealing massive True damage', statBoosts: { damage: 110, pierce: 4 } },
        { id: 'vg_1_5', name: 'Singularity Maw', tier: 5, cost: 6900, description: 'Tears the fabric of space, annihilating whole wave segments', statBoosts: { damage: 360, splashRadius: 50 } }
      ],
      [
        { id: 'vg_2_1', name: 'Shadow Minion', tier: 1, cost: 160, description: 'Spawns 1 shadow minion to block creeps on path', statBoosts: { damage: 10 } },
        { id: 'vg_2_2', name: 'Abyssal Phalanx', tier: 2, cost: 350, description: 'Spawns 2 elite shadow fiends with fast attack speed', statBoosts: { damage: 22, attackSpeed: 0.2 } },
        { id: 'vg_2_3', name: 'Void Reavers', tier: 3, cost: 850, description: 'Shadow minions inflict bleeding and bypass enemy armor', statBoosts: { damage: 50, pierce: 2 } },
        { id: 'vg_2_4', name: 'Demon Prince Guard', tier: 4, cost: 2400, description: 'Summons a colossal Nether Demon holding the frontline', statBoosts: { damage: 125, range: 25 } },
        { id: 'vg_2_5', name: 'Legion of the Abyss', tier: 5, cost: 7400, description: 'Continuously pours forth a legion of invincible void warriors', statBoosts: { damage: 380, attackSpeed: 0.5 } }
      ],
      [
        { id: 'vg_3_1', name: 'Unseen Sight', tier: 1, cost: 110, description: 'Detects stealth creeps and +20 Range', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'vg_3_2', name: 'Abyssal Curse', tier: 2, cost: 260, description: 'Cursed enemies take +25% magic and true damage', statBoosts: { range: 20 } },
        { id: 'vg_3_3', name: 'Void Resonance', tier: 3, cost: 700, description: 'Allied Void and Dark towers gain +30% damage', statBoosts: { damage: 35 } },
        { id: 'vg_3_4', name: 'Abyssal Gatekeeper', tier: 4, cost: 1900, description: 'Active: Banishes the strongest creep on screen to the void for 6s', statBoosts: { damage: 90 }, grantsAbility: { id: 'vg_banish', name: 'Void Banishment', description: 'Banishes target creep for 6s', cooldown: 35, icon: '🌌' } },
        { id: 'vg_3_5', name: 'Cosmic Devourer', tier: 5, cost: 6200, description: 'Boss units lose 2% max HP per second when inside aura', statBoosts: { damage: 290, range: 45 } }
      ]
    ]
  },

  // 7. Sunken Totem (Specialized)
  sunken_totem: {
    id: 'sunken_totem',
    name: 'Sunken Totem',
    title: 'Abyssal Tidal Monolith',
    class: 'support',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'rare',
    baseCost: 260,
    description: 'Summons surging subterranean water tides, dousing fire, slowing creeps in deep mud, and washing waves back.',
    color: '#0891b2',
    accentColor: '#0e7490',
    icon: '🗿',
    baseStats: {
      range: 125,
      damage: 18,
      attackSpeed: 1.1,
      pierce: 5,
      damageType: 'water',
      splashRadius: 35,
      slowEffect: { multiplier: 0.7, duration: 2.5 }
    },
    upgradePaths: [
      [
        { id: 'st_1_1', name: 'Deep Quagmire', tier: 1, cost: 90, description: 'Increases slow effect to 40%', statBoosts: { slowEffect: { multiplier: 0.6, duration: 3.0 } } },
        { id: 'st_1_2', name: 'Crushing Undertow', tier: 2, cost: 210, description: '+10 Water Damage and extends slow radius', statBoosts: { damage: 10, splashRadius: 15 } },
        { id: 'st_1_3', name: 'Riptide Current', tier: 3, cost: 550, description: 'Tides push creeps backwards along track by 60 units', statBoosts: { damage: 22, knockbackPower: 25 } },
        { id: 'st_1_4', name: 'Abyssal Geyser', tier: 4, cost: 1500, description: 'Erupts high-pressure geysers throwing creeps airborne', statBoosts: { damage: 60, splashRadius: 30 } },
        { id: 'st_1_5', name: 'Wrath of the Leviathan', tier: 5, cost: 5200, description: 'Summons tidal whirlpools drowning entire creep regiments', statBoosts: { damage: 190, knockbackPower: 50 } }
      ],
      [
        { id: 'st_2_1', name: 'Moisture Blessing', tier: 1, cost: 100, description: 'Adjacent towers gain +10% attack range', statBoosts: { range: 20 } },
        { id: 'st_2_2', name: 'Cleansing Mist', tier: 2, cost: 230, description: 'Purges negative effects and slows from nearby towers', statBoosts: { range: 15, damage: 8 } },
        { id: 'st_2_3', name: 'Coral Infusion', tier: 3, cost: 580, description: 'Allied water and ice towers deal +25% bonus damage', statBoosts: { damage: 25 } },
        { id: 'st_2_4', name: 'Tidal Surging', tier: 4, cost: 1600, description: 'Active: Sweeps a tidal wave across the screen dealing 400 damage', statBoosts: { damage: 65 }, grantsAbility: { id: 'st_tidal_wave', name: 'Tidal Wave', description: 'Sweeps across screen knocking all creeps back', cooldown: 30, icon: '🌊' } },
        { id: 'st_2_5', name: 'Oceanic Sanctuary', tier: 5, cost: 5400, description: 'Grants continuous life regen to castle and massive water damage aura', statBoosts: { damage: 175, range: 45 } }
      ],
      [
        { id: 'st_3_1', name: 'Sonar Echo', tier: 1, cost: 80, description: 'Detects stealth/camo creeps in radius', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'st_3_2', name: 'Brine Drench', tier: 2, cost: 200, description: 'Drenched creeps take +30% lightning and cold damage', statBoosts: { damage: 12 } },
        { id: 'st_3_3', name: 'Flash Freeze Chill', tier: 3, cost: 520, description: 'Combines with frost towers to freeze enemies solid', statBoosts: { damage: 28, attackSpeed: 0.2 } },
        { id: 'st_3_4', name: 'Maelstrom Snare', tier: 4, cost: 1450, description: 'Traps creeping groups in place for 3 seconds', statBoosts: { damage: 70 } },
        { id: 'st_3_5', name: 'Triton Scepter', tier: 5, cost: 4900, description: 'Fires trident water blasts dealing 240 True damage across track', statBoosts: { damage: 210, pierce: 8 } }
      ]
    ]
  },

  // 8. Phoenix Nest (Specialized)
  phoenix_nest: {
    id: 'phoenix_nest',
    name: 'Phoenix Nest',
    title: 'Roost of the Solar Avians',
    class: 'ranged',
    faction: 'solaris',
    race: 'celestial',
    rarity: 'epic',
    baseCost: 400,
    description: 'Breeds majestic celestial firebirds that circle above the battlefield, diving upon enemies with radiant solar fire.',
    color: '#f97316',
    accentColor: '#ea580c',
    icon: '🪺',
    baseStats: {
      range: 160,
      damage: 34,
      attackSpeed: 1.3,
      pierce: 3,
      damageType: 'fire',
      splashRadius: 30,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'pn_1_1', name: 'Kindled Embers', tier: 1, cost: 120, description: '+7 Fire Damage per dive', statBoosts: { damage: 7 } },
        { id: 'pn_1_2', name: 'Napalm Plumes', tier: 2, cost: 280, description: 'Leaves burning fire trails on track that burn creeps', statBoosts: { damage: 15, splashRadius: 15 } },
        { id: 'pn_1_3', name: 'Sunfire Dive', tier: 3, cost: 720, description: 'Firebirds dive with explosive impact, dealing 60 damage', statBoosts: { damage: 35, splashRadius: 25 } },
        { id: 'pn_1_4', name: 'Solar Flare Bombardment', tier: 4, cost: 2000, description: 'Rains down continuous solar meteors along the path', statBoosts: { damage: 95, pierce: 4 } },
        { id: 'pn_1_5', name: 'Everlasting Supernova', tier: 5, cost: 6800, description: 'Firebird detonates in an apocalyptic supernova, vaporizing swarms', statBoosts: { damage: 320, splashRadius: 60 } }
      ],
      [
        { id: 'pn_2_1', name: 'Dual Fledglings', tier: 1, cost: 150, description: 'Summons a 2nd firebird to patrol the route', statBoosts: { attackSpeed: 0.3 } },
        { id: 'pn_2_2', name: 'Gale Wingbeats', tier: 2, cost: 320, description: 'Firebirds fly 35% faster and attack more frequently', statBoosts: { attackSpeed: 0.4, range: 25 } },
        { id: 'pn_2_3', name: 'Flock of Embers', tier: 3, cost: 800, description: 'Summons a 3rd firebird, creating overlapping fiery crossfire', statBoosts: { damage: 30, attackSpeed: 0.3 } },
        { id: 'pn_2_4', name: 'Blazing Armada', tier: 4, cost: 2200, description: 'Patrol flock expands to 4 firebirds with increased dive radius', statBoosts: { damage: 80, attackSpeed: 0.5 } },
        { id: 'pn_2_5', name: 'Solar Avian Legion', tier: 5, cost: 7100, description: 'Command 6 celestial phoenixes dominating the entire sky', statBoosts: { damage: 260, attackSpeed: 0.8 } }
      ],
      [
        { id: 'pn_3_1', name: 'Warm Radiance', tier: 1, cost: 110, description: 'Nearby towers gain +10% damage', statBoosts: { range: 20 } },
        { id: 'pn_3_2', name: 'Rebirth Blessing', tier: 2, cost: 260, description: 'Regenerates 1 castle life every 30 seconds (up to max)', statBoosts: { range: 20, damage: 10 } },
        { id: 'pn_3_3', name: 'Purifying Sunlight', tier: 3, cost: 650, description: 'Holy/Fire damage strips immunities from creeps', statBoosts: { damage: 30 } },
        { id: 'pn_3_4', name: 'Phoenix Rebirth Rite', tier: 4, cost: 1800, description: 'Active: Restores 10 castle lives instantly and clears screen of lesser creeps', statBoosts: { damage: 70 }, grantsAbility: { id: 'pn_rebirth', name: 'Phoenix Rebirth', description: 'Restores 10 castle lives and blasts creeps', cooldown: 60, icon: '🪶' } },
        { id: 'pn_3_5', name: 'Heart of the Sun', tier: 5, cost: 6400, description: 'Allied fire towers deal double damage and ignite bosses indefinitely', statBoosts: { damage: 240, range: 50 } }
      ]
    ]
  },

  // 9. Dragonfire Cannon (Legendary Evolution 1)
  dragonfire_cannon: {
    id: 'dragonfire_cannon',
    name: 'Dragonfire Cannon',
    title: 'Draconic Siege Mortar',
    class: 'siege',
    faction: 'solaris',
    race: 'dragonborn',
    rarity: 'legendary',
    baseCost: 550,
    description: 'Forged from red dragon bone and molten brass. Fires pressurized dragonfire shells that saturate wide choke points in infernal flames.',
    color: '#dc2626',
    accentColor: '#991b1b',
    icon: '🐉',
    baseStats: {
      range: 150,
      damage: 75,
      attackSpeed: 0.9,
      pierce: 6,
      damageType: 'fire',
      splashRadius: 45,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'dfc_1_1', name: 'Molten Bore', tier: 1, cost: 200, description: '+20 Damage and larger explosion', statBoosts: { damage: 20, splashRadius: 10 } },
        { id: 'dfc_1_2', name: 'Napalm Cluster', tier: 2, cost: 450, description: 'Shells shatter into burning submunitions', statBoosts: { damage: 40, splashRadius: 20 } },
        { id: 'dfc_1_3', name: 'Wyrmbreath Core', tier: 3, cost: 1100, description: 'Ignites ground for 8s, dealing 60 fire damage/s', statBoosts: { damage: 90, pierce: 3 } },
        { id: 'dfc_1_4', name: 'Dragon Calamity Shells', tier: 4, cost: 3200, description: 'Massive shells pulverize armored creeps for 350 damage', statBoosts: { damage: 220, splashRadius: 30 } },
        { id: 'dfc_1_5', name: 'Hellkite Armageddon', tier: 5, cost: 9500, description: 'Unleashes apocalyptic orbital dragonfire eradicating everything in radius', statBoosts: { damage: 650, splashRadius: 50 } }
      ],
      [
        { id: 'dfc_2_1', name: 'Bellows Charger', tier: 1, cost: 180, description: '+25% Attack Speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'dfc_2_2', name: 'Twin Wyrm Barrels', tier: 2, cost: 420, description: 'Fires two shells per volley', statBoosts: { damage: 30, attackSpeed: 0.2 } },
        { id: 'dfc_2_3', name: 'Gatling Mortar', tier: 3, cost: 1050, description: 'Rapidly fires sustained barrages of mini dragon shells', statBoosts: { damage: 70, attackSpeed: 0.5 } },
        { id: 'dfc_2_4', name: 'Dragonrage Volley', tier: 4, cost: 3000, description: 'Active: Fires 20 consecutive dragonfire rounds in 4 seconds', statBoosts: { damage: 180 }, grantsAbility: { id: 'dfc_volley', name: 'Dragonrage Volley', description: 'Fires 20 dragonfire shells rapidly', cooldown: 30, icon: '🔥' } },
        { id: 'dfc_2_5', name: 'Continuous Magma Stream', tier: 5, cost: 9200, description: 'Spews a continuous stream of pure dragon magma without reloading', statBoosts: { damage: 580, attackSpeed: 1.0 } }
      ],
      [
        { id: 'dfc_3_1', name: 'Wyrm Scent', tier: 1, cost: 150, description: 'Detects stealth creeps and +30 Range', statBoosts: { range: 30, camoDetection: true } },
        { id: 'dfc_3_2', name: 'Sulfur Shrapnel', tier: 2, cost: 380, description: 'Shrapnel inflicts bleed and melts 30% creep armor', statBoosts: { damage: 35 } },
        { id: 'dfc_3_3', name: 'Apex Predator Rounds', tier: 3, cost: 950, description: 'Deals 2x damage to Bosses and elite monsters', statBoosts: { damage: 85, range: 25 } },
        { id: 'dfc_3_4', name: 'Dragon Roar Concussion', tier: 4, cost: 2800, description: 'Explosions stun hit creeps for 2.5 seconds', statBoosts: { damage: 170, knockbackPower: 35 } },
        { id: 'dfc_3_5', name: 'Titan Wyrm Dominator', tier: 5, cost: 8900, description: 'Dominates the field; bosses take 50% more damage from all allied towers', statBoosts: { damage: 520, range: 60 } }
      ]
    ]
  },

  // 10. Dragonheart Citadel (Legendary Evolution 2)
  dragonheart_citadel: {
    id: 'dragonheart_citadel',
    name: 'Dragonheart Citadel',
    title: 'Apex Sovereign Stronghold',
    class: 'siege',
    faction: 'solaris',
    race: 'dragonborn',
    rarity: 'mythic',
    baseCost: 950,
    description: 'An immense fortress crowned with an ancient dragon heart. Summons living fire drakes while raining devastating volcanic bombardment.',
    color: '#b91c1c',
    accentColor: '#7f1d1d',
    icon: '🏰',
    baseStats: {
      range: 170,
      damage: 130,
      attackSpeed: 1.0,
      pierce: 8,
      damageType: 'fire',
      splashRadius: 55,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'dhc_1_1', name: 'Volcanic Core', tier: 1, cost: 350, description: '+35 Damage and +15 Range', statBoosts: { damage: 35, range: 15 } },
        { id: 'dhc_1_2', name: 'Draconic Shockwave', tier: 2, cost: 800, description: 'Explosions create shockwaves spanning 70 radius', statBoosts: { damage: 80, splashRadius: 20 } },
        { id: 'dhc_1_3', name: 'Heart of Mount Infernum', tier: 3, cost: 2200, description: 'Shells vaporize standard creeps instantly on direct hit', statBoosts: { damage: 190, pierce: 5 } },
        { id: 'dhc_1_4', name: 'Dragonlord Cataclysm', tier: 4, cost: 6500, description: 'Rains molten meteors across entire track', statBoosts: { damage: 450, splashRadius: 40 } },
        { id: 'dhc_1_5', name: 'Primordial Dragon God Maw', tier: 5, cost: 18500, description: 'Awakens primordial wyrm deity; obliterates boss HP bars in seconds', statBoosts: { damage: 1200, splashRadius: 70 } }
      ],
      [
        { id: 'dhc_2_1', name: 'Drake Hatchery', tier: 1, cost: 400, description: 'Spawns 2 flying fire drakes to attack creeps along path', statBoosts: { attackSpeed: 0.2 } },
        { id: 'dhc_2_2', name: 'Elder Drake Brood', tier: 2, cost: 900, description: 'Drakes gain fire breath and +40 Damage', statBoosts: { damage: 70, attackSpeed: 0.3 } },
        { id: 'dhc_2_3', name: 'Draconic Phalanx', tier: 3, cost: 2400, description: 'Summons 4 armored dragon soldiers blocking the path', statBoosts: { damage: 160 } },
        { id: 'dhc_2_4', name: 'Dragonflight Swarm', tier: 4, cost: 6800, description: 'Active: Calls 12 dragons strafing the entire map with napalm', statBoosts: { damage: 400 }, grantsAbility: { id: 'dhc_flight', name: 'Dragonflight Swarm', description: 'Calls 12 dragons strafing screen', cooldown: 45, icon: '🐲' } },
        { id: 'dhc_2_5', name: 'Sovereign Dragonflight', tier: 5, cost: 19000, description: 'Permanent fleet of 8 elder dragons incinerating all lanes', statBoosts: { damage: 1100, attackSpeed: 0.8 } }
      ],
      [
        { id: 'dhc_3_1', name: 'Bastion Fortification', tier: 1, cost: 320, description: '+20 Castle Max Lives and +25 Range', statBoosts: { range: 25 } },
        { id: 'dhc_3_2', name: 'Dragon Ward Aura', tier: 2, cost: 750, description: 'Allied towers in range take no damage and gain +25% attack speed', statBoosts: { range: 30, damage: 60 } },
        { id: 'dhc_3_3', name: 'Dragon Scales Barrier', tier: 3, cost: 2000, description: 'Castle gains 15 regenerating shield points', statBoosts: { damage: 140 } },
        { id: 'dhc_3_4', name: 'Heartbeat of Eternity', tier: 4, cost: 6200, description: 'Heals castle for 5 lives per wave and increases all player income by 40%', statBoosts: { damage: 380, goldPerWave: 800 } },
        { id: 'dhc_3_5', name: 'Eternal Dragon Bastion', tier: 5, cost: 18000, description: 'Your castle becomes impervious to normal leaks; radiates blinding holy fire', statBoosts: { damage: 1050, range: 80 } }
      ]
    ]
  },

  // 11. Grand Paladin (Legendary Evolution of Squire)
  grand_paladin: {
    id: 'grand_paladin',
    name: 'Grand Paladin',
    title: 'Holy Champion of the Sun Order',
    class: 'barracks',
    faction: 'solaris',
    race: 'human',
    rarity: 'legendary',
    baseCost: 500,
    description: 'Deploys radiant holy crusaders clad in blessed gold armor. Blocks elite monsters, casts holy smite, and heals nearby soldiers.',
    color: '#eab308',
    accentColor: '#ca8a04',
    icon: '🛡️',
    baseStats: {
      range: 110,
      damage: 60,
      attackSpeed: 1.3,
      pierce: 4,
      damageType: 'holy',
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'gp_1_1', name: 'Aegis of Radiance', tier: 1, cost: 180, description: 'Soldiers gain +50% HP and +8 Armor', statBoosts: { damage: 15 } },
        { id: 'gp_1_2', name: 'Sanctified Shieldwall', tier: 2, cost: 420, description: 'Blocks up to 4 creeps per soldier and reflects 40% damage', statBoosts: { damage: 30, pierce: 2 } },
        { id: 'gp_1_3', name: 'Dawn Bulwark', tier: 3, cost: 1100, description: 'Soldiers cast holy shields absorbing 500 damage every 10s', statBoosts: { damage: 75, range: 15 } },
        { id: 'gp_1_4', name: 'Archangel Phalanx', tier: 4, cost: 3100, description: 'Soldiers become invulnerable for 6s when reaching low health', statBoosts: { damage: 180, pierce: 3 } },
        { id: 'gp_1_5', name: 'Immortal Sun Crusader', tier: 5, cost: 9200, description: 'Crusaders cannot die; smite all colliding enemies for 600 Holy damage', statBoosts: { damage: 550, attackSpeed: 0.5 } }
      ],
      [
        { id: 'gp_2_1', name: 'Consecrated Blade', tier: 1, cost: 190, description: '+20 Holy Strike Damage', statBoosts: { damage: 20 } },
        { id: 'gp_2_2', name: 'Holy Cleave', tier: 2, cost: 440, description: 'Strikes release waves of solar light damaging 3 creeps', statBoosts: { damage: 45, pierce: 2 } },
        { id: 'gp_2_3', name: 'Judgement Hammer', tier: 3, cost: 1150, description: 'Crusaders hammer ground, stunning creeps for 2.5s', statBoosts: { damage: 100, splashRadius: 30 } },
        { id: 'gp_2_4', name: 'Wrath of the Heavens', tier: 4, cost: 3300, description: 'Active: Calls celestial pillar of light burning all creeps in lane', statBoosts: { damage: 240 }, grantsAbility: { id: 'gp_wrath', name: 'Heavenly Wrath', description: 'Calls holy pillar striking for 1,500 Holy damage', cooldown: 30, icon: '⚡' } },
        { id: 'gp_2_5', name: 'Sword of the High Seraph', tier: 5, cost: 9600, description: 'Slashing broadswords slice demons and bosses with pure True damage', statBoosts: { damage: 620, attackSpeed: 0.8 } }
      ],
      [
        { id: 'gp_3_1', name: 'Aura of Devotion', tier: 1, cost: 160, description: 'Allied towers in range gain +15% damage', statBoosts: { range: 25 } },
        { id: 'gp_3_2', name: 'Healing Font', tier: 2, cost: 380, description: 'Heals active Hero for 10% HP every 12 seconds', statBoosts: { range: 20, damage: 25 } },
        { id: 'gp_3_3', name: 'Sanctuary Ward', tier: 3, cost: 980, description: 'Allied towers gain +20% attack speed and camo detection', statBoosts: { damage: 65, camoDetection: true } },
        { id: 'gp_3_4', name: 'Beacon of Hope', tier: 4, cost: 2900, description: 'Reduces all allied hero ability cooldowns by 25%', statBoosts: { damage: 160, range: 35 } },
        { id: 'gp_3_5', name: 'Cathedral of the Sun', tier: 5, cost: 8800, description: 'Erects holy cathedral domain where demons lose 50% speed and take double damage', statBoosts: { damage: 480, range: 60 } }
      ]
    ]
  },

  // 12. Astral Sharpshooter (Legendary Evolution of Archer)
  astral_sharpshooter: {
    id: 'astral_sharpshooter',
    name: 'Astral Sharpshooter',
    title: 'Starlight Longbow Sniper',
    class: 'ranged',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'legendary',
    baseCost: 480,
    description: 'An elite elven marksman armed with starlight arrows. Attacks with extreme range and piercing precision, eliminating priority targets.',
    color: '#10b981',
    accentColor: '#059669',
    icon: '🏹',
    baseStats: {
      range: 220,
      damage: 65,
      attackSpeed: 1.5,
      pierce: 4,
      damageType: 'physical',
      camoDetection: true,
      projectileSpeed: 900
    },
    upgradePaths: [
      [
        { id: 'as_1_1', name: 'Starforged Arrowhead', tier: 1, cost: 170, description: '+20 Damage and +2 Pierce', statBoosts: { damage: 20, pierce: 2 } },
        { id: 'as_1_2', name: 'Constellation Pierce', tier: 2, cost: 390, description: 'Arrows pass through up to 8 creeps in a line', statBoosts: { damage: 45, pierce: 4 } },
        { id: 'as_1_3', name: 'Superluminal Arrow', tier: 3, cost: 1050, description: 'Arrows fly at light speed, hitting targets instantaneously', statBoosts: { damage: 110, projectileSpeed: 1500 } },
        { id: 'as_1_4', name: 'Cosmic Railgun Bow', tier: 4, cost: 3000, description: 'Fires massive astral beam piercing entire screen length', statBoosts: { damage: 270, pierce: 15 } },
        { id: 'as_1_5', name: 'Galactic Ballista', tier: 5, cost: 9000, description: 'Shoots celestial arrows dealing 850 True damage across infinite targets', statBoosts: { damage: 750, pierce: 30 } }
      ],
      [
        { id: 'as_2_1', name: 'Gale Draw', tier: 1, cost: 180, description: '+30% Attack Speed', statBoosts: { attackSpeed: 0.3 } },
        { id: 'as_2_2', name: 'Triple Star Barrage', tier: 2, cost: 420, description: 'Fires 3 arrows per shot', statBoosts: { damage: 35, attackSpeed: 0.25 } },
        { id: 'as_2_3', name: 'Starlight Machine Bow', tier: 3, cost: 1100, description: 'Fires a relentless storm of 5 arrows per second', statBoosts: { damage: 85, attackSpeed: 0.7 } },
        { id: 'as_2_4', name: 'Starfall Hail', tier: 4, cost: 3200, description: 'Active: Rains 100 starlight arrows covering the whole track', statBoosts: { damage: 220 }, grantsAbility: { id: 'as_starfall', name: 'Starfall Hail', description: 'Rains 100 starlight arrows across map', cooldown: 28, icon: '🌠' } },
        { id: 'as_2_5', name: 'Infinite Starlight Torrent', tier: 5, cost: 9400, description: 'Fires 12 starlight arrows every 0.2 seconds shredding bosses', statBoosts: { damage: 620, attackSpeed: 1.5 } }
      ],
      [
        { id: 'as_3_1', name: 'Eagle Eye Scope', tier: 1, cost: 150, description: '+60 Range and detects all stealth/camo', statBoosts: { range: 60, camoDetection: true } },
        { id: 'as_3_2', name: 'Bane of Giants', tier: 2, cost: 360, description: '+50% damage against armored creeps and bosses', statBoosts: { damage: 40, range: 40 } },
        { id: 'as_3_3', name: 'Critical Starlight', tier: 3, cost: 950, description: '35% chance to critically strike for 3.5x damage', statBoosts: { damage: 95 } },
        { id: 'as_3_4', name: 'Apex Sniper Mark', tier: 4, cost: 2800, description: 'Marks target: all allied towers deal +40% damage to marked foe', statBoosts: { damage: 210, range: 70 } },
        { id: 'as_3_5', name: 'One Shot God', tier: 5, cost: 8600, description: 'Infinite map-wide range; headshots instantly eliminate non-boss targets', statBoosts: { damage: 680, range: 400 } }
      ]
    ]
  },

  // 13. Tempest Furnace (Tower Fusion 1: Ember Cannon + Stormcaller)
  tempest_furnace: {
    id: 'tempest_furnace',
    name: 'Tempest Furnace',
    title: 'Pyroclastic Plasma Reactor',
    class: 'siege',
    faction: 'ironclad',
    race: 'dwarf',
    rarity: 'mythic',
    baseCost: 1200,
    description: 'A colossal fusion reactor combining volcanic magma and thunder leylines. Discharges superheated plasma storm clouds across the battlefield.',
    color: '#f59e0b',
    accentColor: '#d97706',
    icon: '🌋',
    baseStats: {
      range: 160,
      damage: 140,
      attackSpeed: 1.2,
      pierce: 8,
      damageType: 'lightning',
      splashRadius: 50,
      chainCount: 6,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'tf_1_1', name: 'Plasma Injector', tier: 1, cost: 400, description: '+40 Damage and +15 Range', statBoosts: { damage: 40, range: 15 } },
        { id: 'tf_1_2', name: 'Superheated Core', tier: 2, cost: 950, description: 'Plasma pools ignite on the ground for 6 seconds', statBoosts: { damage: 90, splashRadius: 20 } },
        { id: 'tf_1_3', name: 'Thermonuclear Meltdown', tier: 3, cost: 2600, description: 'Fires plasma bombs stripping 100% armor and shields', statBoosts: { damage: 220, pierce: 4 } },
        { id: 'tf_1_4', name: 'Plasma Storm Eruption', tier: 4, cost: 7200, description: 'Erupts continuous electrical firestorms engulfing the entire track', statBoosts: { damage: 520, splashRadius: 40 } },
        { id: 'tf_1_5', name: 'Core of the Supernova', tier: 5, cost: 21000, description: 'Vaporizes everything in path with pure solar plasma', statBoosts: { damage: 1450, splashRadius: 60 } }
      ],
      [
        { id: 'tf_2_1', name: 'Arc Turbine', tier: 1, cost: 420, description: '+35% Attack Speed and +2 Chain count', statBoosts: { attackSpeed: 0.35, chainCount: 2 } },
        { id: 'tf_2_2', name: 'Dual Arc Chamber', tier: 2, cost: 1000, description: 'Fires 2 lightning fireballs per volley', statBoosts: { damage: 80, attackSpeed: 0.3 } },
        { id: 'tf_2_3', name: 'Chain Thunderstorm', tier: 3, cost: 2800, description: 'Lightning bolts bounce across up to 12 creeps', statBoosts: { damage: 200, chainCount: 6 } },
        { id: 'tf_2_4', name: 'Tempest Overdrive', tier: 4, cost: 7500, description: 'Active: Discharges 2,500 damage lightning storm across entire map', statBoosts: { damage: 480 }, grantsAbility: { id: 'tf_tempest', name: 'Tempest Storm', description: 'Screen-wide 2,500 damage lightning storm', cooldown: 35, icon: '⚡' } },
        { id: 'tf_2_5', name: 'God of the Tempest', tier: 5, cost: 22000, description: 'Permanent relentless electrical storms striking continuously', statBoosts: { damage: 1350, attackSpeed: 1.0 } }
      ],
      [
        { id: 'tf_3_1', name: 'Thermal Radar', tier: 1, cost: 350, description: 'Detects stealth creeps and +40 Range', statBoosts: { range: 40, camoDetection: true } },
        { id: 'tf_3_2', name: 'Electromagnetic EMP', tier: 2, cost: 850, description: 'Shocks and disables creep active abilities for 4s', statBoosts: { damage: 70 } },
        { id: 'tf_3_3', name: 'Searing Radiation', tier: 3, cost: 2400, description: 'Radiation aura melts 5% max HP per second from all creeps in range', statBoosts: { damage: 170, range: 30 } },
        { id: 'tf_3_4', name: 'Magnetic Kinetic Driver', tier: 4, cost: 6800, description: 'Knocks back all hit creeps by 80 units', statBoosts: { damage: 420, knockbackPower: 50 } },
        { id: 'tf_3_5', name: 'Cataclysmic Forge', tier: 5, cost: 20000, description: 'Generates 1,000 gold per wave and buffs all allied towers by +50% damage', statBoosts: { damage: 1200, range: 70, goldPerWave: 1000 } }
      ]
    ]
  },

  // 14. Glacial Arcanum (Tower Fusion 2: Frost Witch + Chrono Tower)
  glacial_arcanum: {
    id: 'glacial_arcanum',
    name: 'Glacial Arcanum',
    title: 'Absolute Zero Chrono Spire',
    class: 'arcane',
    faction: 'arcane',
    race: 'human',
    rarity: 'mythic',
    baseCost: 1350,
    description: 'Fuses freezing cryogenic frost with temporal chronomancy, trapping enemies in stasis and absolute zero pockets.',
    color: '#06b6d4',
    accentColor: '#0284c7',
    icon: '❄️',
    baseStats: {
      range: 165,
      damage: 110,
      attackSpeed: 1.2,
      pierce: 8,
      damageType: 'magic',
      splashRadius: 50,
      camoDetection: true,
      slowEffect: { multiplier: 0.4, duration: 4.0 }
    },
    upgradePaths: [
      [
        { id: 'ga_1_1', name: 'Sub-Zero Pulse', tier: 1, cost: 420, description: '+30 Damage and freezes creeps solid for 2s', statBoosts: { damage: 30 } },
        { id: 'ga_1_2', name: 'Permafrost Dilation', tier: 2, cost: 1050, description: 'Slow effect reduced to 80% movement reduction', statBoosts: { damage: 80, splashRadius: 20 } },
        { id: 'ga_1_3', name: 'Glacial Shatter', tier: 3, cost: 2900, description: 'Frozen creeps shatter when damaged, dealing 300 AoE damage', statBoosts: { damage: 210, pierce: 5 } },
        { id: 'ga_1_4', name: 'Absolute Zero Field', tier: 4, cost: 7800, description: 'All non-boss creeps in radius are completely frozen in place', statBoosts: { damage: 510, splashRadius: 40 } },
        { id: 'ga_1_5', name: 'Cosmic Cryostasis', tier: 5, cost: 23000, description: 'Stops time and freezes entire map solid for 8 seconds', statBoosts: { damage: 1400, splashRadius: 80 } }
      ],
      [
        { id: 'ga_2_1', name: 'Chrono Flurry', tier: 1, cost: 440, description: '+30% Attack Speed and +20 Range', statBoosts: { attackSpeed: 0.3, range: 20 } },
        { id: 'ga_2_2', name: 'Ice Shard Gatling', tier: 2, cost: 1100, description: 'Rapidly fires volleys of cryogenic icicles', statBoosts: { damage: 75, attackSpeed: 0.4 } },
        { id: 'ga_2_3', name: 'Time Dilation Blizzard', tier: 3, cost: 3000, description: 'Continuous blizzard storm slowing everything on screen', statBoosts: { damage: 190, splashRadius: 35 } },
        { id: 'ga_2_4', name: 'Glacial Time Rewind', tier: 4, cost: 8100, description: 'Active: Rewinds frozen creeps 400 units backwards on track', statBoosts: { damage: 460 }, grantsAbility: { id: 'ga_rewind', name: 'Glacial Rewind', description: 'Rewinds creeps 400 units backwards', cooldown: 35, icon: '⏪' } },
        { id: 'ga_2_5', name: 'Everlasting Winter Paradox', tier: 5, cost: 24000, description: 'Bends time so allied towers attack 3x faster while enemies move at 10% speed', statBoosts: { damage: 1300, attackSpeed: 1.0 } }
      ],
      [
        { id: 'ga_3_1', name: 'True Ice Vision', tier: 1, cost: 380, description: 'Permanent camo detection and +40 Range', statBoosts: { range: 40, camoDetection: true } },
        { id: 'ga_3_2', name: 'Brittle Armor Curse', tier: 2, cost: 950, description: 'Frozen creeps lose all armor and take +40% physical damage', statBoosts: { damage: 70 } },
        { id: 'ga_3_3', name: 'Stasis Trap', tier: 3, cost: 2700, description: 'Leaves stasis mines along path trapping passing monsters', statBoosts: { damage: 180, splashRadius: 30 } },
        { id: 'ga_3_4', name: 'Boss Freeze Ward', tier: 4, cost: 7400, description: 'Enables freezing bosses for 3 full seconds', statBoosts: { damage: 430, range: 35 } },
        { id: 'ga_3_5', name: 'Sovereign of the Frozen Age', tier: 5, cost: 22000, description: 'Bosses entering range take 4,000 True damage and are slowed by 60%', statBoosts: { damage: 1250, range: 60 } }
      ]
    ]
  },

  // 15. Titan Siege Engine (Tower Fusion 3: Ballista + Iron Golem)
  titan_siege_engine: {
    id: 'titan_siege_engine',
    name: 'Titan Siege Engine',
    title: 'Hydraulic Colossus Crawler',
    class: 'siege',
    faction: 'ironclad',
    race: 'dwarf',
    rarity: 'mythic',
    baseCost: 1400,
    description: 'Mounts a colossal hydraulic balistraria onto a living iron construct, bombarding the entire battlefield with armor-shattering kinetic slugs.',
    color: '#64748b',
    accentColor: '#475569',
    icon: '⚙️',
    baseStats: {
      range: 175,
      damage: 180,
      attackSpeed: 0.8,
      pierce: 10,
      damageType: 'physical',
      splashRadius: 55,
      knockbackPower: 60,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'tse_1_1', name: 'Dense Depleted Uranium Shells', tier: 1, cost: 450, description: '+50 Damage and +20 Range', statBoosts: { damage: 50, range: 20 } },
        { id: 'tse_1_2', name: 'Tectonic Shockwave', tier: 2, cost: 1100, description: 'Slugs trigger ground tremors stunning creeps for 2.5s', statBoosts: { damage: 110, splashRadius: 25 } },
        { id: 'tse_1_3', name: 'Bunker Buster Slugs', tier: 3, cost: 3100, description: 'Obliterates all armor and deals 3x damage to bosses', statBoosts: { damage: 280, knockbackPower: 40 } },
        { id: 'tse_1_4', name: 'Seismic Calamity Shells', tier: 4, cost: 8400, description: 'Shatters the ground beneath creeps dealing 1,200 physical damage', statBoosts: { damage: 620, splashRadius: 45 } },
        { id: 'tse_1_5', name: 'World Breaker Mortar', tier: 5, cost: 25000, description: 'Fires tectonic earth-shattering shells dealing 3,500 damage across half the map', statBoosts: { damage: 1750, splashRadius: 80 } }
      ],
      [
        { id: 'tse_2_1', name: 'Hydraulic Auto-Loader', tier: 1, cost: 480, description: '+40% Attack Speed', statBoosts: { attackSpeed: 0.4 } },
        { id: 'tse_2_2', name: 'Twin Rotary Cannons', tier: 2, cost: 1200, description: 'Fires 2 massive slugs per salvo', statBoosts: { damage: 90, attackSpeed: 0.3 } },
        { id: 'tse_2_3', name: 'Gatling Siege Battery', tier: 3, cost: 3300, description: 'Unleashes continuous rapid-fire siege cannonade', statBoosts: { damage: 240, attackSpeed: 0.7 } },
        { id: 'tse_2_4', name: 'Overcharge Barrage', tier: 4, cost: 8800, description: 'Active: Fires 30 consecutive tectonic shells in 5 seconds', statBoosts: { damage: 560 }, grantsAbility: { id: 'tse_barrage', name: 'Siege Barrage', description: 'Fires 30 shells rapidly', cooldown: 30, icon: '💣' } },
        { id: 'tse_2_5', name: 'Infinite Kinetic Driver', tier: 5, cost: 26000, description: 'Fires relentlessly without pause at 3.0 attacks per second', statBoosts: { damage: 1550, attackSpeed: 1.5 } }
      ],
      [
        { id: 'tse_3_1', name: 'Iron Fortress Chassis', tier: 1, cost: 400, description: 'Blocks creeping monsters and grants +30 Range', statBoosts: { range: 30 } },
        { id: 'tse_3_2', name: 'Living Golem Escorts', tier: 2, cost: 1000, description: 'Deploys 2 living iron golems onto the road to block creeps', statBoosts: { damage: 80 } },
        { id: 'tse_3_3', name: 'Aegis Plating Aura', tier: 3, cost: 2900, description: 'Allied towers gain +30% armor and +20% damage', statBoosts: { damage: 190, range: 25 } },
        { id: 'tse_3_4', name: 'Colossus Stride', tier: 4, cost: 8000, description: 'Stomps down nearby creeps for 800 damage whenever they get close', statBoosts: { damage: 500, knockbackPower: 50 } },
        { id: 'tse_3_5', name: 'Titan Bastion Prime', tier: 5, cost: 24000, description: 'An indestructible mobile war bastion; immune to boss stuns and executes', statBoosts: { damage: 1400, range: 60 } }
      ]
    ]
  },

  // 16. Blightheart Spire (Tower Fusion 4: Necromancer + Alchemist Lab)
  blightheart_spire: {
    id: 'blightheart_spire',
    name: 'Blightheart Spire',
    title: 'Unholy Necro-Alchemy Citadel',
    class: 'arcane',
    faction: 'void',
    race: 'undead',
    rarity: 'mythic',
    baseCost: 1300,
    description: 'Combines profane necromancy with volatile alchemy. Defeated creeps explode into noxious plague clouds and resurrect as plague shades.',
    color: '#059669',
    accentColor: '#047857',
    icon: '☣️',
    baseStats: {
      range: 155,
      damage: 120,
      attackSpeed: 1.1,
      pierce: 6,
      damageType: 'magic',
      splashRadius: 45,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'bs_1_1', name: 'Virulent Spores', tier: 1, cost: 410, description: '+35 Damage and spreads poison to adjacent creeps', statBoosts: { damage: 35 } },
        { id: 'bs_1_2', name: 'Corpse Detonation', tier: 2, cost: 1020, description: 'Slain creeps explode for 250 AoE poison damage', statBoosts: { damage: 85, splashRadius: 20 } },
        { id: 'bs_1_3', name: 'Blight Miasma', tier: 3, cost: 2800, description: 'Miasma reduces creep movement speed by 50% and melts armor', statBoosts: { damage: 210, pierce: 3 } },
        { id: 'bs_1_4', name: 'Epidemic Outbreak', tier: 4, cost: 7600, description: 'Poison jumps infinitely between creeps, dealing 600 damage/s', statBoosts: { damage: 500, splashRadius: 40 } },
        { id: 'bs_1_5', name: 'Black Death Pandemic', tier: 5, cost: 22500, description: 'Vaporizes creep waves in seconds and dissolves boss HP bars', statBoosts: { damage: 1400, splashRadius: 60 } }
      ],
      [
        { id: 'bs_2_1', name: 'Plague Shade Rising', tier: 1, cost: 430, description: 'Defeated creeps rise as plague shades to block track', statBoosts: { attackSpeed: 0.25 } },
        { id: 'bs_2_2', name: 'Necrotic Horde', tier: 2, cost: 1080, description: 'Plague shades deal 60 damage and poison attackers', statBoosts: { damage: 80, attackSpeed: 0.3 } },
        { id: 'bs_2_3', name: 'Lich Abomination', tier: 3, cost: 2950, description: 'Summons a colossal undead horror on the path', statBoosts: { damage: 220 } },
        { id: 'bs_2_4', name: 'Army of the Blighted', tier: 4, cost: 7900, description: 'Active: Raises 20 undead plague soldiers instantly on track', statBoosts: { damage: 490 }, grantsAbility: { id: 'bs_army', name: 'Plague Army', description: 'Raises 20 undead soldiers', cooldown: 35, icon: '🧟' } },
        { id: 'bs_2_5', name: 'Lord of Pestilence', tier: 5, cost: 23500, description: 'Maintains an endless self-resurrecting legion of undead fiends', statBoosts: { damage: 1350, attackSpeed: 0.8 } }
      ],
      [
        { id: 'bs_3_1', name: 'Tomb Scent', tier: 1, cost: 360, description: 'Detects stealth creeps and +35 Range', statBoosts: { range: 35, camoDetection: true } },
        { id: 'bs_3_2', name: 'Ichor Transmutation', tier: 2, cost: 920, description: 'Killed creeps drop +35% bonus gold', statBoosts: { damage: 70, goldPerWave: 350 } },
        { id: 'bs_3_3', name: 'Soul Feast', tier: 3, cost: 2600, description: 'Heals active hero for 5% max HP for every 10 creeps defeated', statBoosts: { damage: 180 } },
        { id: 'bs_3_4', name: 'Withering Touch', tier: 4, cost: 7200, description: 'Bosses entering aura take 40% increased damage from all towers', statBoosts: { damage: 440, range: 30 } },
        { id: 'bs_3_5', name: 'Harvester of the Grave', tier: 5, cost: 21500, description: 'Generates 1,200 gold per wave and executes non-boss creeps below 25% HP', statBoosts: { damage: 1200, range: 60, goldPerWave: 1200 } }
      ]
    ]
  },

  // 17. Radiant Sanctuary (Tower Fusion 5: Sun Priestess + Paladin)
  radiant_sanctuary: {
    id: 'radiant_sanctuary',
    name: 'Radiant Sanctuary',
    title: 'Cathedral of the Holy Dawn',
    class: 'support',
    faction: 'solaris',
    race: 'human',
    rarity: 'mythic',
    baseCost: 1500,
    description: 'Erects an impenetrable holy dome blessed by the Sun Order. Continuously regenerates castle lives, purges debuffs, and disintegrates demonic units.',
    color: '#fbbf24',
    accentColor: '#d97706',
    icon: '🏛️',
    baseStats: {
      range: 170,
      damage: 135,
      attackSpeed: 1.3,
      pierce: 6,
      damageType: 'holy',
      splashRadius: 50,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'rs_1_1', name: 'Dawn Smite', tier: 1, cost: 460, description: '+45 Holy Damage and +20 Range', statBoosts: { damage: 45, range: 20 } },
        { id: 'rs_1_2', name: 'Solar Disintegration', tier: 2, cost: 1150, description: 'Demons and undead take 3x damage from solar beams', statBoosts: { damage: 95, splashRadius: 20 } },
        { id: 'rs_1_3', name: 'Pillar of the Archangel', tier: 3, cost: 3200, description: 'Beams pierce through all shields and ignore magic resist', statBoosts: { damage: 240, pierce: 4 } },
        { id: 'rs_1_4', name: 'Wrath of the Sun Goddess', tier: 4, cost: 8500, description: 'Channels columns of celestial fire burning all creeps for 1,400 damage', statBoosts: { damage: 580, splashRadius: 40 } },
        { id: 'rs_1_5', name: 'Solaris Apex Judgment', tier: 5, cost: 26000, description: 'Disintegrates entire demon waves instantly upon entering screen', statBoosts: { damage: 1600, splashRadius: 75 } }
      ],
      [
        { id: 'rs_2_1', name: 'Sanctified Ground', tier: 1, cost: 480, description: 'Allied towers in range gain +25% attack speed', statBoosts: { attackSpeed: 0.3 } },
        { id: 'rs_2_2', name: 'Divine Blessing', tier: 2, cost: 1200, description: 'Allied towers gain +30% damage and +25% range', statBoosts: { damage: 85, range: 25 } },
        { id: 'rs_2_3', name: 'Aegis of the Dawn', tier: 3, cost: 3400, description: 'Provides castle with a 20-life regenerating barrier', statBoosts: { damage: 220 } },
        { id: 'rs_2_4', name: 'Miraculous Intervention', tier: 4, cost: 8900, description: 'Active: Restores 25 castle lives and grants invulnerability for 6s', statBoosts: { damage: 520 }, grantsAbility: { id: 'rs_miracle', name: 'Divine Miracle', description: 'Restores 25 lives and shields castle', cooldown: 60, icon: '🌟' } },
        { id: 'rs_2_5', name: 'Kingdom of Eternal Light', tier: 5, cost: 27000, description: 'Castle cannot drop below 1 life; triples damage of all solaris towers', statBoosts: { damage: 1500, attackSpeed: 0.8 } }
      ],
      [
        { id: 'rs_3_1', name: 'Celestial Revelation', tier: 1, cost: 400, description: 'Allied towers gain permanent camo/stealth detection', statBoosts: { camoDetection: true, range: 30 } },
        { id: 'rs_3_2', name: 'Aura of Absolution', tier: 2, cost: 1050, description: 'Purges all enemy buffs, shields, and immunities within radius', statBoosts: { damage: 80 } },
        { id: 'rs_3_3', name: 'Holy Guardian Crusader', tier: 3, cost: 3000, description: 'Deploys 2 invincible paladin champions onto the path', statBoosts: { damage: 200 } },
        { id: 'rs_3_4', name: 'Exorcism Field', tier: 4, cost: 8200, description: 'Bosses within radius deal no damage and are slowed by 50%', statBoosts: { damage: 480, range: 40 } },
        { id: 'rs_3_5', name: 'Temple of the High Creator', tier: 5, cost: 25000, description: 'Purifies the entire battlefield; evil creatures melt upon spawning', statBoosts: { damage: 1400, range: 70 } }
      ]
    ]
  },

  // 18. Blood Altar (Legendary)
  blood_altar: {
    id: 'blood_altar',
    name: 'Blood Altar',
    title: 'Sanguine Sacrifice Monument',
    class: 'support',
    faction: 'void',
    race: 'demon',
    rarity: 'legendary',
    baseCost: 440,
    description: 'Channels dark vampiric blood pacts. Sacrifices minor gold to empower surrounding towers with massive attack speed and life drain.',
    color: '#991b1b',
    accentColor: '#7f1d1d',
    icon: '🩸',
    baseStats: {
      range: 130,
      damage: 42,
      attackSpeed: 1.2,
      pierce: 3,
      damageType: 'true',
      splashRadius: 30,
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'ba_1_1', name: 'Blood Tithe', tier: 1, cost: 150, description: '+12 Damage and +10% attack speed to adjacent towers', statBoosts: { damage: 12 } },
        { id: 'ba_1_2', name: 'Sanguine Surge', tier: 2, cost: 340, description: 'Adjacent towers gain +25% attack speed', statBoosts: { attackSpeed: 0.25, range: 15 } },
        { id: 'ba_1_3', name: 'Crimson Frenzy', tier: 3, cost: 850, description: 'Towers gain +40% attack speed when creeps are within range', statBoosts: { damage: 45, attackSpeed: 0.3 } },
        { id: 'ba_1_4', name: 'Vampiric Transfusion', tier: 4, cost: 2300, description: 'Restores Commander and Castle health on enemy takedowns', statBoosts: { damage: 110, splashRadius: 20 } },
        { id: 'ba_1_5', name: 'Blood God Crucible', tier: 5, cost: 7200, description: 'Surrounding towers gain +100% attack speed and 100% crit chance', statBoosts: { damage: 320, attackSpeed: 0.8 } }
      ],
      [
        { id: 'ba_2_1', name: 'Siphon Strike', tier: 1, cost: 160, description: 'Attacks heal active commander for 20 HP per hit', statBoosts: { damage: 14 } },
        { id: 'ba_2_2', name: 'Exsanguinate', tier: 2, cost: 360, description: 'Causes creeps to bleed for 40 damage per second', statBoosts: { damage: 30, pierce: 2 } },
        { id: 'ba_2_3', name: 'Blood Boil', tier: 3, cost: 900, description: 'Bleeding creeps detonate upon death dealing 200 damage', statBoosts: { damage: 65, splashRadius: 25 } },
        { id: 'ba_2_4', name: 'Heart Ripper', tier: 4, cost: 2450, description: 'Instantly executes any non-boss creep below 20% health', statBoosts: { damage: 140 } },
        { id: 'ba_2_5', name: 'Crimson Apocalypse', tier: 5, cost: 7600, description: 'Drains life from all enemies on map, dealing 2,000 True damage', statBoosts: { damage: 380, range: 40 } }
      ],
      [
        { id: 'ba_3_1', name: 'Bloodhound Scent', tier: 1, cost: 120, description: 'Reveals camo and invisible enemies within 160 range', statBoosts: { camoDetection: true, range: 30 } },
        { id: 'ba_3_2', name: 'Dark Pact', tier: 2, cost: 290, description: 'Generates +200 gold per wave at cost of 1 castle life', statBoosts: { goldPerWave: 200 } },
        { id: 'ba_3_3', name: 'Vampiric Aegis', tier: 3, cost: 780, description: 'Surrounds castle gate with blood barrier absorbing 10 leaks', statBoosts: { damage: 50 } },
        { id: 'ba_3_4', name: 'Blood Rite Summon', tier: 4, cost: 2100, description: 'Active: Summons 3 vampire knights holding the line', statBoosts: { damage: 120 }, grantsAbility: { id: 'ba_knights', name: 'Vampire Knights', description: 'Summons 3 vampire knights', cooldown: 30, icon: '🧛' } },
        { id: 'ba_3_5', name: 'Lord of the Sanguine Throne', tier: 5, cost: 6800, description: 'Boss units bleed for 3% max HP per second inside domain', statBoosts: { damage: 300, range: 50 } }
      ]
    ]
  },

  // 19. Celestial Prism (Legendary)
  celestial_prism: {
    id: 'celestial_prism',
    name: 'Celestial Prism',
    title: 'Starlight Focus Ray',
    class: 'ranged',
    faction: 'solaris',
    race: 'celestial',
    rarity: 'legendary',
    baseCost: 520,
    description: 'Focuses pure starlight into a continuous high-intensity laser beam that ramps up in damage the longer it burns a single target.',
    color: '#38bdf8',
    accentColor: '#0ea5e9',
    icon: '💎',
    baseStats: {
      range: 180,
      damage: 55,
      attackSpeed: 2.0,
      pierce: 1,
      damageType: 'holy',
      camoDetection: true,
      projectileSpeed: 1200
    },
    upgradePaths: [
      [
        { id: 'cp_1_1', name: 'Harmonic Crystal', tier: 1, cost: 180, description: '+18 Damage and +20 Range', statBoosts: { damage: 18, range: 20 } },
        { id: 'cp_1_2', name: 'Thermal Meltdown Beam', tier: 2, cost: 420, description: 'Beam melts 5 armor per second from focused target', statBoosts: { damage: 35 } },
        { id: 'cp_1_3', name: 'Ramping Ray', tier: 3, cost: 1100, description: 'Damage ramps up to 4x after locking on for 3 seconds', statBoosts: { damage: 85 } },
        { id: 'cp_1_4', name: 'Orbital Ion Cannon', tier: 4, cost: 3200, description: 'Calls orbital laser from zenith dealing 450 damage/s', statBoosts: { damage: 220, range: 40 } },
        { id: 'cp_1_5', name: 'Genesis Starlight Laser', tier: 5, cost: 9600, description: 'Melts boss units with 2,500 True damage per second', statBoosts: { damage: 680, attackSpeed: 1.0 } }
      ],
      [
        { id: 'cp_2_1', name: 'Prism Splitter', tier: 1, cost: 200, description: 'Splits laser into 2 simultaneous beams', statBoosts: { pierce: 1, damage: 15 } },
        { id: 'cp_2_2', name: 'Tri-Focal Array', tier: 2, cost: 460, description: 'Fires 3 simultaneous starlight beams', statBoosts: { pierce: 2, damage: 30 } },
        { id: 'cp_2_3', name: 'Hexagonal Prism Core', tier: 3, cost: 1200, description: 'Fires 6 lasers locking onto multiple enemies', statBoosts: { pierce: 5, damage: 70 } },
        { id: 'cp_2_4', name: 'Starlight Cascade', tier: 4, cost: 3400, description: 'Lasers refract from primary target into 4 sub-targets', statBoosts: { damage: 180, attackSpeed: 0.5 } },
        { id: 'cp_2_5', name: 'Omni-Directional Starburst', tier: 5, cost: 9800, description: 'Fires 16 continuous starlight lasers in all directions', statBoosts: { damage: 540, attackSpeed: 1.2 } }
      ],
      [
        { id: 'cp_3_1', name: 'Stellar Observatory', tier: 1, cost: 160, description: '+50 Range and permanent camo detection', statBoosts: { range: 50, camoDetection: true } },
        { id: 'cp_3_2', name: 'Blinding Luminescence', tier: 2, cost: 380, description: 'Hit enemies are blinded, slowing their movement by 40%', statBoosts: { damage: 25 } },
        { id: 'cp_3_3', name: 'Beacon of Guidance', tier: 3, cost: 1000, description: 'Allied ranged towers gain +30% range and +20% accuracy', statBoosts: { damage: 60, range: 30 } },
        { id: 'cp_3_4', name: 'Supernova Beacon', tier: 4, cost: 3000, description: 'Active: Emits a blinding flash that stuns all creeps on map for 4s', statBoosts: { damage: 160 }, grantsAbility: { id: 'cp_flash', name: 'Supernova Flash', description: 'Stuns all creeps on map for 4s', cooldown: 35, icon: '🌟' } },
        { id: 'cp_3_5', name: 'Avatar of the North Star', tier: 5, cost: 9200, description: 'Infinite range; strikes anywhere on map with laser accuracy', statBoosts: { damage: 580, range: 500 } }
      ]
    ]
  },

  // 20. Runic Forge (Specialized)
  runic_forge: {
    id: 'runic_forge',
    name: 'Runic Forge',
    title: 'Anvil of the Mountain Kings',
    class: 'support',
    faction: 'ironclad',
    race: 'dwarf',
    rarity: 'rare',
    baseCost: 330,
    description: 'Forges runic blades, armors, and explosive siege spears. Enhances nearby physical towers and hurls enchanted spears along the track.',
    color: '#f59e0b',
    accentColor: '#b45309',
    icon: '⚒️',
    baseStats: {
      range: 130,
      damage: 28,
      attackSpeed: 1.1,
      pierce: 3,
      damageType: 'physical',
      camoDetection: true
    },
    upgradePaths: [
      [
        { id: 'rf_1_1', name: 'Tempered Steel Tips', tier: 1, cost: 110, description: '+8 Damage to spear attacks', statBoosts: { damage: 8 } },
        { id: 'rf_1_2', name: 'Runic Engraving', tier: 2, cost: 250, description: 'Spears pierce 3 additional creeps and shred armor', statBoosts: { damage: 16, pierce: 3 } },
        { id: 'rf_1_3', name: 'Explosive Harpoon', tier: 3, cost: 650, description: 'Spears detonate on impact dealing 80 AoE damage', statBoosts: { damage: 40, splashRadius: 25 } },
        { id: 'rf_1_4', name: 'Siege Ballista Spear', tier: 4, cost: 1750, description: 'Hurls massive steel harpoons pinning creeps to the ground', statBoosts: { damage: 110, knockbackPower: 30 } },
        { id: 'rf_1_5', name: 'God-Forged Lance of Titans', tier: 5, cost: 5600, description: 'Lances pierce through 20 creeps dealing 380 True damage', statBoosts: { damage: 320, pierce: 20 } }
      ],
      [
        { id: 'rf_2_1', name: 'Whetstone Station', tier: 1, cost: 120, description: 'Adjacent towers gain +15% damage', statBoosts: { range: 15 } },
        { id: 'rf_2_2', name: 'Armor Tempering', tier: 2, cost: 270, description: 'Adjacent Barracks soldiers gain +4 Armor and +30% HP', statBoosts: { range: 20, damage: 12 } },
        { id: 'rf_2_3', name: 'Runecrafted Blades', tier: 3, cost: 700, description: 'Adjacent physical towers gain +25% attack speed and +2 Pierce', statBoosts: { attackSpeed: 0.25 } },
        { id: 'rf_2_4', name: 'Overcharge Anvil', tier: 4, cost: 1850, description: 'Active: Overdrives nearby towers with +50% attack speed for 10s', statBoosts: { damage: 45 }, grantsAbility: { id: 'rf_overdrive', name: 'Overdrive Anvil', description: '+50% attack speed to nearby towers', cooldown: 30, icon: '🔥' } },
        { id: 'rf_2_5', name: 'Forge of the High King', tier: 5, cost: 5900, description: 'Doubles the damage of all physical and siege towers within range', statBoosts: { damage: 160, attackSpeed: 0.6 } }
      ],
      [
        { id: 'rf_3_1', name: 'Scrap Scavenger', tier: 1, cost: 90, description: 'Collects scrap yielding +80 gold per wave', statBoosts: { goldPerWave: 80 } },
        { id: 'rf_3_2', name: 'Barricade Construction', tier: 2, cost: 230, description: 'Places wooden barricades on track slowing creeps by 30%', statBoosts: { range: 25 } },
        { id: 'rf_3_3', name: 'Steel Caltrops', tier: 3, cost: 600, description: 'Spikes on track deal 40 damage and inflict bleed to passing creeps', statBoosts: { damage: 30 } },
        { id: 'rf_3_4', name: 'Spike Trap Matrix', tier: 4, cost: 1600, description: 'Covers entire lane in runic spikes shredding incoming waves', statBoosts: { damage: 85, splashRadius: 35 } },
        { id: 'rf_3_5', name: 'Automated War Foundry', tier: 5, cost: 5300, description: 'Continuously crafts mobile siege automatons that fight along path', statBoosts: { damage: 210, goldPerWave: 600 } }
      ]
    ]
  }
};
