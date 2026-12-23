/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VI
 * Data: Legendary Tower Skin Collections & Expanded Shop Systems
 * 
 * 12 Permanent Collections:
 *  Royal Eternity, Ancient Guardian, Crystal Sovereign, Dragonforged,
 *  Celestial Dominion, Verdant Spirit, Abyssal Monarch, Iron Legion,
 *  Frostbound Legacy, Shadow Covenant, Sunfire Dynasty, Dreamweaver.
 * 
 * 14 Event-Exclusive Collections:
 *  Cursed Citadel, Frost Monarch, Dragon Emperor, Blooming Eternity,
 *  Drowned Royalty, Clockwork Overlord, Starborn Dynasty, First Kingdom,
 *  Solar Eclipse, Prism Monarch, Pharaoh's Legacy, Storm Emperor,
 *  Worldtree Collection, Reverie Collection.
 * 
 * 15 Shop Categories & 8 Cosmetic Loadout Presets.
 */

import { TowerSkinCollectionDefinition, TowerSkinCollectionItem, CosmeticLoadoutPreset, SkinRarity } from '../types/game';

// --- 12 PERMANENT COLLECTIONS ---
export const PERMANENT_COLLECTIONS_VI: TowerSkinCollectionDefinition[] = [
  {
    id: 'col_royal_eternity',
    name: 'Royal Eternity',
    type: 'permanent',
    visualTheme: 'Gold, royal blue and ornate stone',
    description: 'Regal regalia of the First Kings of Eternia featuring polished sapphire masonry and gold leaf trim.',
    completionRewardBadge: 'badge_royal_sovereign',
    completionTitle: 'Eternal Monarch of the Citadel',
    completionPortraitFrame: 'frame_royal_gold_leaf',
    completionShowcaseBg: 'bg_royal_court.png',
    skins: [
      { id: 'skin_re_archmage', name: 'Royal Archmage Spire', towerId: 'archmage_tower', collectionId: 'col_royal_eternity', rarity: 'Legendary', theme: 'Royal Sapphire', visualEffect: 'Golden sigil ground aura', isUnlocked: true },
      { id: 'skin_re_paladin', name: 'Gilded Paladin Fortress', towerId: 'paladin_bastion', collectionId: 'col_royal_eternity', rarity: 'Epic', theme: 'Gilded Stone', visualEffect: 'Lion crest flags', isUnlocked: false },
      { id: 'skin_re_ballista', name: 'Imperial Siege Ballista', towerId: 'ballista_nest', collectionId: 'col_royal_eternity', rarity: 'Rare', theme: 'Polished Brass', visualEffect: 'Gold fletched bolts', isUnlocked: false },
      { id: 'skin_re_cannon', name: 'Grand Sovereign Cannon', towerId: 'cannon_foundry', collectionId: 'col_royal_eternity', rarity: 'Epic', theme: 'Ceremonial Blue', visualEffect: 'Golden muzzle flash', isUnlocked: false },
      { id: 'skin_re_worldtree', name: 'Gilded Worldtree Spire', towerId: 't_worldtree_beacon', collectionId: 'col_royal_eternity', rarity: 'Mythic', theme: 'Crown of Light', visualEffect: 'Cascading golden leaves', isUnlocked: false }
    ]
  },
  {
    id: 'col_ancient_guardian',
    name: 'Ancient Guardian',
    type: 'permanent',
    visualTheme: 'Weathered stone and ancient runes',
    description: 'Runic stone monoliths carved by prehistoric titans before the founding of the kingdom.',
    completionRewardBadge: 'badge_titan_mason',
    completionTitle: 'Keeper of the Ancient Runes',
    completionPortraitFrame: 'frame_runic_monolith',
    completionShowcaseBg: 'bg_ancient_crags.png',
    skins: [
      { id: 'skin_ag_oak', name: 'Runebound Elder Oak', towerId: 't_ancient_oak', collectionId: 'col_ancient_guardian', rarity: 'Epic', theme: 'Mossy Granite', visualEffect: 'Glowing blue glyphs', isUnlocked: false },
      { id: 'skin_ag_golem', name: 'Prehistoric Colossus', towerId: 't_forest_colossus', collectionId: 'col_ancient_guardian', rarity: 'Legendary', theme: 'Carved Basalt', visualEffect: 'Earthquake ripples', isUnlocked: false }
    ]
  },
  {
    id: 'col_crystal_sovereign',
    name: 'Crystal Sovereign',
    type: 'permanent',
    visualTheme: 'Transparent crystal and refracted light',
    description: 'Harmonic quartz bastions splitting sunlight into kaleidoscopic defense beams.',
    completionRewardBadge: 'badge_prism_master',
    completionTitle: 'Prismatic Sovereign',
    completionPortraitFrame: 'frame_refracted_quartz',
    completionShowcaseBg: 'bg_crystal_cavern.png',
    skins: [
      { id: 'skin_cs_thunder', name: 'Prismatic Thunder Obelisk', towerId: 't_thunder_spire', collectionId: 'col_crystal_sovereign', rarity: 'Epic', theme: 'Rainbow Quartz', visualEffect: 'Refracted beam trails', isUnlocked: false },
      { id: 'skin_cs_glacial', name: 'Diamond Glacial Spire', towerId: 't_glacial_ballista', collectionId: 'col_crystal_sovereign', rarity: 'Legendary', theme: 'Diamond Shard', visualEffect: 'Crystal frost particles', isUnlocked: false }
    ]
  },
  {
    id: 'col_dragonforged',
    name: 'Dragonforged',
    type: 'permanent',
    visualTheme: 'Scales, embers and forged metal',
    description: 'Armored fortifications tempered directly in dragon flame and plated in obsidian scales.',
    completionRewardBadge: 'badge_dragon_tamer',
    completionTitle: 'Dragonforged Warlord',
    completionPortraitFrame: 'frame_obsidian_drake',
    completionShowcaseBg: 'bg_dragon_volcano.png',
    skins: [
      { id: 'skin_df_harpoon', name: 'Wyrmhunter Celestial Harpoon', towerId: 't_celestial_harpoon', collectionId: 'col_dragonforged', rarity: 'Mythic', theme: 'Black Drake Scale', visualEffect: 'Trailing flame wake', isUnlocked: false }
    ]
  },
  {
    id: 'col_celestial_dominion',
    name: 'Celestial Dominion',
    type: 'permanent',
    visualTheme: 'Stars, cosmic effects and silver',
    description: 'Astral bastions aligned with cosmic constellations.',
    completionRewardBadge: 'badge_starborn',
    completionTitle: 'Starlight Commander',
    completionPortraitFrame: 'frame_astral_orbit',
    completionShowcaseBg: 'bg_celestial_firmament.png',
    skins: [
      { id: 'skin_cd_horizon', name: 'Starfall Horizon Beacon', towerId: 't_horizon_beacon', collectionId: 'col_celestial_dominion', rarity: 'Legendary', theme: 'Cosmic Silver', visualEffect: 'Miniature rotating galaxy', isUnlocked: false }
    ]
  },
  {
    id: 'col_verdant_spirit',
    name: 'Verdant Spirit',
    type: 'permanent',
    visualTheme: 'Living wood, leaves and natural magic',
    description: 'Biophilic defensive shrines flourishing with enchanted vegetation.',
    completionRewardBadge: 'badge_verdant_druid',
    completionTitle: 'Speaker of the Canopy',
    completionPortraitFrame: 'frame_emerald_vines',
    completionShowcaseBg: 'bg_deep_canopy.png',
    skins: [
      { id: 'skin_vs_archer', name: 'Canopy Thornwatch Archer', towerId: 't_thornwatch_archer', collectionId: 'col_verdant_spirit', rarity: 'Rare', theme: 'Living Willow', visualEffect: 'Swirling green pollen', isUnlocked: false }
    ]
  },
  {
    id: 'col_abyssal_monarch',
    name: 'Abyssal Monarch',
    type: 'permanent',
    visualTheme: 'Deep ocean colors and glowing coral',
    description: 'Submerged fortresses adorned with luminescent deep sea anemones.',
    completionRewardBadge: 'badge_abyss_diver',
    completionTitle: 'Lord of the Trenches',
    completionPortraitFrame: 'frame_biolum_coral',
    completionShowcaseBg: 'bg_sunken_trench.png',
    skins: [
      { id: 'skin_am_sentinel', name: 'Tidehunter Emerald Sentinel', towerId: 't_emerald_sentinel', collectionId: 'col_abyssal_monarch', rarity: 'Epic', theme: 'Deep Aquamarine', visualEffect: 'Underwater bubble trails', isUnlocked: false }
    ]
  },
  {
    id: 'col_iron_legion',
    name: 'Iron Legion',
    type: 'permanent',
    visualTheme: 'Industrial metal and mechanical detail',
    description: 'Riveted steel plating and steam vents from the heart of the Iron Wastes.',
    completionRewardBadge: 'badge_iron_engineer',
    completionTitle: 'Master Machinist',
    completionPortraitFrame: 'frame_gear_casing',
    completionShowcaseBg: 'bg_industrial_foundry.png',
    skins: [
      { id: 'skin_il_railgun', name: 'Heavy Siege Railgun', towerId: 't_railgun_bastion', collectionId: 'col_iron_legion', rarity: 'Legendary', theme: 'Gunmetal Gray', visualEffect: 'Steam vent bursts', isUnlocked: false }
    ]
  },
  {
    id: 'col_frostbound_legacy',
    name: 'Frostbound Legacy',
    type: 'permanent',
    visualTheme: 'Ice, snow and frozen crystals',
    description: 'Pillars forged from eternal ice that never melts under desert sun.',
    completionRewardBadge: 'badge_frost_warden',
    completionTitle: 'Warden of the Zero Realm',
    completionPortraitFrame: 'frame_glacial_icicle',
    completionShowcaseBg: 'bg_frostfall_tundra.png',
    skins: [
      { id: 'skin_fl_nova', name: 'Blizzard Frost Nova Spire', towerId: 't_frost_nova_tower', collectionId: 'col_frostbound_legacy', rarity: 'Epic', theme: 'Permafrost Blue', visualEffect: 'Ground freeze ring', isUnlocked: false }
    ]
  },
  {
    id: 'col_shadow_covenant',
    name: 'Shadow Covenant',
    type: 'permanent',
    visualTheme: 'Dark architecture and spectral effects',
    description: 'Nocturnal obelisks drawing energy from the void beyond reality.',
    completionRewardBadge: 'badge_shadow_adept',
    completionTitle: 'Disciple of the Veil',
    completionPortraitFrame: 'frame_spectral_smoke',
    completionShowcaseBg: 'bg_void_rift.png',
    skins: [
      { id: 'skin_sc_lantern', name: 'Abyssal Phantom Lantern', towerId: 't_phantom_lantern', collectionId: 'col_shadow_covenant', rarity: 'Legendary', theme: 'Obsidian & Purple Smoke', visualEffect: 'Ghostly apparition aura', isUnlocked: false }
    ]
  },
  {
    id: 'col_sunfire_dynasty',
    name: 'Sunfire Dynasty',
    type: 'permanent',
    visualTheme: 'Solar gold and blazing ornament',
    description: 'Solar disc emplacements burning with the relentless light of desert suns.',
    completionRewardBadge: 'badge_solar_champion',
    completionTitle: 'Hierophant of the Sun',
    completionPortraitFrame: 'frame_solar_flare',
    completionShowcaseBg: 'bg_avarra_pyramids.png',
    skins: [
      { id: 'skin_sd_ballista', name: 'Ra\'s Wrath Solar Ballista', towerId: 't_solar_ballista', collectionId: 'col_sunfire_dynasty', rarity: 'Legendary', theme: 'Pure Sunstone', visualEffect: 'Blinding lens reflection', isUnlocked: false }
    ]
  },
  {
    id: 'col_dreamweaver',
    name: 'Dreamweaver',
    type: 'permanent',
    visualTheme: 'Illusions, soft lights and dreamlike effects',
    description: 'Phantasmal spires weaving waking reality into kaleidoscope mirages.',
    completionRewardBadge: 'badge_lucid_master',
    completionTitle: 'Architect of Somnium',
    completionPortraitFrame: 'frame_dream_nebula',
    completionShowcaseBg: 'bg_dream_nebula.png',
    skins: [
      { id: 'skin_dw_crown', name: 'Sovereign Sleepless Crown', towerId: 't_the_sleepless_crown', collectionId: 'col_dreamweaver', rarity: 'Mythic', theme: 'Ethereal Violet', visualEffect: 'Floating levitating crown', isUnlocked: false }
    ]
  }
];

