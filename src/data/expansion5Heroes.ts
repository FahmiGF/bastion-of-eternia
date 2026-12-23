import { HeroDefinition } from '../types/game';

// ==============================================================================
// MASTERPLAN EXPANSION V: 12 NEW HEROES (39 PLAYABLE COMMANDERS TOTAL)
// With full 6-skill kits, synergies, and Level 1-50 progression
// ==============================================================================

export const EXPANSION_5_HEROES_DATA: Record<string, HeroDefinition> = {
  vaelora: {
    id: 'vaelora',
    name: 'Vaelora Flame Vanguard',
    title: 'Lady of the Caldera',
    faction: 'ignis',
    race: 'human',
    rarity: 'legendary',
    icon: '🔥',
    color: '#ef4444',
    description: 'A fiery frontline commander wielding dual flaming scimitars. Ignites the ground beneath her and buffs fire-based towers.',
    moveSpeed: 155,
    maxHp: 3100,
    baseStats: { range: 130, damage: 62, attackSpeed: 1.4, pierce: 3, damageType: 'fire', camoDetection: true },
    auraDescription: 'Blazing Hearth: Nearby Fire & Artillery towers gain +25% attack speed and burn chance.',
    synergyTag: 'Volcanic Wrath',
    synergyDescription: 'Boosts Fire tower damage by 25% and reduces burn resistance of creeps.',
    synergyBoostPercent: 25,
    basicAttack: { id: 'vae_strike', name: 'Scimitar Slash', description: 'Dual slashes dealing 62 fire damage.', cooldown: 0.7, icon: '⚔️' },
    passiveAbility: { id: 'vae_passive', name: 'Infernal Step', description: 'Leaves a trail of fire as she walks, dealing 40 DPS.', cooldown: 0, icon: '👣' },
    signatureAbility: { id: 'vae_sig', name: 'Flame Vortex', description: 'Spins into a firestorm pulling enemies in and dealing 650 AoE damage.', cooldown: 20, duration: 4, icon: '🌀' },
    ultimateAbility: { id: 'vae_ult', name: 'Caldera Eruption', description: 'Erupts the earth dealing 2,200 fire damage across the screen.', cooldown: 55, duration: 6, icon: '🌋' },
    thirdAbility: { id: 'vae_third', name: 'Ignition Brand', description: 'Brands target elite, making all incoming damage critical for 6s.', cooldown: 24, duration: 6, icon: '🎯' }
  },

  gorvath: {
    id: 'gorvath',
    name: 'Gorvath the Obsidian Breaker',
    title: 'Warmaster of the Deep Slag',
    faction: 'ignis',
    race: 'dwarf',
    rarity: 'epic',
    icon: '⚒️',
    color: '#b91c1c',
    description: 'Dwarven juggernaut wielding an obsidian war-anvil. Smashes ground armor and stuns creep clusters.',
    moveSpeed: 125,
    maxHp: 3800,
    baseStats: { range: 110, damage: 85, attackSpeed: 0.9, pierce: 4, damageType: 'physical', camoDetection: false },
    auraDescription: 'Dwarven Fortitude: Melee units gain +30% Armor and 15% damage reflect.',
    synergyTag: 'Obsidian Armor',
    synergyDescription: 'Increases all Barracks tower soldier armor by +50%.',
    synergyBoostPercent: 30,
    basicAttack: { id: 'gor_strike', name: 'Anvil Slam', description: 'Strikes down with heavy anvil dealing 85 physical damage.', cooldown: 1.1, icon: '🔨' },
    passiveAbility: { id: 'gor_passive', name: 'Slag Plating', description: 'Reduces all physical damage taken by 35%.', cooldown: 0, icon: '🛡️' },
    signatureAbility: { id: 'gor_sig', name: 'Tectonic Quake', description: 'Shatters the ground, stunning all creeps in 140px radius for 3s.', cooldown: 22, duration: 3, icon: '💥' },
    ultimateAbility: { id: 'gor_ult', name: 'Cataclysmic Shatter', description: 'Leaps high and smashes the earth, crushing enemy armor completely.', cooldown: 50, duration: 8, icon: '🌋' },
    thirdAbility: { id: 'gor_third', name: 'Iron Roar', description: 'Taunts all enemies in 160px to attack Gorvath for 5s.', cooldown: 26, duration: 5, icon: '🗣️' }
  },

  nerissa: {
    id: 'nerissa',
    name: 'Nerissa the Prismatic Oracle',
    title: 'Seer of Crystalheim',
    faction: 'arcana',
    race: 'elf',
    rarity: 'legendary',
    icon: '🔮',
    color: '#06b6d4',
    description: 'Elven sorceress who channels hard-light lasers. Her spells split and bounce through multiple targets.',
    moveSpeed: 145,
    maxHp: 2400,
    baseStats: { range: 180, damage: 54, attackSpeed: 1.5, pierce: 5, damageType: 'magical', camoDetection: true },
    auraDescription: 'Prismatic Focus: Magic towers gain +25% range and 20% magic penetration.',
    synergyTag: 'Crystal Harmony',
    synergyDescription: 'Magic towers gain +20% damage and +1 chain target.',
    synergyBoostPercent: 20,
    basicAttack: { id: 'ner_strike', name: 'Quartz Beam', description: 'Concentrated beam of light dealing 54 magic damage.', cooldown: 0.65, icon: '💎' },
    passiveAbility: { id: 'ner_passive', name: 'Light Dispersion', description: 'Basic attacks bounce to 2 adjacent targets for 50% damage.', cooldown: 0, icon: '✨' },
    signatureAbility: { id: 'ner_sig', name: 'Prism Nova', description: 'Shoots 8 light rays in all directions dealing 500 damage each.', cooldown: 18, duration: 2, icon: '💠' },
    ultimateAbility: { id: 'ner_ult', name: 'Singing Geode Array', description: 'Summons 3 floating crystal prisms that fire continuous laser barrages.', cooldown: 60, duration: 12, icon: '🌟' },
    thirdAbility: { id: 'ner_third', name: 'Time Shatter', description: 'Freezes target boss or elite in solid crystal for 4.5 seconds.', cooldown: 28, duration: 4.5, icon: '❄️' }
  },

  korrin: {
    id: 'korrin',
    name: 'Korrin the Quartz Sentinel',
    title: 'Guardian of the Spire',
    faction: 'arcana',
    race: 'construct',
    rarity: 'rare',
    icon: '💎',
    color: '#38bdf8',
    description: 'Living quartz construct that projects energy shields onto nearby towers and absorbs projectile fire.',
    moveSpeed: 130,
    maxHp: 3400,
    baseStats: { range: 120, damage: 50, attackSpeed: 1.1, pierce: 3, damageType: 'magical', camoDetection: true },
    auraDescription: 'Quartz Barrier: Allied towers gain 400 damage absorption shield.',
    synergyTag: 'Construct Synergy',
    synergyDescription: 'Increases Support and Construct tower efficiency by 25%.',
    synergyBoostPercent: 25,
    basicAttack: { id: 'kor_strike', name: 'Crystalline Punch', description: 'Deals 50 damage with quartz fists.', cooldown: 0.9, icon: '👊' },
    passiveAbility: { id: 'kor_passive', name: 'Facet Armor', description: 'Reflects 20% of magical damage back to attacker.', cooldown: 0, icon: '🪞' },
    signatureAbility: { id: 'kor_sig', name: 'Shield Projection', description: 'Projects a barrier absorbing 1,500 damage for 8 seconds.', cooldown: 24, duration: 8, icon: '🛡️' },
    ultimateAbility: { id: 'kor_ult', name: 'Prismatic Detonation', description: 'Overcharges inner crystal battery, stunning all creeps for 4 seconds.', cooldown: 48, duration: 4, icon: '💥' },
    thirdAbility: { id: 'kor_third', name: 'Resonant Pulse', description: 'Emits a sonic pulse dealing 350 damage and slowing creeps by 50%.', cooldown: 20, duration: 5, icon: '🔔' }
  },

  elowen: {
    id: 'elowen',
    name: 'Elowen of the Deep Trenches',
    title: 'Siren Sovereign',
    faction: 'abyssal',
    race: 'merfolk',
    rarity: 'legendary',
    icon: '🧜‍♀️',
    color: '#0f766e',
    description: 'Merfolk empress who commands oceanic currents, washing away swarming waves with high-pressure geysers.',
    moveSpeed: 150,
    maxHp: 2600,
    baseStats: { range: 165, damage: 58, attackSpeed: 1.3, pierce: 4, damageType: 'water', camoDetection: true },
    auraDescription: 'Oceanic Surge: Water and Frost towers deal +30% splash damage.',
    synergyTag: 'Abyssal Tide',
    synergyDescription: 'Increases duration of all slow and freeze effects by 40%.',
    synergyBoostPercent: 25,
    basicAttack: { id: 'elo_strike', name: 'Trident Thrust', description: 'Thrusts water-infused trident dealing 58 water damage.', cooldown: 0.75, icon: '🔱' },
    passiveAbility: { id: 'elo_passive', name: 'Abyssal Grace', description: 'Gains +25% move speed while near water or flooded paths.', cooldown: 0, icon: '🌊' },
    signatureAbility: { id: 'elo_sig', name: 'Tidal Wave', description: 'Launches a crashing wall of water pushing all creeps back 200 units.', cooldown: 20, duration: 3, icon: '🌊' },
    ultimateAbility: { id: 'elo_ult', name: "Maelstrom's Eye", description: 'Creates a gigantic whirlpool that swallows and shreds enemy groups.', cooldown: 55, duration: 8, icon: '🌀' },
    thirdAbility: { id: 'elo_third', name: 'Siren Lullaby', description: 'Charms nearby creeps into sleeping for 5 seconds.', cooldown: 26, duration: 5, icon: '🎶' }
  },

  astrielle: {
    id: 'astrielle',
    name: 'Astrielle Tidewalker',
    title: 'Corsair Captain',
    faction: 'abyssal',
    race: 'human',
    rarity: 'epic',
    icon: '⚓',
    color: '#0e7490',
    description: 'Daring corsair captain armed with dual flintlock pistols and grappling hooks. Highly mobile skirmisher.',
    moveSpeed: 165,
    maxHp: 2700,
    baseStats: { range: 175, damage: 48, attackSpeed: 2.0, pierce: 2, damageType: 'physical', camoDetection: true },
    auraDescription: 'Corsair Bounty: Creeps killed in range grant +25% bonus silver.',
    synergyTag: 'Maritime Piracy',
    synergyDescription: 'Boosts gold generation from all towers and kills by 20%.',
    synergyBoostPercent: 20,
    basicAttack: { id: 'ast_strike', name: 'Flintlock Volley', description: 'Rapidly fires twin flintlock pistols dealing 48 physical damage.', cooldown: 0.5, icon: '🔫' },
    passiveAbility: { id: 'ast_passive', name: 'Acrobatic Roll', description: 'Dodges 30% of incoming attacks through evasive footwork.', cooldown: 0, icon: '💨' },
    signatureAbility: { id: 'ast_sig', name: 'Grapple Hook Strike', description: 'Grapples to target location and slams foes for 400 damage.', cooldown: 14, duration: 1, icon: '🪝' },
    ultimateAbility: { id: 'ast_ult', name: 'Ghost Ship Broadside', description: 'Calls down a phantom galleon cannon barrage across the road.', cooldown: 52, duration: 6, icon: '🏴‍☠️' },
    thirdAbility: { id: 'ast_third', name: 'Cutlass Flurry', description: 'Rapidly strikes 6 times in melee dealing 800 physical damage.', cooldown: 18, duration: 2, icon: '🗡️' }
  },

  threx: {
    id: 'threx',
    name: 'Threx the Brass Tinkerer',
    title: 'Master of Clockwork',
    faction: 'machina',
    race: 'goblin',
    rarity: 'epic',
    icon: '⚙️',
    color: '#d97706',
    description: 'Genius goblin mechanist who builds portable combat turrets and overclocks nearby mechanical siege engines.',
    moveSpeed: 140,
    maxHp: 2500,
    baseStats: { range: 140, damage: 42, attackSpeed: 1.6, pierce: 2, damageType: 'physical', camoDetection: true },
    auraDescription: 'Overclock Grid: Mechanical and Artillery towers attack 30% faster.',
    synergyTag: 'Mechanical Mastery',
    synergyDescription: 'Boosts attack speed of all mechanical towers by 25%.',
    synergyBoostPercent: 25,
    basicAttack: { id: 'thr_strike', name: 'Wrench Throw', description: 'Hurls a bouncing heavy brass wrench dealing 42 damage.', cooldown: 0.6, icon: '🔧' },
    passiveAbility: { id: 'thr_passive', name: 'Scrap Collector', description: 'Collects scrap from defeated creeps to heal and gain gold.', cooldown: 0, icon: '🔩' },
    signatureAbility: { id: 'thr_sig', name: 'Deploy Mini-Sentry', description: 'Places a clockwork turret that fires at enemies for 15 seconds.', cooldown: 22, duration: 15, icon: '🤖' },
    ultimateAbility: { id: 'thr_ult', name: 'Grand Brass Mech', description: 'Summons and pilots a giant brass walking robot for 15 seconds.', cooldown: 65, duration: 15, icon: '🦾' },
    thirdAbility: { id: 'thr_third', name: 'Tesla Bomb', description: 'Throws an electric grenade dealing 450 shock damage and stunning for 2s.', cooldown: 16, duration: 2, icon: '💣' }
  },

  liora: {
    id: 'liora',
    name: 'Liora High Chronomancer',
    title: 'Weaver of Timelines',
    faction: 'machina',
    race: 'human',
    rarity: 'legendary',
    icon: '⏳',
    color: '#b45309',
    description: 'Mysterious chronomancer who manipulates battlefield time, rewinding creep movements and fast-forwarding towers.',
    moveSpeed: 145,
    maxHp: 2300,
    baseStats: { range: 170, damage: 52, attackSpeed: 1.4, pierce: 4, damageType: 'magical', camoDetection: true },
    auraDescription: 'Temporal Haste: Nearby towers recover ability cooldowns 35% faster.',
    synergyTag: 'Chrono Rift',
    synergyDescription: 'Slows down all enemy wave movement by 15% globally.',
    synergyBoostPercent: 20,
    basicAttack: { id: 'lio_strike', name: 'Chrono Bolt', description: 'Fires temporal energy bolt dealing 52 damage.', cooldown: 0.7, icon: '✨' },
    passiveAbility: { id: 'lio_passive', name: 'Timeline Drift', description: 'Dodges lethal damage once per match by shifting timelines.', cooldown: 0, icon: '⌛' },
    signatureAbility: { id: 'lio_sig', name: 'Temporal Stasis', description: 'Stops time in 150px radius for 4.5 seconds.', cooldown: 25, duration: 4.5, icon: '⏱️' },
    ultimateAbility: { id: 'lio_ult', name: 'Timeline Rewind', description: 'Rewinds all creeps 300 units backward along the path.', cooldown: 58, duration: 3, icon: '⏪' },
    thirdAbility: { id: 'lio_third', name: 'Paradox Acceleration', description: 'Triples the attack speed of a targeted tower for 8 seconds.', cooldown: 22, duration: 8, icon: '⏩' }
  },

  morgrin: {
    id: 'morgrin',
    name: 'Morgrin Warden of Hollow Graves',
    title: 'The Silent Pontiff',
    faction: 'umbra',
    race: 'undead',
    rarity: 'legendary',
    icon: '📿',
    color: '#6b21a8',
    description: 'Solemn death priest who reaps souls from the fallen, commanding spectral soldiers and draining enemy vitality.',
    moveSpeed: 135,
    maxHp: 3000,
    baseStats: { range: 150, damage: 56, attackSpeed: 1.2, pierce: 3, damageType: 'shadow', camoDetection: true },
    auraDescription: 'Grave Miasma: Enemies near Morgrin lose 20% movement speed and 15 armor.',
    synergyTag: 'Soul Reaping',
    synergyDescription: 'Increases all Shadow damage by 30% and grants soul leech.',
    synergyBoostPercent: 30,
    basicAttack: { id: 'mor_strike', name: 'Scythe of Requiem', description: 'Cleaves through targets dealing 56 shadow damage.', cooldown: 0.8, icon: '🌾' },
    passiveAbility: { id: 'mor_passive', name: 'Soul Siphon', description: 'Restores 30 HP to self and nearby soldiers whenever a creep dies.', cooldown: 0, icon: '🏺' },
    signatureAbility: { id: 'mor_sig', name: 'Toll of the Crypt', description: 'Rings phantom bell dealing 450 damage and fearing creeps for 3s.', cooldown: 22, duration: 3, icon: '🔔' },
    ultimateAbility: { id: 'mor_ult', name: 'Army of the Fallen', description: 'Raises 6 spectral death knights to block the path and strike for 20s.', cooldown: 54, duration: 20, icon: '💀' },
    thirdAbility: { id: 'mor_third', name: 'Death Brand', description: 'Afflicts creep with fatal curse; when it dies, it explodes for 800 AoE.', cooldown: 18, duration: 8, icon: '🥀' }
  },

  zeryth: {
    id: 'zeryth',
    name: 'Zeryth Soul Blade',
    title: 'Assassin of the Veil',
    faction: 'umbra',
    race: 'undead',
    rarity: 'epic',
    icon: '🗡️',
    color: '#7e22ce',
    description: 'Ghostly phantom assassin who teleports behind high-value elite monsters, executing them with armor-piercing strikes.',
    moveSpeed: 175,
    maxHp: 2400,
    baseStats: { range: 110, damage: 80, attackSpeed: 1.8, pierce: 1, damageType: 'shadow', camoDetection: true },
    auraDescription: 'Shadow Veil: Grants stealth detection and +20% critical strike chance.',
    synergyTag: 'Veil Strike',
    synergyDescription: 'Increases single-target tower critical damage by 35%.',
    synergyBoostPercent: 25,
    basicAttack: { id: 'zer_strike', name: 'Shadow Dagger', description: 'Stabs vital points dealing 80 shadow damage.', cooldown: 0.55, icon: '🗡️' },
    passiveAbility: { id: 'zer_passive', name: 'Invisibility', description: 'Becomes invisible when not attacking, moving 40% faster.', cooldown: 0, icon: '👤' },
    signatureAbility: { id: 'zer_sig', name: 'Shadow Blink', description: 'Teleports directly behind the strongest creep, striking for 700 true damage.', cooldown: 12, duration: 1, icon: '⚡' },
    ultimateAbility: { id: 'zer_ult', name: 'Dance of Thousand Blades', description: 'Teleports rapidly between 10 creeps, executing them with deadly precision.', cooldown: 48, duration: 4, icon: '⚔️' },
    thirdAbility: { id: 'zer_third', name: 'Smoke Bomb', description: 'Drops a smoke cloud that blinds all creeps in 130px radius for 4s.', cooldown: 18, duration: 4, icon: '💨' }
  },

  caldris: {
    id: 'caldris',
    name: 'Caldris Solar Dawn Arbiter',
    title: 'Sword of the High Heavens',
    faction: 'solaris',
    race: 'angel',
    rarity: 'legendary',
    icon: '☀️',
    color: '#eab308',
    description: 'Archangel champion wielding a two-handed blade of consecrated starlight. Cleaves demonic hordes with radiant power.',
    moveSpeed: 150,
    maxHp: 3500,
    baseStats: { range: 135, damage: 75, attackSpeed: 1.2, pierce: 4, damageType: 'holy', camoDetection: true },
    auraDescription: 'Solar Radiance: All allied heroes and soldiers gain +20% damage and holy healing.',
    synergyTag: 'Divine Smite',
    synergyDescription: 'Increases all Holy damage dealt to bosses by 35%.',
    synergyBoostPercent: 30,
    basicAttack: { id: 'cal_strike', name: 'Radiant Cleave', description: 'Swings solar greatsword dealing 75 holy damage in an arc.', cooldown: 0.8, icon: '⚔️' },
    passiveAbility: { id: 'cal_passive', name: 'Archangel Wings', description: 'Can fly over obstacles, water, and pits without impediment.', cooldown: 0, icon: '🪽' },
    signatureAbility: { id: 'cal_sig', name: 'Solar Smite', description: 'Calls down a column of divine light dealing 600 damage and burning creeps.', cooldown: 18, duration: 3, icon: '☀️' },
    ultimateAbility: { id: 'cal_ult', name: 'Ascension of the Seraph', description: 'Ascends into pure starlight, launching 12 solar swords dealing 2,800 damage.', cooldown: 55, duration: 6, icon: '🕊️' },
    thirdAbility: { id: 'cal_third', name: 'Divine Judgment', description: 'Pins target boss with a sacred seal, decreasing its armor by 50% for 8s.', cooldown: 24, duration: 8, icon: '⚖️' }
  },

  nymeria: {
    id: 'nymeria',
    name: 'Nymeria Sovereign of Starlight',
    title: 'Queen of the Astral Core',
    faction: 'solaris',
    race: 'angel',
    rarity: 'mythic',
    icon: '👑',
    color: '#f59e0b',
    description: 'The supreme celestial empress commanding starlight constellations and celestial spheres. The pinnacle of commanders.',
    moveSpeed: 160,
    maxHp: 3200,
    baseStats: { range: 190, damage: 78, attackSpeed: 1.5, pierce: 5, damageType: 'holy', camoDetection: true },
    auraDescription: 'Sovereign Presence: All towers on the entire map gain +15% damage, +15% range, and +15% attack speed.',
    synergyTag: 'First Sovereign Legacy',
    synergyDescription: 'Increases all damage globally by 20% and reduces all spell cooldowns by 15%.',
    synergyBoostPercent: 35,
    basicAttack: { id: 'nym_strike', name: 'Starlight Orb', description: 'Launches spinning starlight sphere dealing 78 holy damage.', cooldown: 0.65, icon: '🌟' },
    passiveAbility: { id: 'nym_passive', name: 'Cosmic Ward', description: 'Surrounded by 3 orbital shields that absorb 800 damage each wave.', cooldown: 0, icon: '🛡️' },
    signatureAbility: { id: 'nym_sig', name: 'Constellation Surge', description: 'Summons star alignments that laser-sweep the road for 750 damage.', cooldown: 20, duration: 4, icon: '✨' },
    ultimateAbility: { id: 'nym_ult', name: 'The Sovereign Big Bang', description: 'Detonates a miniature star, wiping out all non-boss creeps and dealing 4,000 damage to bosses.', cooldown: 65, duration: 5, icon: '💥' },
    thirdAbility: { id: 'nym_third', name: 'Astral Grace', description: 'Grants all allied heroes temporary invincibility and +50% speed for 5s.', cooldown: 30, duration: 5, icon: '🕊️' }
  }
};

