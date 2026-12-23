/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * Deployable Heroes — 20 New Heroes, Deployment Systems & Level 100 Cap
 */

import { HeroDefinition, HeroSynergyPair, HeroEquipmentSlotV7 } from '../types/game';

export const EXPANSION7_HEROES_DATA: Record<string, HeroDefinition> = {
  arvandor: {
    id: 'arvandor',
    name: 'Arvandor',
    title: 'Dragon Knight',
    faction: 'ignis',
    race: 'dragonborn',
    rarity: 'legendary',
    icon: '🐉',
    color: '#dc2626',
    moveSpeed: 165,
    maxHp: 3800,
    baseStats: {
      range: 140,
      damage: 180,
      attackSpeed: 1.1,
      pierce: 5,
      damageType: 'fire'
    },
    basicAttack: { id: 'arv_atk', name: 'Wyrm Cleave', description: 'Sweeps greatsword in flame arc hitting all adjacent creeps.', cooldown: 0.9, icon: '⚔️' },
    passiveAbility: { id: 'arv_pas', name: 'Dragonscale Armor', description: 'Reduces incoming creep projectile damage by 30% and reflects fire.', cooldown: 0, icon: '🛡️' },
    signatureAbility: { id: 'arv_sig', name: 'Draconic Leap', description: 'Leaps into the thickest enemy group, stunning targets for 2s.', cooldown: 14, duration: 2, icon: '💥' },
    thirdAbility: { id: 'arv_3rd', name: 'Flame Roar', description: 'Empowers nearby towers with +25% fire damage for 6s.', cooldown: 20, duration: 6, icon: '🔥' },
    ultimateAbility: { id: 'arv_ult', name: 'Wrath of Bahamut', description: 'Channels ancient wyrm spirit, raining massive meteors along lane.', cooldown: 45, duration: 8, icon: '☄️' },
    auraDescription: 'Allied fire and dragon towers gain +15% critical hit chance.',
    description: 'Noble frontline commander bonded with the royal dragons of the high peaks.',
    synergyTag: 'dragon_bond',
    synergyDescription: 'Dragon Knight + Dragon Oracle: +20% boss damage and dragon attack speed.',
    synergyBoostPercent: 20
  },

  ascendant_sylvara: {
    id: 'ascendant_sylvara',
    name: 'Sylvara',
    title: 'Nature Warden',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'epic',
    icon: '🍃',
    color: '#16a34a',
    moveSpeed: 155,
    maxHp: 2900,
    baseStats: {
      range: 220,
      damage: 130,
      attackSpeed: 1.25,
      pierce: 3,
      damageType: 'nature'
    },
    basicAttack: { id: 'syl_atk', name: 'Bramble Shot', description: 'Shoots living vine darts that slow creeps.', cooldown: 0.8, icon: '🏹' },
    passiveAbility: { id: 'syl_pas', name: 'Forest Blessing', description: 'Periodically heals bastion lives and nearby summon HP.', cooldown: 12, icon: '🌱' },
    signatureAbility: { id: 'syl_sig', name: 'Entangling Briars', description: 'Pins an entire cluster of creeps in thorny vines for 3.5s.', cooldown: 16, duration: 3.5, icon: '🌿' },
    thirdAbility: { id: 'syl_3rd', name: 'Grove Empowerment', description: 'Increases attack range of all nature towers in radius by +40px.', cooldown: 22, duration: 8, icon: '🌳' },
    ultimateAbility: { id: 'syl_ult', name: 'Awakening of Gaea', description: 'Awakens root guardians across the track, blocking creep passage.', cooldown: 50, duration: 10, icon: '✨' },
    auraDescription: 'Nature towers in radius gain +20% attack speed and +10% pierce.',
    description: 'Keeper of the sacred virgin forests who commands the flora with gentle mastery.',
    synergyTag: 'primal_nature',
    synergyDescription: 'Nature Warden + Spirit Caller: +25% summon health and healing potency.',
    synergyBoostPercent: 25
  },

  kaelith: {
    id: 'kaelith',
    name: 'Kaelith',
    title: 'Storm Mage',
    faction: 'stormforged',
    race: 'human',
    rarity: 'legendary',
    icon: '⚡',
    color: '#0284c7',
    moveSpeed: 145,
    maxHp: 2600,
    baseStats: {
      range: 240,
      damage: 160,
      attackSpeed: 1.3,
      pierce: 4,
      damageType: 'lightning'
    },
    basicAttack: { id: 'kae_atk', name: 'Arcing Jolt', description: 'Fires high-voltage lightning bolts chaining to 3 targets.', cooldown: 0.75, icon: '⚡' },
    passiveAbility: { id: 'kae_pas', name: 'Static Charge', description: 'Every 5th spell cast unleashes an automated overload burst.', cooldown: 0, icon: '🔋' },
    signatureAbility: { id: 'kae_sig', name: 'Ball Lightning', description: 'Hurls a slow-moving electric orb that zaps passing creeps continuously.', cooldown: 15, duration: 5, icon: '🔮' },
    thirdAbility: { id: 'kae_3rd', name: 'Thunder Shield', description: 'Envelops allied bastions in static barriers that shock attacking units.', cooldown: 24, duration: 7, icon: '🛡️' },
    ultimateAbility: { id: 'kae_ult', name: 'Cataclysmic Tempest', description: 'Summons a raging hurricane striking the entire battlefield with lightning.', cooldown: 55, duration: 6, icon: '🌩️' },
    auraDescription: 'Storm towers in aura gain +25% chain range and +15% damage.',
    description: 'Master of lightning arts who calls thunder from cloudless skies.',
    synergyTag: 'tempest_union',
    synergyDescription: 'Storm Mage + Sky Dancer: +30% attack speed and additional chain jumps.',
    synergyBoostPercent: 30
  },

  thalindra: {
    id: 'thalindra',
    name: 'Thalindra',
    title: 'Ocean Priestess',
    faction: 'tideborne',
    race: 'merfolk',
    rarity: 'epic',
    icon: '🌊',
    color: '#06b6d4',
    moveSpeed: 150,
    maxHp: 2800,
    baseStats: {
      range: 230,
      damage: 120,
      attackSpeed: 1.2,
      pierce: 4,
      damageType: 'water'
    },
    basicAttack: { id: 'tha_atk', name: 'Tidal Wavelet', description: 'Splashes water surges that push creeps backwards slightly.', cooldown: 0.85, icon: '💧' },
    passiveAbility: { id: 'tha_pas', name: 'Cleansing Mist', description: 'Purifies negative environmental hazards and boosts ally regeneration.', cooldown: 0, icon: '🌫️' },
    signatureAbility: { id: 'tha_sig', name: 'Whirlpool Vortex', description: 'Creates a deep maelstrom dragging creeps toward center.', cooldown: 18, duration: 4, icon: '🌀' },
    thirdAbility: { id: 'tha_3rd', name: 'Aegis of the Depths', description: 'Grants damage immunity to the nearest 2 towers for 4 seconds.', cooldown: 25, duration: 4, icon: '🫧' },
    ultimateAbility: { id: 'tha_ult', name: 'Tidal Sovereign Surge', description: 'Washes entire track corridor with a colossal tidal wave.', cooldown: 48, duration: 5, icon: '🌊' },
    auraDescription: 'Allied towers gain +20% splash radius on water-affected enemies.',
    description: 'High priestess of the sunken coral temples wielding the primordial seas.',
    synergyTag: 'ocean_mastery',
    synergyDescription: 'Ocean Priestess + Mountain Guardian: +35% crowd control duration.',
    synergyBoostPercent: 35
  },

  ascendant_veyron: {
    id: 'ascendant_veyron',
    name: 'Veyron',
    title: 'Void Hunter',
    faction: 'void',
    race: 'shadow',
    rarity: 'legendary',
    icon: '🏹',
    color: '#8b5cf6',
    moveSpeed: 175,
    maxHp: 3100,
    baseStats: {
      range: 280,
      damage: 230,
      attackSpeed: 0.95,
      pierce: 2,
      damageType: 'chaos'
    },
    basicAttack: { id: 'vey_atk', name: 'Null Arrow', description: 'Fires armor-piercing void bolts that ignore 50% defense.', cooldown: 1.05, icon: '🎯' },
    passiveAbility: { id: 'vey_pas', name: 'Predator Instinct', description: 'Prioritizes and inflicts +40% bonus damage on Elite and Boss targets.', cooldown: 0, icon: '👁️' },
    signatureAbility: { id: 'vey_sig', name: 'Shadow Trap', description: 'Places a void trap that roots and shreds armor of the first unit.', cooldown: 12, duration: 3, icon: '🕸️' },
    thirdAbility: { id: 'vey_3rd', name: 'Nether Stride', description: 'Instantly teleports to chosen position and enters stealth.', cooldown: 18, duration: 4, icon: '💨' },
    ultimateAbility: { id: 'vey_ult', name: 'Singularity Execution', description: 'Calls down a focused beam of void anti-matter dealing immense true damage.', cooldown: 42, duration: 3, icon: '🌌' },
    auraDescription: 'Allied single-target towers gain +15% armor penetration.',
    description: 'Relentless assassin hunting aberrant abominations in the cosmic shadows.',
    synergyTag: 'void_assassins',
    synergyDescription: 'Void Hunter + Shadow Assassin: +30% critical strike damage.',
    synergyBoostPercent: 30
  },

  seraphine_archer: {
    id: 'seraphine_archer',
    name: 'Seraphine the Dawn',
    title: 'Celestial Archer',
    faction: 'solaris',
    race: 'celestial',
    rarity: 'mythic',
    icon: '✨',
    color: '#facc15',
    moveSpeed: 160,
    maxHp: 3300,
    baseStats: {
      range: 300,
      damage: 250,
      attackSpeed: 1.1,
      pierce: 6,
      damageType: 'holy'
    },
    basicAttack: { id: 'ser_atk', name: 'Sunlight Volley', description: 'Rains golden starlight arrows in swift succession.', cooldown: 0.9, icon: '🏹' },
    passiveAbility: { id: 'ser_pas', name: 'Solar Zenith', description: 'Attacks ignite enemies, causing holy fire damage over time.', cooldown: 0, icon: '☀️' },
    signatureAbility: { id: 'ser_sig', name: 'Radiant Piercer', description: 'Launches a colossal solar lance piercing through all creeps in lane.', cooldown: 15, duration: 2, icon: '🔱' },
    thirdAbility: { id: 'ser_3rd', name: 'Aegis of Dawn', description: 'Creates a halo of safety, granting +25% attack speed to nearby archers.', cooldown: 20, duration: 8, icon: '🌟' },
    ultimateAbility: { id: 'ser_ult', name: 'Supernova Barrage', description: 'Unleashes 50 homing celestial stars striking every enemy on screen.', cooldown: 50, duration: 5, icon: '🌠' },
    auraDescription: 'Celestial and archer towers gain +20% range and true holy damage.',
    description: 'Archangel marksman descending from the high heavens to purge the realm of evil.',
    synergyTag: 'celestial_grace',
    synergyDescription: 'Celestial Archer + Sun Paladin: +15% damage reduction to bastion and heroes.',
    synergyBoostPercent: 15
  },

  durnak: {
    id: 'durnak',
    name: 'Durnak',
    title: 'Iron Commander',
    faction: 'ironclad',
    race: 'dwarf',
    rarity: 'epic',
    icon: '🛡️',
    color: '#64748b',
    moveSpeed: 135,
    maxHp: 4200,
    baseStats: {
      range: 130,
      damage: 170,
      attackSpeed: 0.85,
      pierce: 4,
      damageType: 'physical'
    },
    basicAttack: { id: 'dur_atk', name: 'Steam Hammer', description: 'Crushes creeping units with explosive pneumatic force.', cooldown: 1.1, icon: '🔨' },
    passiveAbility: { id: 'dur_pas', name: 'Fortified Bulwark', description: 'Reduces all physical damage taken by 40%.', cooldown: 0, icon: '🏰' },
    signatureAbility: { id: 'dur_sig', name: 'Commanding Warhorn', description: 'Boosts attack speed of all mechanical and artillery towers by +35%.', cooldown: 22, duration: 8, icon: '📯' },
    thirdAbility: { id: 'dur_3rd', name: 'Barricade Drop', description: 'Deploys an armored iron barricade physically obstructing the track.', cooldown: 28, duration: 12, icon: '🧱' },
    ultimateAbility: { id: 'dur_ult', name: 'Ironclad Dreadnought', description: 'Summons a rolling steam tank that pulverizes all creeps in its path.', cooldown: 60, duration: 10, icon: '🚜' },
    auraDescription: 'Mechanical towers gain +20% splash radius and +25% armor.',
    description: 'Grizzled dwarven general commanding heavy iron and siege artillery with absolute grit.',
    synergyTag: 'iron_synergy',
    synergyDescription: 'Iron Commander + Rune Engineer: +40% tower shield and armor resilience.',
    synergyBoostPercent: 40
  },

  myrialis: {
    id: 'myrialis',
    name: 'Myrialis',
    title: 'Dreamweaver',
    faction: 'arcane',
    race: 'elf',
    rarity: 'legendary',
    icon: '🌙',
    color: '#c084fc',
    moveSpeed: 155,
    maxHp: 2700,
    baseStats: {
      range: 240,
      damage: 140,
      attackSpeed: 1.2,
      pierce: 3,
      damageType: 'arcane'
    },
    basicAttack: { id: 'myr_atk', name: 'Dream Darts', description: 'Fires phasing dream energy putting non-boss creeps to sleep.', cooldown: 0.85, icon: '💤' },
    passiveAbility: { id: 'myr_pas', name: 'Lucid Slumber', description: 'Sleeping creeps take +50% bonus damage upon waking.', cooldown: 0, icon: '🌌' },
    signatureAbility: { id: 'myr_sig', name: 'Mass Somnium', description: 'Puts all creeps in 200px radius into a deep sleep for 4 seconds.', cooldown: 20, duration: 4, icon: '✨' },
    thirdAbility: { id: 'myr_3rd', name: 'Mirage Clones', description: 'Projects illusionary decoys that distract and divert creep movement.', cooldown: 25, duration: 7, icon: '👥' },
    ultimateAbility: { id: 'myr_ult', name: 'Realm of Nightmares', description: 'Transforms battlefield into a dreamscape, confusing creeps into attacking each other.', cooldown: 55, duration: 6, icon: '🔮' },
    auraDescription: 'Allied crowd control effects last +30% longer across the battlefield.',
    description: 'Weaver of astral dreams who bends consciousness into defensive illusions.',
    synergyTag: 'astral_dream',
    synergyDescription: 'Dreamweaver + Arcane Scholar: +35% spell power and cooldown speed.',
    synergyBoostPercent: 35
  },

  azrath: {
    id: 'azrath',
    name: 'Azrath',
    title: 'Ancient Warlock',
    faction: 'infernal',
    race: 'demon',
    rarity: 'legendary',
    icon: '💀',
    color: '#b91c1c',
    moveSpeed: 140,
    maxHp: 3400,
    baseStats: {
      range: 210,
      damage: 210,
      attackSpeed: 0.9,
      pierce: 4,
      damageType: 'fire'
    },
    basicAttack: { id: 'azr_atk', name: 'Shadowflame Orb', description: 'Hurls dark fire that combusts targets.', cooldown: 1.1, icon: '🔥' },
    passiveAbility: { id: 'azr_pas', name: 'Soul Feast', description: 'Heals 5% max HP and gains permanent power whenever a boss/elite dies.', cooldown: 0, icon: '🩸' },
    signatureAbility: { id: 'azr_sig', name: 'Summon Hellhounds', description: 'Summons 3 ravenous demonic beasts to tear through the creep line.', cooldown: 18, duration: 10, icon: '🐺' },
    thirdAbility: { id: 'azr_3rd', name: 'Blood Hex', description: 'Curses an area, amplifying all incoming damage by 40% for 6s.', cooldown: 24, duration: 6, icon: '⛧' },
    ultimateAbility: { id: 'azr_ult', name: 'Abyssal Lord Summon', description: 'Summons a colossal infernal pit fiend that crushes the track.', cooldown: 65, duration: 12, icon: '👹' },
    auraDescription: 'Summoned allied units gain +35% attack damage and +25% movement speed.',
    description: 'Ancient occult warlock commanding legions from the Nether plane.',
    synergyTag: 'occult_summon',
    synergyDescription: 'Ancient Warlock + Spirit Caller: +30% summon duration and double spawn count.',
    synergyBoostPercent: 30
  },

  elarion: {
    id: 'elarion',
    name: 'Elarion',
    title: 'Sun Paladin',
    faction: 'solaris',
    race: 'human',
    rarity: 'legendary',
    icon: '☀️',
    color: '#f59e0b',
    moveSpeed: 150,
    maxHp: 4100,
    baseStats: {
      range: 150,
      damage: 195,
      attackSpeed: 1.0,
      pierce: 3,
      damageType: 'holy'
    },
    basicAttack: { id: 'ela_atk', name: 'Solar Smite', description: 'Strikes with blessed sunblade dealing heavy holy burst.', cooldown: 1.0, icon: '⚔️' },
    passiveAbility: { id: 'ela_pas', name: 'Aura of Devotion', description: 'Nearby allied heroes and towers gain +20% defense and health regeneration.', cooldown: 0, icon: '🛡️' },
    signatureAbility: { id: 'ela_sig', name: 'Bastion of Light', description: 'Places a holy dome shielding all units inside from damage for 5s.', cooldown: 24, duration: 5, icon: '🏛️' },
    thirdAbility: { id: 'ela_3rd', name: 'Judgement Strike', description: 'Calls down radiant beam that executes creeps under 15% HP.', cooldown: 18, duration: 1, icon: '⚡' },
    ultimateAbility: { id: 'ela_ult', name: 'Avatar of the Golden Sun', description: 'Becomes an indestructible titan of pure sunlight, radiating damage to all enemies.', cooldown: 55, duration: 8, icon: '🌟' },
    auraDescription: 'Allied paladin and holy bastions deal +25% bonus holy damage.',
    description: 'Devout knight of the golden order whose shield never yields against darkness.',
    synergyTag: 'celestial_guard',
    synergyDescription: 'Sun Paladin + Star Guardian: +20% bastion life shield and damage reflection.',
    synergyBoostPercent: 20
  },

  nyxara_assassin: {
    id: 'nyxara_assassin',
    name: 'Nyxara the Shadow',
    title: 'Shadow Assassin',
    faction: 'umbra',
    race: 'shadow',
    rarity: 'legendary',
    icon: '🗡️',
    color: '#4c1d95',
    moveSpeed: 185,
    maxHp: 3000,
    baseStats: {
      range: 140,
      damage: 260,
      attackSpeed: 1.5,
      pierce: 1,
      damageType: 'chaos'
    },
    basicAttack: { id: 'nyx_atk', name: 'Venom Daggers', description: 'Twin blades applying stacking true-damage poison.', cooldown: 0.65, icon: '🗡️' },
    passiveAbility: { id: 'nyx_pas', name: 'Backstab Mastery', description: 'Inflicts 250% critical damage when striking creeps from behind or side.', cooldown: 0, icon: '🩸' },
    signatureAbility: { id: 'nyx_sig', name: 'Shadow Step', description: 'Teleports behind the strongest enemy creep and deals 800 true damage.', cooldown: 10, duration: 1, icon: '👣' },
    thirdAbility: { id: 'nyx_3rd', name: 'Smoke Cloak', description: 'Blinds all creeps in smoke zone and boosts own critical chance to 100%.', cooldown: 20, duration: 5, icon: '💨' },
    ultimateAbility: { id: 'nyx_ult', name: 'Dance of Thousand Blades', description: 'Dashes between 15 enemies in a fraction of a second, slaying all wounded foes.', cooldown: 45, duration: 3, icon: '⚔️' },
    auraDescription: 'Assassins and single-target towers gain +20% critical hit chance.',
    description: 'Deadliest stalker of the shadow guild whose daggers find every armor gap.',
    synergyTag: 'shadow_blade',
    synergyDescription: 'Shadow Assassin + Void Hunter: +30% critical multiplier and instant bleed.',
    synergyBoostPercent: 30
  },

  bront: {
    id: 'bront',
    name: 'Bront',
    title: 'Mountain Guardian',
    faction: 'ironclad',
    race: 'golem',
    rarity: 'epic',
    icon: '🗿',
    color: '#78716c',
    moveSpeed: 125,
    maxHp: 4800,
    baseStats: {
      range: 120,
      damage: 190,
      attackSpeed: 0.75,
      pierce: 6,
      damageType: 'physical'
    },
    basicAttack: { id: 'bro_atk', name: 'Granite Fist', description: 'Smashes ground creating mini-earthquakes that stagger creeps.', cooldown: 1.25, icon: '👊' },
    passiveAbility: { id: 'bro_pas', name: 'Stone Skin', description: 'Immune to all poison, bleed, and armor-shred effects.', cooldown: 0, icon: '🪨' },
    signatureAbility: { id: 'bro_sig', name: 'Avalanche Slam', description: 'Slams two granite boulders together, stunning all creeps in 150px for 3s.', cooldown: 18, duration: 3, icon: '💥' },
    thirdAbility: { id: 'bro_3rd', name: 'Mountain Fortress', description: 'Roots himself to the track, completely blocking all ground movement for 6s.', cooldown: 26, duration: 6, icon: '⛰️' },
    ultimateAbility: { id: 'bro_ult', name: 'Earth-Shaker Cataclysm', description: 'Tears open a massive chasm swallowing small creeps and pinning bosses.', cooldown: 55, duration: 8, icon: '🌋' },
    auraDescription: 'Allied barricades and frontline heroes gain +30% maximum HP.',
    description: 'Living mountain monolith awakened to preserve the bedrock of Eternia.',
    synergyTag: 'stone_guard',
    synergyDescription: 'Mountain Guardian + Iron Commander: +40% frontline durability.',
    synergyBoostPercent: 40
  },

  isolde: {
    id: 'isolde',
    name: 'Isolde',
    title: 'Frost Witch',
    faction: 'frostfall',
    race: 'human',
    rarity: 'epic',
    icon: '❄️',
    color: '#38bdf8',
    moveSpeed: 145,
    maxHp: 2750,
    baseStats: {
      range: 230,
      damage: 135,
      attackSpeed: 1.2,
      pierce: 4,
      damageType: 'ice'
    },
    basicAttack: { id: 'iso_atk', name: 'Glacial Spike', description: 'Shoots razor icicles that chill enemy movement speed.', cooldown: 0.85, icon: '🧊' },
    passiveAbility: { id: 'iso_pas', name: 'Deep Freeze', description: 'Frozen creeps take +35% bonus shatter damage from all sources.', cooldown: 0, icon: '🥶' },
    signatureAbility: { id: 'iso_sig', name: 'Ring of Frost', description: 'Erupts a circle of absolute-zero ice freezing all creeps in 140px for 3s.', cooldown: 16, duration: 3, icon: '❄️' },
    thirdAbility: { id: 'iso_3rd', name: 'Cryo Barrier', description: 'Envelops allied bastions in protective ice armor that freezes attackers.', cooldown: 22, duration: 6, icon: '🛡️' },
    ultimateAbility: { id: 'iso_ult', name: 'Permafrost Blizzard', description: 'Summons a raging blizzard covering the entire screen, slowing by 80% and freezing.', cooldown: 50, duration: 7, icon: '🌨️' },
    auraDescription: 'Frost towers gain +25% freeze duration and +15% splash radius.',
    description: 'Sorceress of the northern peaks who froze her own heart to master the glacial arts.',
    synergyTag: 'frost_coven',
    synergyDescription: 'Frost Witch + Ocean Priestess: +35% slow potency and permanent chill.',
    synergyBoostPercent: 35
  },

  zephyra: {
    id: 'zephyra',
    name: 'Zephyra',
    title: 'Sky Dancer',
    faction: 'skyreach',
    race: 'human',
    rarity: 'epic',
    icon: '🌪️',
    color: '#38bdf8',
    moveSpeed: 190,
    maxHp: 2900,
    baseStats: {
      range: 250,
      damage: 145,
      attackSpeed: 1.45,
      pierce: 2,
      damageType: 'lightning'
    },
    basicAttack: { id: 'zep_atk', name: 'Windblade Chakrams', description: 'Hurls spinning aerodynamic chakrams that boomerang back.', cooldown: 0.7, icon: '🥏' },
    passiveAbility: { id: 'zep_pas', name: 'Tailwind Agility', description: 'Gains +25% attack speed and moves at blistering pace across the map.', cooldown: 0, icon: '💨' },
    signatureAbility: { id: 'zep_sig', name: 'Cyclone Vortex', description: 'Summons miniature twisters lifting non-boss creeps into the air for 3s.', cooldown: 15, duration: 3, icon: '🌪️' },
    thirdAbility: { id: 'zep_3rd', name: 'Gale Rush', description: 'Dashes forward, blowing creeping lines backward by 120px.', cooldown: 18, duration: 1, icon: '🌬️' },
    ultimateAbility: { id: 'zep_ult', name: 'Tornado Cataclysm', description: 'Unleashes an enormous twister sweeping through the entire lane corridor.', cooldown: 48, duration: 8, icon: '🌪️' },
    auraDescription: 'Allied mobile units and projectiles gain +25% velocity.',
    description: 'Graceful acrobat riding high celestial thermals with unmatched elegance.',
    synergyTag: 'tempest_union',
    synergyDescription: 'Sky Dancer + Storm Mage: +30% attack speed and additional chain jumps.',
    synergyBoostPercent: 30
  },

  orik: {
    id: 'orik',
    name: 'Orik',
    title: 'Rune Engineer',
    faction: 'machina',
    race: 'dwarf',
    rarity: 'epic',
    icon: '⚙️',
    color: '#d97706',
    moveSpeed: 140,
    maxHp: 3200,
    baseStats: {
      range: 200,
      damage: 150,
      attackSpeed: 1.1,
      pierce: 3,
      damageType: 'physical'
    },
    basicAttack: { id: 'ori_atk', name: 'Wrench Throw', description: 'Flings precision heavy wrenches that disarm armored creeps.', cooldown: 0.9, icon: '🔧' },
    passiveAbility: { id: 'ori_pas', name: 'Master Overclocker', description: 'Adjacent towers gain +20% firing speed and +15% range.', cooldown: 0, icon: '⚙️' },
    signatureAbility: { id: 'ori_sig', name: 'Deploy Turret', description: 'Deploys an autonomous high-cadence mini-turret on any tile for 15s.', cooldown: 20, duration: 15, icon: '🤖' },
    thirdAbility: { id: 'ori_3rd', name: 'Runic Overdrive', description: 'Instantly resets the attack cooldown of all nearby towers and grants 100% crit.', cooldown: 25, duration: 4, icon: '🔋' },
    ultimateAbility: { id: 'ori_ult', name: 'Autonomous Factory', description: 'Constructs a field forge deploying rolling bomb-drones every 2 seconds.', cooldown: 55, duration: 14, icon: '🏭' },
    auraDescription: 'Tower construction and upgrade costs are discounted by 10%.',
    description: 'Genius inventor blending ancient dwarven rune magic with clockwork machinery.',
    synergyTag: 'iron_synergy',
    synergyDescription: 'Rune Engineer + Iron Commander: +40% tower shield and armor resilience.',
    synergyBoostPercent: 40
  },

  vaelith: {
    id: 'vaelith',
    name: 'Vaelith',
    title: 'Dragon Oracle',
    faction: 'ignis',
    race: 'dragonborn',
    rarity: 'legendary',
    icon: '🔮',
    color: '#ef4444',
    moveSpeed: 150,
    maxHp: 3100,
    baseStats: {
      range: 250,
      damage: 175,
      attackSpeed: 1.15,
      pierce: 4,
      damageType: 'fire'
    },
    basicAttack: { id: 'vae_atk', name: 'Wyrmfire Orb', description: 'Launches draconic flame orbs that explode in miniature fire clouds.', cooldown: 0.9, icon: '🔥' },
    passiveAbility: { id: 'vae_pas', name: 'Dragon Sight', description: 'Reveals the health vulnerabilities of all Boss and Elite enemies (+25% team damage).', cooldown: 0, icon: '👁️' },
    signatureAbility: { id: 'vae_sig', name: 'Dragon Blessing', description: 'Infuses all allied heroes with draconic strength, boosting damage by 35% for 8s.', cooldown: 20, duration: 8, icon: '🐉' },
    thirdAbility: { id: 'vae_3rd', name: 'Molten Geyser', description: 'Causes lava to erupt from the ground, melting creep armor.', cooldown: 16, duration: 5, icon: '🌋' },
    ultimateAbility: { id: 'vae_ult', name: 'Call of the First Wyrm', description: 'Summons the ghost of the First Dragon to incinerate the boss and wave.', cooldown: 52, duration: 6, icon: '☄️' },
    auraDescription: 'Dragon towers deal +30% damage to boss enemies.',
    description: 'High seer who speaks with the ancient dragon gods of the eternal summit.',
    synergyTag: 'dragon_bond',
    synergyDescription: 'Dragon Oracle + Dragon Knight: +20% boss damage and dragon attack speed.',
    synergyBoostPercent: 20
  },

  ceryn: {
    id: 'ceryn',
    name: 'Ceryn',
    title: 'Spirit Caller',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'epic',
    icon: '🦊',
    color: '#10b981',
    moveSpeed: 160,
    maxHp: 2850,
    baseStats: {
      range: 220,
      damage: 140,
      attackSpeed: 1.25,
      pierce: 3,
      damageType: 'nature'
    },
    basicAttack: { id: 'cer_atk', name: 'Spirit Arrow', description: 'Shoots arrows of spiritual essence that bypass shields.', cooldown: 0.8, icon: '🏹' },
    passiveAbility: { id: 'cer_pas', name: 'Wild Kinship', description: 'Summoned creatures gain +25% HP and life-steal.', cooldown: 0, icon: '🐺' },
    signatureAbility: { id: 'cer_sig', name: 'Summon Spirit Wolf', description: 'Calls a pack of 2 spectral wolves to intercept and bite passing creeps.', cooldown: 16, duration: 12, icon: '🐺' },
    thirdAbility: { id: 'cer_3rd', name: 'Totem of Haste', description: 'Places a spirit totem granting +30% move speed and attack speed.', cooldown: 24, duration: 8, icon: '🪵' },
    ultimateAbility: { id: 'cer_ult', name: 'Stampede of the Ancients', description: 'Calls a stampede of ghostly woodland beasts trampling all creeps.', cooldown: 48, duration: 6, icon: '🦌' },
    auraDescription: 'All summon towers and hero companions gain +25% damage.',
    description: 'Shaman who walks between the mortal forest and the ancestral spirit realm.',
    synergyTag: 'primal_nature',
    synergyDescription: 'Spirit Caller + Nature Warden: +25% summon health and healing potency.',
    synergyBoostPercent: 25
  },

  solmira: {
    id: 'solmira',
    name: 'Solmira',
    title: 'Solar Knight',
    faction: 'solaris',
    race: 'human',
    rarity: 'legendary',
    icon: '⚔️',
    color: '#eab308',
    moveSpeed: 160,
    maxHp: 3900,
    baseStats: {
      range: 150,
      damage: 210,
      attackSpeed: 1.1,
      pierce: 4,
      damageType: 'holy'
    },
    basicAttack: { id: 'sol_atk', name: 'Sun Cleave', description: 'Blazing broadsword cleave scorching creeping lines.', cooldown: 0.9, icon: '⚔️' },
    passiveAbility: { id: 'sol_pas', name: 'Radiant Aegis', description: 'Every 8th attack grants a temporary shield absorbing 500 damage.', cooldown: 0, icon: '🛡️' },
    signatureAbility: { id: 'sol_sig', name: 'Sunbeam Charge', description: 'Charges forward as a streak of light, knocking all creeps aside.', cooldown: 14, duration: 1.5, icon: '⚡' },
    thirdAbility: { id: 'sol_3rd', name: 'Blaze of Glory', description: 'Ignites surrounding tiles in holy fire dealing continuous true damage.', cooldown: 20, duration: 6, icon: '🔥' },
    ultimateAbility: { id: 'sol_ult', name: 'Supernova Blade', description: 'Imbues weapon with pure solar fury, executing everything in a 180px arc.', cooldown: 46, duration: 4, icon: '🌟' },
    auraDescription: 'Frontline melee bastions gain +20% holy damage and +15% armor.',
    description: 'Fearless champion of the sun who leads the vanguard against demonic incursions.',
    synergyTag: 'celestial_guard',
    synergyDescription: 'Solar Knight + Star Guardian: +20% bastion life shield and damage reflection.',
    synergyBoostPercent: 20
  },

  xandor: {
    id: 'xandor',
    name: 'Xandor',
    title: 'Arcane Scholar',
    faction: 'arcane',
    race: 'human',
    rarity: 'legendary',
    icon: '📖',
    color: '#8b5cf6',
    moveSpeed: 145,
    maxHp: 2700,
    baseStats: {
      range: 260,
      damage: 170,
      attackSpeed: 1.3,
      pierce: 5,
      damageType: 'arcane'
    },
    basicAttack: { id: 'xan_atk', name: 'Tome Missile', description: 'Fires rune scrolls that explode into arcane shrapnel.', cooldown: 0.8, icon: '📜' },
    passiveAbility: { id: 'xan_pas', name: 'Spell Mastery', description: 'Reduces all allied hero ability cooldowns by 15%.', cooldown: 0, icon: '🧠' },
    signatureAbility: { id: 'xan_sig', name: 'Arcane Singularity', description: 'Conjures a magic well pulling creeps in and silencing their special abilities.', cooldown: 16, duration: 4, icon: '🔮' },
    thirdAbility: { id: 'xan_3rd', name: 'Glyph of Power', description: 'Etches a glyph boosting tower spell power by 40% for 8s.', cooldown: 22, duration: 8, icon: '✨' },
    ultimateAbility: { id: 'xan_ult', name: 'Cataclysmic Disjunction', description: 'Disrupts magic leylines, dealing 3000 arcane damage across the entire map.', cooldown: 50, duration: 3, icon: '💥' },
    auraDescription: 'Arcane towers gain +25% attack speed and +20% damage.',
    description: 'Grandmaster scholar of the high academy who deciphers forbidden cosmic runes.',
    synergyTag: 'astral_dream',
    synergyDescription: 'Arcane Scholar + Dreamweaver: +35% spell power and cooldown speed.',
    synergyBoostPercent: 35
  },

  auralis: {
    id: 'auralis',
    name: 'Auralis',
    title: 'Star Guardian',
    faction: 'celestial',
    race: 'celestial',
    rarity: 'mythic',
    icon: '⭐',
    color: '#38bdf8',
    moveSpeed: 165,
    maxHp: 3600,
    baseStats: {
      range: 270,
      damage: 220,
      attackSpeed: 1.2,
      pierce: 5,
      damageType: 'holy'
    },
    basicAttack: { id: 'aur_atk', name: 'Stardust Pulse', description: 'Emits cosmic stardust ripples striking all creeps in line of sight.', cooldown: 0.85, icon: '✨' },
    passiveAbility: { id: 'aur_pas', name: 'Constellation Ward', description: 'Prevents 1 lethal life loss per match and grants team +10% max HP.', cooldown: 0, icon: '🌌' },
    signatureAbility: { id: 'aur_sig', name: 'Cosmic Alignment', description: 'Aligns stellar power, granting all towers +30% range and 100% pierce for 6s.', cooldown: 24, duration: 6, icon: '🌠' },
    thirdAbility: { id: 'aur_3rd', name: 'Falling Star Shield', description: 'Places cosmic shields over all deployed heroes absorbing 1500 damage.', cooldown: 28, duration: 8, icon: '🛡️' },
    ultimateAbility: { id: 'aur_ult', name: 'Grand Stellar Convergence', description: 'Commands all constellations to bombard the map, wiping all non-boss creeps.', cooldown: 60, duration: 5, icon: '⭐' },
    auraDescription: 'All deployed heroes gain +25% damage and +20% ability cooldown speed.',
    description: 'Immortal celestial sovereign watching over the balance of the night sky.',
    synergyTag: 'celestial_guard',
    synergyDescription: 'Star Guardian + Sun Paladin: +20% bastion life shield and damage reflection.',
    synergyBoostPercent: 20
  }
};