// --- 14 EVENT-EXCLUSIVE COLLECTIONS ---
export const EVENT_EXCLUSIVE_COLLECTIONS_VI: TowerSkinCollectionDefinition[] = [
  { id: 'evt_cursed_citadel', name: 'Cursed Citadel', type: 'event_exclusive', visualTheme: 'Haunted towers and spectral flames', description: 'Halloween Madness seasonal exclusive.', completionRewardBadge: 'badge_halloween_2026', completionTitle: 'Dread Citadel Lord', completionPortraitFrame: 'frame_pumpkin_iron', completionShowcaseBg: 'bg_halloween_crypt.png', skins: [] },
  { id: 'evt_frost_monarch', name: 'Frost Monarch', type: 'event_exclusive', visualTheme: 'Ice, snow and frozen ornament', description: 'Winterfall Festival exclusive.', completionRewardBadge: 'badge_winter_2026', completionTitle: 'Winter Sovereign', completionPortraitFrame: 'frame_winter_aurora', completionShowcaseBg: 'bg_winter_citadel.png', skins: [] },
  { id: 'evt_dragon_emperor', name: 'Dragon Emperor', type: 'event_exclusive', visualTheme: 'Dragon scales and ancient fire', description: 'Dragon Sovereign Week exclusive.', completionRewardBadge: 'badge_drake_week', completionTitle: 'Emperor of the Ash', completionPortraitFrame: 'frame_drake_jaw', completionShowcaseBg: 'bg_dragon_nest.png', skins: [] },
  { id: 'evt_blooming_eternity', name: 'Blooming Eternity', type: 'event_exclusive', visualTheme: 'Flowers and living vines', description: 'Spring Awakening festival exclusive.', completionRewardBadge: 'badge_spring_bloom', completionTitle: 'Bloom Champion', completionPortraitFrame: 'frame_cherry_blossom', completionShowcaseBg: 'bg_spring_grove.png', skins: [] },
  { id: 'evt_drowned_royalty', name: 'Drowned Royalty', type: 'event_exclusive', visualTheme: 'Oceanic armor and deep-sea effects', description: 'Abyssal Tide Festival exclusive.', completionRewardBadge: 'badge_abyss_tide', completionTitle: 'Lord of Deep Waters', completionPortraitFrame: 'frame_trench_pearl', completionShowcaseBg: 'bg_ocean_sanctum.png', skins: [] },
  { id: 'evt_clockwork_overlord', name: 'Clockwork Overlord', type: 'event_exclusive', visualTheme: 'Animated gears and metal plating', description: 'Mechanical Awakening festival exclusive.', completionRewardBadge: 'badge_clockwork_king', completionTitle: 'Prime Automaton', completionPortraitFrame: 'frame_brass_escapement', completionShowcaseBg: 'bg_clockwork_realm.png', skins: [] },
  { id: 'evt_starborn_dynasty', name: 'Starborn Dynasty', type: 'event_exclusive', visualTheme: 'Constellations and cosmic effects', description: 'Astral Celebration festival exclusive.', completionRewardBadge: 'badge_astral_star', completionTitle: 'Cosmic Heir', completionPortraitFrame: 'frame_zodiac_disc', completionShowcaseBg: 'bg_starlight_spire.png', skins: [] },
  { id: 'evt_first_kingdom', name: 'First Kingdom', type: 'event_exclusive', visualTheme: 'Classic legendary architecture', description: 'Anniversary of Eternia exclusive.', completionRewardBadge: 'badge_anniversary_first', completionTitle: 'Eternia Patriarch', completionPortraitFrame: 'frame_eternal_bastion', completionShowcaseBg: 'bg_capital_bastion.png', skins: [] },
  { id: 'evt_solar_eclipse', name: 'Solar Eclipse', type: 'event_exclusive', visualTheme: 'Black-gold and celestial effects', description: 'Eclipse Event exclusive.', completionRewardBadge: 'badge_solar_corona', completionTitle: 'Corona Lord', completionPortraitFrame: 'frame_black_sun', completionShowcaseBg: 'bg_eclipse_dusk.png', skins: [] },
  { id: 'evt_prism_monarch', name: 'Prism Monarch', type: 'event_exclusive', visualTheme: 'Rainbow refraction and crystal', description: 'Crystalheart Festival exclusive.', completionRewardBadge: 'badge_prism_heart', completionTitle: 'Refractor of Worlds', completionPortraitFrame: 'frame_rainbow_crystal', completionShowcaseBg: 'bg_prism_palace.png', skins: [] },
  { id: 'evt_pharaohs_legacy', name: 'Pharaoh\'s Legacy', type: 'event_exclusive', visualTheme: 'Ancient desert royal ornament', description: 'Desert Ascension event exclusive.', completionRewardBadge: 'badge_pharaoh_ankh', completionTitle: 'Sovereign of the Oasis', completionPortraitFrame: 'frame_winged_sun', completionShowcaseBg: 'bg_desert_tomb.png', skins: [] },
  { id: 'evt_storm_emperor', name: 'Storm Emperor', type: 'event_exclusive', visualTheme: 'Lightning and wind effects', description: 'Skyreach Celebration exclusive.', completionRewardBadge: 'badge_storm_crown', completionTitle: 'Thunder Overlord', completionPortraitFrame: 'frame_lightning_arc', completionShowcaseBg: 'bg_storm_apex.png', skins: [] },
  { id: 'evt_worldtree_col', name: 'Worldtree Collection', type: 'event_exclusive', visualTheme: 'Glowing foliage and living roots', description: 'Verdant Bloom Event exclusive.', completionRewardBadge: 'badge_worldtree_elder', completionTitle: 'Heart of the Forest', completionPortraitFrame: 'frame_ancient_bark', completionShowcaseBg: 'bg_heart_of_worldtree.png', skins: [] },
  { id: 'evt_reverie_col', name: 'Reverie Collection', type: 'event_exclusive', visualTheme: 'Illusion and colorful dream effects', description: 'Dreamer\'s Carnival event exclusive.', completionRewardBadge: 'badge_carnival_mask', completionTitle: 'Master of Illusions', completionPortraitFrame: 'frame_jester_dream', completionShowcaseBg: 'bg_carnival_tents.png', skins: [] }
];