// ==============================================================================
// HERO LEVEL 1-50 PROGRESSION SYSTEM
// ==============================================================================

export interface HeroLevelMilestone {
  level: number;
  expRequired: number;
  statBonus: {
    damageMultiplier: number;
    hpMultiplier: number;
    cooldownReduction: number;
  };
  rewardSummary: string;
}

export function getHeroProgressionMilestone(level: number): HeroLevelMilestone {
  const expRequired = Math.floor(150 + level * 75 + Math.pow(level, 2) * 8);
  const damageMultiplier = 1.0 + (level - 1) * 0.04; // +4% damage per level (+200% at lvl 50)
  const hpMultiplier = 1.0 + (level - 1) * 0.05; // +5% HP per level (+250% at lvl 50)
  const cooldownReduction = Math.min(0.35, (level - 1) * 0.007); // Up to 35% CDR at lvl 50

  let rewardSummary = `Level ${level} reached!`;
  if (level === 10) rewardSummary = 'Skill Slot 2 Mastered, +100 Hero Insignias';
  if (level === 25) rewardSummary = 'Ultimate Skill Overclock, +250 Hero Insignias, Rare Skin Unlocked';
  if (level === 40) rewardSummary = 'Aura Mastery Doubled, +500 Hero Insignias';
  if (level === 50) rewardSummary = 'Master Commander Apex Crown, Sovereign Title, +1,000 Crown Tokens';

  return {
    level,
    expRequired,
    statBonus: {
      damageMultiplier,
      hpMultiplier,
      cooldownReduction
    },
    rewardSummary
  };
}