// 5 Definitive Hero Synergy Combinations
export const HERO_SYNERGY_PAIRS: HeroSynergyPair[] = [
  {
    id: 'syn_dragon_bond',
    heroIdA: 'arvandor',
    heroIdB: 'vaelith',
    synergyName: 'Draconic Might',
    bonusDescription: 'Draconic synergy: +20% damage to bosses and +15% attack speed to all dragon towers.',
    statMultiplier: { bossDamage: 1.2, attackSpeed: 1.15 }
  },
  {
    id: 'syn_primal_nature',
    heroIdA: 'ascendant_sylvara',
    heroIdB: 'ceryn',
    synergyName: 'Primal Harmony',
    bonusDescription: 'Nature synergy: +25% summoned creature HP and +20% healing potency to bastion.',
    statMultiplier: { damage: 1.1, damageReduction: 0.85 }
  },
  {
    id: 'syn_tempest_union',
    heroIdA: 'kaelith',
    heroIdB: 'zephyra',
    synergyName: 'Tempest Flow',
    bonusDescription: 'Storm synergy: +30% attack speed and +2 additional lightning chain jumps.',
    statMultiplier: { attackSpeed: 1.3, damage: 1.15 }
  },
  {
    id: 'syn_iron_synergy',
    heroIdA: 'durnak',
    heroIdB: 'orik',
    synergyName: 'Fortified Machinery',
    bonusDescription: 'Mechanical synergy: +40% tower shield and +20% armor penetration to artillery.',
    statMultiplier: { damageReduction: 0.75, damage: 1.2 }
  },
  {
    id: 'syn_celestial_guard',
    heroIdA: 'elarion',
    heroIdB: 'auralis',
    synergyName: 'Celestial Radiance',
    bonusDescription: 'Celestial synergy: +20% bastion life shield and +15% team damage reduction.',
    statMultiplier: { damageReduction: 0.8, bossDamage: 1.25 }
  }
];

