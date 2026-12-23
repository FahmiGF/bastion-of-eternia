import { TowerSkinItem } from '../types/game';

export const THEMED_COLLECTIONS: { id: string; name: string; description: string; icon: string }[] = [
  { id: 'dragon_sovereign', name: 'Dragon Sovereign', description: 'Gilded dragon scales, obsidian claws, and burning infernal crowns.', icon: '🐲' },
  { id: 'frozen_kingdom', name: 'Frozen Kingdom', description: 'Carved permafrost, crystalline icicles, and arctic blizzard auras.', icon: '❄️' },
  { id: 'voidborn', name: 'Voidborn', description: 'Eldritch tentacles, singularity eyes, and deep cosmic shadows.', icon: '🕳️' },
  { id: 'solforge_relics', name: 'Solforge Relics', description: 'Polished solar gold, divine aegis emblems, and heavenly sunbursts.', icon: '☀️' },
  { id: 'deepsea_abyssal', name: 'Deepsea Abyssal', description: 'Bioluminescent ocean corals, barnacled brass, and leviathan teeth.', icon: '🌊' },
  { id: 'celestial_ascendants', name: 'Celestial Ascendants', description: 'Pure stardust, iridescent nebula glass, and halo rings.', icon: '🌟' },
  { id: 'clockwork_steam', name: 'Clockwork Steam', description: 'Polished gears, riveted copper piping, and pressure gauges.', icon: '⚙️' },
  { id: 'cursed_necromancy', name: 'Cursed Necromancy', description: 'Bleached skull totems, glowing green ectoplasm, and bone filigree.', icon: '💀' },
  { id: 'emerald_sylvan', name: 'Emerald Sylvan', description: 'Ancient blooming moss, glowing enchanted blossoms, and ironwood bark.', icon: '🌿' },
  { id: 'cyberpunk_nether', name: 'Cyberpunk Nether', description: 'Neon magenta circuits, synthesized lasers, and holographic spikes.', icon: '🔮' },
  { id: 'prismatic_crystal', name: 'Prismatic Crystal', description: 'Faceted sapphires, shimmering prisms, and refracted color spectrums.', icon: '💎' },
  { id: 'blood_moon', name: 'Blood Moon', description: 'Crimson eclipse mist, darkened rubies, and vampiric filigree.', icon: '🩸' },
  { id: 'sand_kings_guard', name: 'Sand King Guard', description: 'Sun-baked sandstone, lapis lazuli inlays, and sacred scarabs.', icon: '🦂' },
  { id: 'spectral_legion', name: 'Spectral Legion', description: 'Translucent ghostly apparitions with blue phantom fires.', icon: '👻' },
  { id: 'eternal_gods', name: 'Eternal Gods', description: 'Mythic timeless regalia, omega halos, and reality-bending gold.', icon: '👑' }
];

