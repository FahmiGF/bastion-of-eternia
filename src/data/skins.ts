import { SkinItem } from '../types/game';

export const SKINS_CATALOG: SkinItem[] = [
  // ==================== HERO SKINS ====================
  {
    id: 'skin_vance_solar_sovereign',
    type: 'hero_skin',
    targetId: 'lord_commander',
    name: 'Solar Sovereign Vance',
    description: 'Adorned in blessed gold-forged solar plate of the ancient emperors. Radiates divine aura.',
    costGems: 500,
    icon: '👑',
    previewColor: '#eab308',
    rarity: 'legendary',
    visualAlteration: {
      color: '#eab308',
      icon: '👑',
      auraEffect: 'golden_radiance'
    }
  },
  {
    id: 'skin_vance_crimson_warlord',
    type: 'hero_skin',
    targetId: 'lord_commander',
    name: 'Crimson Warlord Vance',
    description: 'Hardened in the blood trenches of Infernum. Clad in brutal spiked dragon-scale iron.',
    costHonor: 1200,
    icon: '⚔️',
    previewColor: '#dc2626',
    rarity: 'epic',
    visualAlteration: {
      color: '#dc2626',
      icon: '🛡️',
      auraEffect: 'crimson_fury'
    }
  },
  {
    id: 'skin_valora_astral_queen',
    type: 'hero_skin',
    targetId: 'sorceress_queen',
    name: 'Astral Empress Valora',
    description: 'Weaving the starlight fabric of the Void. Orbs of cosmic plasma orbit her royal robes.',
    costGems: 600,
    icon: '✨',
    previewColor: '#a855f7',
    rarity: 'legendary',
    visualAlteration: {
      color: '#a855f7',
      icon: '🌌',
      projectileColor: '#c084fc',
      auraEffect: 'starlight_nova'
    }
  },
  {
    id: 'skin_valora_glacial_frost',
    type: 'hero_skin',
    targetId: 'sorceress_queen',
    name: 'Glacial Queen Valora',
    description: 'Enveloped in living crystalline permafrost. Chilling frost mist descends wherever she steps.',
    costHonor: 1000,
    icon: '❄️',
    previewColor: '#38bdf8',
    rarity: 'epic',
    visualAlteration: {
      color: '#38bdf8',
      icon: '❄️',
      projectileColor: '#7dd3fc'
    }
  },
  {
    id: 'skin_lyra_shadow_hunter',
    type: 'hero_skin',
    targetId: 'ranger_captain',
    name: 'Shadow Stalker Lyra',
    description: 'Clad in phantom-cloak woven from nightshade spiders. Lethal, silent, and invisible.',
    costGems: 450,
    icon: '🏹',
    previewColor: '#475569',
    rarity: 'epic',
    visualAlteration: {
      color: '#475569',
      icon: '🏹',
      projectileColor: '#94a3b8'
    }
  },
  {
    id: 'skin_lyra_tide_huntress',
    type: 'hero_skin',
    targetId: 'ranger_captain',
    name: 'Tidal Huntress Lyra',
    description: 'Armed with coral-tipped hydro-arrows that leave shimmering water wakes in their flight.',
    costHonor: 800,
    icon: '🌊',
    previewColor: '#06b6d4',
    rarity: 'rare',
    visualAlteration: {
      color: '#06b6d4',
      icon: '🏹',
      projectileColor: '#22d3ee'
    }
  },
  {
    id: 'skin_mordred_archangel',
    type: 'hero_skin',
    targetId: 'fallen_paladin',
    name: 'Redeemed Archangel Mordred',
    description: 'Redeemed by the sacred flame, shedding corruption to reveal blazing divine wings.',
    costGems: 800,
    icon: '🪽',
    previewColor: '#facc15',
    rarity: 'mythic',
    visualAlteration: {
      color: '#facc15',
      icon: '🪽',
      projectileColor: '#fef08a',
      auraEffect: 'celestial_halo'
    }
  },
  {
    id: 'skin_kaelen_netherflame',
    type: 'hero_skin',
    targetId: 'shadow_prince',
    name: 'Netherflame Kaelen',
    description: 'Forged in purple netherflame that incinerates souls while remaining cold to the touch.',
    costHonor: 1500,
    icon: '🔥',
    previewColor: '#9333ea',
    rarity: 'legendary',
    visualAlteration: {
      color: '#9333ea',
      icon: '🗡️',
      projectileColor: '#c084fc'
    }
  },

  // ==================== TOWER SKINS ====================
  {
    id: 'skin_archer_storm_fletcher',
    type: 'tower_skin',
    targetId: 'archer',
    name: 'Storm Fletcher Archer',
    description: 'Arrows crackle with pure electrical energy, leaving sparks along the path.',
    costGems: 300,
    icon: '⚡',
    previewColor: '#f59e0b',
    rarity: 'rare',
    visualAlteration: {
      color: '#f59e0b',
      icon: '⚡',
      projectileColor: '#fbbf24'
    }
  },
  {
    id: 'skin_knight_platinum_guard',
    type: 'tower_skin',
    targetId: 'knight',
    name: 'Platinum Templar Knight',
    description: 'Mirror-polished sacred platinum shields reflecting sunlight to blind oncoming fiends.',
    costHonor: 600,
    icon: '🛡️',
    previewColor: '#e2e8f0',
    rarity: 'rare',
    visualAlteration: {
      color: '#cbd5e1',
      icon: '🛡️'
    }
  },
  {
    id: 'skin_knight_infernal_dread',
    type: 'tower_skin',
    targetId: 'knight',
    name: 'Infernal Dread Knight',
    description: 'Charred obsidian plate bleeding magma veins. Menacing spiked armor that intimidates beasts.',
    costGems: 400,
    icon: '🌋',
    previewColor: '#b91c1c',
    rarity: 'epic',
    visualAlteration: {
      color: '#991b1b',
      icon: '⚔️'
    }
  },
  {
    id: 'skin_mage_void_singularity',
    type: 'tower_skin',
    targetId: 'mage',
    name: 'Cosmic Rift Mage',
    description: 'Casts miniature black holes and cosmic sparks that collapse enemy ranks into singularities.',
    costGems: 350,
    icon: '🌀',
    previewColor: '#8b5cf6',
    rarity: 'epic',
    visualAlteration: {
      color: '#8b5cf6',
      icon: '🌀',
      projectileColor: '#a78bfa'
    }
  },
  {
    id: 'skin_golem_overcharged',
    type: 'tower_skin',
    targetId: 'runic_golem',
    name: 'Overcharged Voltaic Golem',
    description: 'Massive stone titan humming with 100,000 volts of pure dwarven lightning power.',
    costGems: 400,
    icon: '🗿',
    previewColor: '#38bdf8',
    rarity: 'epic',
    visualAlteration: {
      color: '#0284c7',
      icon: '⚡',
      auraEffect: 'lightning_corona'
    }
  },
  {
    id: 'skin_harpooner_coral',
    type: 'tower_skin',
    targetId: 'abyssal_harpooner',
    name: 'Bioluminescent Coral Hunter',
    description: 'Glows with deep ocean phosphorescence, launching serrated neon tridents.',
    costHonor: 500,
    icon: '🔱',
    previewColor: '#059669',
    rarity: 'rare',
    visualAlteration: {
      color: '#10b981',
      icon: '🔱',
      projectileColor: '#34d399'
    }
  },

  // ==================== CASTLE CRESTS ====================
  {
    id: 'skin_crest_solaris',
    type: 'castle_crest',
    targetId: 'default',
    name: 'Imperial Sun Crest',
    description: 'The golden lion of House Eternia crowned in glorious solar radiance.',
    costGems: 250,
    icon: '☀️',
    previewColor: '#eab308',
    rarity: 'rare',
    visualAlteration: {
      color: '#eab308',
      icon: '☀️'
    }
  },
  {
    id: 'skin_crest_sylvan',
    type: 'castle_crest',
    targetId: 'default',
    name: 'Ancient Yggdrasil Crest',
    description: 'Interlocking twin oak branches celebrating eternal harmony with nature.',
    costHonor: 400,
    icon: '🌿',
    previewColor: '#22c55e',
    rarity: 'rare',
    visualAlteration: {
      color: '#22c55e',
      icon: '🌿'
    }
  },
  {
    id: 'skin_crest_stormforged',
    type: 'castle_crest',
    targetId: 'default',
    name: 'Storm Anvil Crest',
    description: 'Thunderbolt shattering an adamantite anvil. The proud crest of the mountain kings.',
    costGems: 300,
    icon: '🔨',
    previewColor: '#0ea5e9',
    rarity: 'rare',
    visualAlteration: {
      color: '#0ea5e9',
      icon: '🔨'
    }
  },
  {
    id: 'skin_crest_tideborne',
    type: 'castle_crest',
    targetId: 'default',
    name: 'Abyssal Trident Crest',
    description: 'Golden trident ruling across stormy azure ocean breakers.',
    costHonor: 450,
    icon: '🌊',
    previewColor: '#0284c7',
    rarity: 'rare',
    visualAlteration: {
      color: '#0284c7',
      icon: '🌊'
    }
  }
];