// Level 1-100 Hero Progression Milestone System
export function getHeroLevel100Milestone(level: number): { title: string; perk: string; statBonus: { damageMultiplier: number; hpMultiplier: number } } {
  const tier = Math.min(10, Math.floor((level - 1) / 10) + 1);
  const milestoneTable: Record<number, { title: string; perk: string; dmg: number; hp: number }> = {
    1: { title: 'Initiate Vanguard', perk: 'Basic attack and passive unlocked.', dmg: 1.0, hp: 1.0 },
    2: { title: 'Seasoned Fighter', perk: 'First active ability upgrades and cooldown speed.', dmg: 1.15, hp: 1.15 },
    3: { title: 'Veteran Specialist', perk: 'Equipment specialization and extra stat slot.', dmg: 1.3, hp: 1.3 },
    4: { title: 'Master Champion', perk: 'Second active ability upgrades and +10% move speed.', dmg: 1.5, hp: 1.45 },
    5: { title: 'Heroic Apex', perk: 'Ultimate ability potency doubled.', dmg: 1.75, hp: 1.65 },
    6: { title: 'Grand Commander', perk: 'Hero specialization branch and combat synergy.', dmg: 2.0, hp: 1.9 },
    7: { title: 'Sovereign Warden', perk: 'Advanced passive aura scaling across battlefield.', dmg: 2.3, hp: 2.15 },
    8: { title: 'Paragon Master', perk: 'Hero mastery challenges and badge of honor.', dmg: 2.65, hp: 2.45 },
    9: { title: 'Legendary Warlord', perk: 'Legendary equipment path and mythic traits.', dmg: 3.0, hp: 2.8 },
    10: { title: 'Ascended Divinity', perk: 'Ascended hero form: +200% damage and transcendent power.', dmg: 3.5, hp: 3.2 }
  };

  const m = milestoneTable[tier] || milestoneTable[10];
  return {
    title: m.title,
    perk: m.perk,
    statBonus: {
      damageMultiplier: m.dmg,
      hpMultiplier: m.hp
    }
  };
}

