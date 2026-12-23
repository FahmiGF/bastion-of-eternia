import { SecretRelic, SecretBossDefinition, InteractiveEnvObject } from '../types/game';

export const SECRET_RELICS_DATA: Record<string, SecretRelic> = {
  eye_of_eternia: {
    id: 'eye_of_eternia',
    name: 'Eye of Eternia',
    icon: '👁️',
    discoveryMethod: 'Found behind the ancient rune pillar in Chapter 15.',
    lore: 'Carved from a crystallized tear of the First Titan, it penetrates every illusion and unseen domain.',
    effectDescription: 'All deployed towers gain permanent Camo / Stealth detection.'
  },
  forgotten_crown: {
    id: 'forgotten_crown',
    name: 'Crown of the First King',
    icon: '👑',
    discoveryMethod: 'Defeat The Nameless King in the Forgotten Ruins.',
    lore: 'Worn by King Aldus before the realm was shattered by demonic rifts.',
    effectDescription: 'Your Commander starts every battle at Level 3 and gains +25% XP rate.'
  },
  heart_of_the_abyss: {
    id: 'heart_of_the_abyss',
    name: 'Heart of the Abyss',
    icon: '🖤',
    discoveryMethod: 'Slay The Hollow Serpent deep within the Subterranean Trench.',
    lore: 'Pulsing with primordial void energy that hungers for mortal souls.',
    effectDescription: 'Dark and Nether towers execute non-boss creeps below 15% HP instantly.'
  },
  celestial_lens: {
    id: 'celestial_lens',
    name: 'Celestial Lens',
    icon: '🔭',
    discoveryMethod: 'Overcome The Astral Watcher at the Zenith Observatory.',
    lore: 'Polished by star-weavers to observe the birth and death of constellations.',
    effectDescription: 'All Ranged and Siege towers gain +20% attack range and +15% projectile velocity.'
  },
  tome_of_lost_tides: {
    id: 'tome_of_lost_tides',
    name: 'Tome of Lost Tides',
    icon: '📖',
    discoveryMethod: 'Salvaged from the submerged shipwrecks of Siren Cove.',
    lore: 'Ancient oceanic hymnals that command the ebb and flow of abyssal currents.',
    effectDescription: 'Water and Frost abilities freeze Bosses for 2 seconds when triggered.'
  },
  phoenix_ember_core: {
    id: 'phoenix_ember_core',
    name: 'Phoenix Ember Core',
    icon: '🔥',
    discoveryMethod: 'Extracted from the caldera shrine of Mount Infernum.',
    lore: 'An immortal flame that can never be extinguished by mortal water or wind.',
    effectDescription: 'Burn status effects stack up to 5 times and reduce enemy armor by 30%.'
  },
  chronos_hourglass: {
    id: 'chronos_hourglass',
    name: 'Hourglass of Chronos',
    icon: '⏳',
    discoveryMethod: 'Solve the temporal clock puzzle in Chapter 30.',
    lore: 'The sand within flows backward whenever catastrophe threatens the sovereign kingdom.',
    effectDescription: 'Grants an in-match Time Dilation active trigger (slows all enemies by 80% for 5s).'
  },
  aegis_of_the_dawn: {
    id: 'aegis_of_the_dawn',
    name: 'Aegis of the Dawn',
    icon: '🛡️',
    discoveryMethod: 'Discovered hidden behind the sanctuary waterfall in Whispering Woods.',
    lore: 'Blessed by the dawn goddess Solenne to protect the last surviving bastion.',
    effectDescription: 'Start every match with a +25 Life Bastion Shield.'
  },
  relic_of_alchemical_miracle: {
    id: 'relic_of_alchemical_miracle',
    name: "Philosopher's Crucible",
    icon: '🏺',
    discoveryMethod: "Completed Grand Alchemist Mira's secret masterwork quest.",
    lore: 'A vessel capable of transmuting demonic ichor into purified solar gold.',
    effectDescription: '15% chance for every defeated enemy to drop double gold.'
  },
  sigil_of_the_dragonlord: {
    id: 'sigil_of_the_dragonlord',
    name: 'Sigil of the Dragonlord',
    icon: '🐉',
    discoveryMethod: 'Ascend to the peak of Wyrmtooth Spire and claim the altar.',
    lore: 'Draconic runes engraved in obsidian that command the allegiance of fire drakes.',
    effectDescription: 'Unlocks Dragonfire Cannon evolution and increases dragon damage by 50%.'
  }
};