// --- 8 COSMETIC LOADOUT PRESETS ---
export const COSMETIC_LOADOUT_PRESETS_VI: CosmeticLoadoutPreset[] = [
  { id: 'preset_royal', name: 'Royal Kingdom', assignedSkins: {}, projectileEffectTheme: 'Golden Light Trails', victoryAnimation: 'Salute of the Royal Guard', towerPlacementEffect: 'Golden Crest Bloom' },
  { id: 'preset_dark_fantasy', name: 'Dark Fantasy', assignedSkins: {}, projectileEffectTheme: 'Obsidian Smoke', victoryAnimation: 'Grim Reapers Bow', towerPlacementEffect: 'Shadow Rift Eruption' },
  { id: 'preset_celestial', name: 'Celestial', assignedSkins: {}, projectileEffectTheme: 'Starlight Comets', victoryAnimation: 'Ascension of Constellations', towerPlacementEffect: 'Supernova Burst' },
  { id: 'preset_dragonforged', name: 'Dragonforged', assignedSkins: {}, projectileEffectTheme: 'Molten Dragon Fire', victoryAnimation: 'Dragon Roar of Victory', towerPlacementEffect: 'Volcanic Caldera' },
  { id: 'preset_winterfall', name: 'Winterfall', assignedSkins: {}, projectileEffectTheme: 'Frost Darts', victoryAnimation: 'Glacial Crown Freeze', towerPlacementEffect: 'Snowflake Shockwave' },
  { id: 'preset_halloween', name: 'Halloween', assignedSkins: {}, projectileEffectTheme: 'Ghostly Skulls', victoryAnimation: 'Cackling Phantom Flight', towerPlacementEffect: 'Pumpkin Patch Pop' },
  { id: 'preset_mechanical', name: 'Mechanical', assignedSkins: {}, projectileEffectTheme: 'Spurting Steam & Rivets', victoryAnimation: 'March of the Automatons', towerPlacementEffect: 'Hydraulic Piston Slam' },
  { id: 'preset_custom', name: 'Personal Custom', assignedSkins: {}, projectileEffectTheme: 'Prismatic Sparkles', victoryAnimation: 'Personal Triumphant Banner', towerPlacementEffect: 'Bifrost Flash' }
];

export function getAllSkinCollectionsCount(): { permanent: number; event: number; total: number } {
  return {
    permanent: PERMANENT_COLLECTIONS_VI.length,
    event: EVENT_EXCLUSIVE_COLLECTIONS_VI.length,
    total: PERMANENT_COLLECTIONS_VI.length + EVENT_EXCLUSIVE_COLLECTIONS_VI.length
  };
}