// 8 Hero Equipment Slots
export const HERO_EQUIPMENT_SLOTS_V7: { slot: HeroEquipmentSlotV7; name: string; icon: string; description: string }[] = [
  { slot: 'weapon', name: 'Main Hand Weapon', icon: '⚔️', description: 'Increases basic attack damage and critical strike chance.' },
  { slot: 'helmet', name: 'Helm of Vision', icon: '🪖', description: 'Increases attack range, detection, and ability cooldown speed.' },
  { slot: 'armor', name: 'Plate of Fortitude', icon: '🛡️', description: 'Increases maximum HP and physical damage reduction.' },
  { slot: 'gloves', name: 'Gauntlets of Haste', icon: '🧤', description: 'Increases attack speed and ability cast animation rate.' },
  { slot: 'boots', name: 'Boots of Swiftness', icon: '👢', description: 'Increases battlefield movement speed and terrain avoidance.' },
  { slot: 'amulet', name: 'Amulet of Ether', icon: '📿', description: 'Reduces active spell cooldowns and boosts passive aura.' },
  { slot: 'ring', name: 'Ring of Cataclysm', icon: '💍', description: 'Increases critical damage multiplier and boss execution.' },
  { slot: 'relic', name: 'Ancient Heroic Relic', icon: '🏺', description: 'Provides unique hero archetype specialization buffs.' }
];