export const TOWER_SKINS_DATA: Record<string, TowerSkinItem> = {
  // Dragon Sovereign
  skin_dfb_dragon_emperor: {
    id: 'skin_dfb_dragon_emperor',
    towerId: 'dragonfire_bastion',
    name: 'Dragon Emperor Bastion',
    theme: 'Dragon Sovereign',
    rarity: 'mythic',
    icon: '🐉🏰',
    colorOverride: '#991b1b',
    accentColorOverride: '#f59e0b',
    costTokens: 500,
    loreDescription: 'Adorned in primordial scarlet dragon scales with molten gold spires.'
  },
  skin_arch_dragon_slayer: {
    id: 'skin_arch_dragon_slayer',
    towerId: 'archer',
    name: 'Dragon Hunter Longbow',
    theme: 'Dragon Sovereign',
    rarity: 'rare',
    icon: '🏹🐲',
    colorOverride: '#b91c1c',
    accentColorOverride: '#f97316',
    costTokens: 150,
    loreDescription: 'Crafted from black dragon sinew with wyvern-fletched arrows.'
  },

  // Frozen Kingdom
  skin_fbc_frost_sovereign: {
    id: 'skin_fbc_frost_sovereign',
    towerId: 'frostbite_citadel',
    name: 'Glacial Monolith Citadel',
    theme: 'Frozen Kingdom',
    rarity: 'epic',
    icon: '🏰🧊',
    colorOverride: '#0284c7',
    accentColorOverride: '#bae6fd',
    costTokens: 300,
    loreDescription: 'Hewn directly from ancient glaciers, radiating biting subzero winds.'
  },
  skin_cleric_polar_saint: {
    id: 'skin_cleric_polar_saint',
    towerId: 'cleric',
    name: 'Polar Saint Sister',
    theme: 'Frozen Kingdom',
    rarity: 'uncommon',
    icon: '❄️✝️',
    colorOverride: '#38bdf8',
    accentColorOverride: '#e0f2fe',
    costTokens: 80,
    loreDescription: 'Clad in white ermine robes bearing frozen silver holy censers.'
  },

  // Voidborn
  skin_vs_event_horizon: {
    id: 'skin_vs_event_horizon',
    towerId: 'void_singularity',
    name: 'Event Horizon Spire',
    theme: 'Voidborn',
    rarity: 'legendary',
    icon: '🕳️🌌',
    colorOverride: '#3b0764',
    accentColorOverride: '#a855f7',
    costTokens: 400,
    loreDescription: 'A pulsating abyssal gateway weeping dark matter into real space.'
  },
  skin_demon_void_lord: {
    id: 'skin_demon_void_lord',
    towerId: 'demon_warlock',
    name: 'Eldritch Voidcaller',
    theme: 'Voidborn',
    rarity: 'epic',
    icon: '👿🔮',
    colorOverride: '#581c87',
    accentColorOverride: '#c084fc',
    costTokens: 250,
    loreDescription: 'Chanting forbidden mantras into tearing planar chasms.'
  },

  // Solforge Relics
  skin_sfo_sun_emperor: {
    id: 'skin_sfo_sun_emperor',
    towerId: 'sunflare_obelisk',
    name: 'Sol Sovereign Obelisk',
    theme: 'Solforge Relics',
    rarity: 'legendary',
    icon: '☀️👑',
    colorOverride: '#eab308',
    accentColorOverride: '#fef08a',
    costTokens: 400,
    loreDescription: 'Forged at the apex of the Solar Dynasty from sacred meteorite gold.'
  },
  skin_squire_solar_templar: {
    id: 'skin_squire_solar_templar',
    towerId: 'squire',
    name: 'Solar Templar Guard',
    theme: 'Solforge Relics',
    rarity: 'common',
    icon: '🛡️☀️',
    colorOverride: '#ca8a04',
    accentColorOverride: '#facc15',
    costTokens: 50,
    loreDescription: 'Polished plate mail gleaming with holy sun crests.'
  },

  // Deepsea Abyssal
  skin_lh_leviathan_king: {
    id: 'skin_lh_leviathan_king',
    towerId: 'leviathan_harpoon',
    name: 'Abyssal King Ballista',
    theme: 'Deepsea Abyssal',
    rarity: 'epic',
    icon: '🔱🌊',
    colorOverride: '#0f766e',
    accentColorOverride: '#2dd4bf',
    costTokens: 280,
    loreDescription: 'Fitted with leviathan bone harpoons and bioluminescent squid ink.'
  },
  skin_dsc_trench_depth: {
    id: 'skin_dsc_trench_depth',
    towerId: 'deepsea_cannon',
    name: 'Mariana Hydro Mortar',
    theme: 'Deepsea Abyssal',
    rarity: 'rare',
    icon: '🌊🐚',
    colorOverride: '#0369a1',
    accentColorOverride: '#38bdf8',
    costTokens: 180,
    loreDescription: 'Forged in the immense pressure of the deepest volcanic oceanic trench.'
  },

  // Celestial Ascendants
  skin_cp_starlight_prism: {
    id: 'skin_cp_starlight_prism',
    towerId: 'celestial_prism',
    name: 'Starlight Supercluster Prism',
    theme: 'Celestial Ascendants',
    rarity: 'mythic',
    icon: '🌟💎',
    colorOverride: '#6366f1',
    accentColorOverride: '#a5b4fc',
    costTokens: 500,
    loreDescription: 'Contains a miniature orbiting constellation refracting starlight beams.'
  },
  skin_mage_astral_archon: {
    id: 'skin_mage_astral_archon',
    towerId: 'mage',
    name: 'Astral Archon Sorcerer',
    theme: 'Celestial Ascendants',
    rarity: 'epic',
    icon: '🧙‍♂️✨',
    colorOverride: '#4338ca',
    accentColorOverride: '#818cf8',
    costTokens: 250,
    loreDescription: 'Robes woven from cosmic nebulae, casting starlight orbs.'
  },

  // Clockwork Steam
  skin_cwf_steam_juggernaut: {
    id: 'skin_cwf_steam_juggernaut',
    towerId: 'clockwork_factory',
    name: 'Brass Automaton Foundry',
    theme: 'Clockwork Steam',
    rarity: 'epic',
    icon: '🏭⚙️',
    colorOverride: '#b45309',
    accentColorOverride: '#fcd34d',
    costTokens: 300,
    loreDescription: 'Ornate Victorian clocktower housing high-pressure steam turbines.'
  },
  skin_catapult_steam_mortar: {
    id: 'skin_catapult_steam_mortar',
    towerId: 'catapult',
    name: 'Steam Pressure Siege Rig',
    theme: 'Clockwork Steam',
    rarity: 'rare',
    icon: '⚙️💣',
    colorOverride: '#78716c',
    accentColorOverride: '#d6d3d1',
    costTokens: 160,
    loreDescription: 'Hydraulic iron pistons hurling explosive shrapnel canisters.'
  },

  // Cursed Necromancy
  skin_sl_death_lantern: {
    id: 'skin_sl_death_lantern',
    towerId: 'soul_lantern',
    name: 'Phylactery of the Lich King',
    theme: 'Cursed Necromancy',
    rarity: 'legendary',
    icon: '🏮☠️',
    colorOverride: '#1e1b4b',
    accentColorOverride: '#4ade80',
    costTokens: 420,
    loreDescription: 'Burning with eerie green necrotic soul fire trapped within ancient bone.'
  },

  // Emerald Sylvan
  skin_wrs_ancient_oak: {
    id: 'skin_wrs_ancient_oak',
    towerId: 'worldroot_spire',
    name: 'Ancient Yggdrasil Bough',
    theme: 'Emerald Sylvan',
    rarity: 'legendary',
    icon: '🌳🌸',
    colorOverride: '#15803d',
    accentColorOverride: '#86efac',
    costTokens: 380,
    loreDescription: 'Adorned with blooming golden blossoms and bioluminescent moss.'
  },

  // Cyberpunk Nether
  skin_tct_neon_overdrive: {
    id: 'skin_tct_neon_overdrive',
    towerId: 'thundercoil_tower',
    name: 'Cyber-Arc Overcharger',
    theme: 'Cyberpunk Nether',
    rarity: 'epic',
    icon: '⚡🔮',
    colorOverride: '#a21caf',
    accentColorOverride: '#f472b6',
    costTokens: 320,
    loreDescription: 'Neon laser arcs and chromatic aberration styling.'
  },

  // Prismatic Crystal
  skin_cr_diamond_repeater: {
    id: 'skin_cr_diamond_repeater',
    towerId: 'crystal_repeater',
    name: 'Diamond Facet Gatling',
    theme: 'Prismatic Crystal',
    rarity: 'rare',
    icon: '💎✨',
    colorOverride: '#0284c7',
    accentColorOverride: '#e0f2fe',
    costTokens: 180,
    loreDescription: 'Flawless brilliant-cut diamonds spinning with prismatic sheen.'
  },

  // Blood Moon
  skin_whk_blood_citadel: {
    id: 'skin_whk_blood_citadel',
    towerId: 'warhorn_keep',
    name: 'Blood Moon Bastion',
    theme: 'Blood Moon',
    rarity: 'rare',
    icon: '🩸📯',
    colorOverride: '#881337',
    accentColorOverride: '#f43f5e',
    costTokens: 200,
    loreDescription: 'Horns blowing under a crimson eclipsed moon.'
  },

  // Sand King's Guard
  skin_st_pharaoh_turbine: {
    id: 'skin_st_pharaoh_turbine',
    towerId: 'sandstorm_turbine',
    name: 'Pharaoh Dune Obelisk',
    theme: "Sand King's Guard",
    rarity: 'rare',
    icon: '🦂🏛️',
    colorOverride: '#ca8a04',
    accentColorOverride: '#fde047',
    costTokens: 190,
    loreDescription: 'Covered in golden hieroglyphs and sacred scarab seals.'
  },

  // Spectral Legion
  skin_tb_ghost_ballista: {
    id: 'skin_tb_ghost_ballista',
    towerId: 'titan_ballista',
    name: 'Phantom Siege Harpoon',
    theme: 'Spectral Legion',
    rarity: 'epic',
    icon: '👻🏹',
    colorOverride: '#0e7490',
    accentColorOverride: '#67e8f9',
    costTokens: 280,
    loreDescription: 'Fires spectral ghostly bolts that pass through physical matter.'
  },

  // Eternal Gods
  skin_en_omnipotent_nexus: {
    id: 'skin_en_omnipotent_nexus',
    towerId: 'eternity_nexus',
    name: 'Sovereign Omega Nexus',
    theme: 'Eternal Gods',
    rarity: 'mythic',
    icon: '👑🌌',
    colorOverride: '#f59e0b',
    accentColorOverride: '#fef08a',
    costTokens: 600,
    loreDescription: 'Wreathed in the eternal celestial halo of the primordial world creators.'
  }
};