export const SECRET_BOSSES_DATA: Record<string, SecretBossDefinition> = {
  the_nameless_king: {
    id: 'the_nameless_king',
    name: 'The Nameless King',
    title: 'Ancient Monarch of the Ashen Epoch',
    icon: '👑',
    lore: 'Once the rightful sovereign of Eternia before he struck a tragic pact with the Void to save his dying empire. He now wanders the catacombs as a vengeful sovereign.',
    rewardRelicId: 'forgotten_crown',
    unlockRequirement: 'Find 3 ancient monarch seals hidden in Chapters 10, 20, and 30.',
    enemyId: 'the_nameless_king'
  },
  the_hollow_serpent: {
    id: 'the_hollow_serpent',
    name: 'The Hollow Serpent',
    title: 'Primordial Leviathan of the Void Abyss',
    icon: '🐍',
    lore: 'A titanic abyss dweller born between the cracks of reality. Its scales absorb mortal magic and spit pure void disintegration.',
    rewardRelicId: 'heart_of_the_abyss',
    unlockRequirement: 'Collect 10 Void Crystals and conquer Chapter 25 on Hard or Nightmare.',
    enemyId: 'the_hollow_serpent'
  },
  the_astral_watcher: {
    id: 'the_astral_watcher',
    name: 'The Astral Watcher',
    title: 'Cosmic Observer of Forgotten Timelines',
    icon: '🌌',
    lore: 'An enigmatic cosmic entity tasked with observing the rise and fall of mortal bastions across millennia. Will judge if your kingdom is worthy of survival.',
    rewardRelicId: 'celestial_lens',
    unlockRequirement: 'Clear Chapter 40 and discover the Zenith Starchart.',
    enemyId: 'the_astral_watcher'
  }
};

export const SAMPLE_INTERACTIVE_OBJECTS: InteractiveEnvObject[] = [
  {
    id: 'env_barrel_1',
    x: 480,
    y: 280,
    radius: 24,
    type: 'explosive_barrel',
    icon: '🛢️',
    label: 'Gunpowder Keg',
    description: 'Click to detonate! Deals 300 Physical damage in a wide radius.',
    isActivated: false,
    cooldownRemaining: 0,
    maxCooldown: 40,
    effectType: 'explosion'
  },
  {
    id: 'env_shrine_1',
    x: 220,
    y: 160,
    radius: 26,
    type: 'ancient_shrine',
    icon: '⛩️',
    label: 'Shrine of Valor',
    description: 'Click to channel! Grants +30% attack speed to nearby towers for 15s.',
    isActivated: false,
    cooldownRemaining: 0,
    maxCooldown: 60,
    effectType: 'blessing'
  },
  {
    id: 'env_crystal_1',
    x: 750,
    y: 350,
    radius: 22,
    type: 'mana_crystal',
    icon: '💎',
    label: 'Leyline Crystal',
    description: 'Click to tap! Immediately grants 150 gold and resets Commander cooldowns.',
    isActivated: false,
    cooldownRemaining: 0,
    maxCooldown: 50,
    effectType: 'gold'
  },
  {
    id: 'env_chest_1',
    x: 600,
    y: 450,
    radius: 22,
    type: 'treasure_chest',
    icon: '📦',
    label: 'Ancient Cache',
    description: 'Click to open! Grants 250 bonus match Gold.',
    isActivated: false,
    cooldownRemaining: 0,
    maxCooldown: 9999, // one-time use per match
    effectType: 'gold'
  }
];
