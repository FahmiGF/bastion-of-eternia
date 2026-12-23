import { HeroCosmeticSlot, HeroEquipmentItem, Rarity } from '../types/game';

export interface CosmeticItemDefinition {
  id: string;
  name: string;
  slot: HeroCosmeticSlot;
  icon: string;
  rarity: Rarity;
  description: string;
  previewColor: string;
}

export const HERO_COSMETICS_CATALOG: CosmeticItemDefinition[] = [
  // Outfits
  { id: 'outfit_royal_tunic', name: 'Royal Tunic of the Sun', slot: 'outfit', icon: '👘', rarity: 'common', description: 'Gilded ceremonial garments of the royal court.', previewColor: '#eab308' },
  { id: 'outfit_shadow_shroud', name: 'Eclipse Shadow Shroud', slot: 'outfit', icon: '🥷', rarity: 'rare', description: 'Woven from moonlight and velvet darkness.', previewColor: '#6366f1' },
  { id: 'outfit_infernal_trench', name: 'Hellfire Battle Trench', slot: 'outfit', icon: '🧥', rarity: 'epic', description: 'Reinforced leather scorched by brimstone.', previewColor: '#ef4444' },
  { id: 'outfit_celestial_vestments', name: 'Archon Holy Vestments', slot: 'outfit', icon: '✨', rarity: 'mythic', description: 'Woven with divine starlight and celestial silk.', previewColor: '#facc15' },

  // Headgear
  { id: 'head_golden_circlet', name: 'Crown of the Dawn', slot: 'headgear', icon: '👑', rarity: 'common', description: 'A polished brass circlet worn by commanders.', previewColor: '#eab308' },
  { id: 'head_shadow_mask', name: 'Visage of the Night', slot: 'headgear', icon: '🎭', rarity: 'rare', description: 'Conceals identity beneath impenetrable shadow.', previewColor: '#475569' },
  { id: 'head_dragon_horns', name: 'Crimson Dragon Horns', slot: 'headgear', icon: '🐉', rarity: 'epic', description: 'Draconic battle horns radiating heat.', previewColor: '#dc2626' },
  { id: 'head_halo_of_light', name: 'Luminous Seraph Halo', slot: 'headgear', icon: '😇', rarity: 'legendary', description: 'A floating ring of pure divine energy.', previewColor: '#fde047' },

  // Weapon Skins
  { id: 'weap_solar_blade', name: 'Dawnforged Broadsword', slot: 'weaponSkin', icon: '⚔️', rarity: 'common', description: 'Golden pommel and blade that shines in battle.', previewColor: '#f59e0b' },
  { id: 'weap_frost_rapier', name: 'Glacial Ice Needle', slot: 'weaponSkin', icon: '🗡️', rarity: 'rare', description: 'Carved from unbreakable blue glacier ice.', previewColor: '#38bdf8' },
  { id: 'weap_storm_hammer', name: 'Thunder God Warhammer', slot: 'weaponSkin', icon: '🔨', rarity: 'epic', description: 'Crackling with blue electrical discharges.', previewColor: '#0284c7' },
  { id: 'weap_abyssal_reaper', name: 'Nether Greatscythe', slot: 'weaponSkin', icon: '🪓', rarity: 'mythic', description: 'Reaps the air with purple void ripples.', previewColor: '#9333ea' },

  // Capes
  { id: 'cape_royal_velvet', name: 'Regal Velvet Cloak', slot: 'cape', icon: '🧣', rarity: 'common', description: 'Crimson velvet cape with gold filigree.', previewColor: '#dc2626' },
  { id: 'cape_phantom_veil', name: 'Phantom Cloak', slot: 'cape', icon: '🦹', rarity: 'rare', description: 'Flows like smoke in the wind.', previewColor: '#334155' },
  { id: 'cape_starfall_mantle', name: 'Starfall Mantle', slot: 'cape', icon: '🌌', rarity: 'legendary', description: 'Embroidered with live moving constellations.', previewColor: '#6366f1' },

  // Armor Colors
  { id: 'color_obsidian_black', name: 'Obsidian Matte Dye', slot: 'armorColor', icon: '⬛', rarity: 'common', description: 'Sleek dark finish for plates and mail.', previewColor: '#18181b' },
  { id: 'color_pearl_white', name: 'Pearl Luminescence', slot: 'armorColor', icon: '⚪', rarity: 'rare', description: 'Pristine pearl lacquer that glimmers in sun.', previewColor: '#f8fafc' },
  { id: 'color_dragon_crimson', name: 'Dragon Blood Crimson', slot: 'armorColor', icon: '🔴', rarity: 'epic', description: 'Fierce crimson enamel that never fades.', previewColor: '#b91c1c' },

  // Hair Styles
  { id: 'hair_noble_braid', name: 'Noble Golden Braid', slot: 'hairStyle', icon: '💇', rarity: 'common', description: 'Traditional warrior braid of the citadel.', previewColor: '#eab308' },
  { id: 'hair_wild_mane', name: 'Wild Chieftain Mane', slot: 'hairStyle', icon: '🦁', rarity: 'rare', description: 'Untamed flowing hair of the northern clans.', previewColor: '#78716c' },
  { id: 'hair_silver_cascade', name: 'Silver Moon Cascade', slot: 'hairStyle', icon: '✨', rarity: 'epic', description: 'Silvery locks that gleam in moonlight.', previewColor: '#e2e8f0' },

  // Accessories
  { id: 'acc_honor_badge', name: 'Medal of the Grand Legion', slot: 'accessories', icon: '🏅', rarity: 'common', description: 'Awarded for exceptional bravery in campaign.', previewColor: '#f59e0b' },
  { id: 'acc_arcane_tome', name: 'Levitating Grimoire', slot: 'accessories', icon: '📖', rarity: 'epic', description: 'An ancient tome floating faithfully alongside the hero.', previewColor: '#a855f7' },

  // Auras
  { id: 'aura_solar_flare', name: 'Radiant Solar Flares', slot: 'auraEffect', icon: '☀️', rarity: 'rare', description: 'Golden embers drift continually from the hero.', previewColor: '#fbbf24' },
  { id: 'aura_frost_mist', name: 'Sub-Zero Vapor', slot: 'auraEffect', icon: '❄️', rarity: 'epic', description: 'Freezing mist carpets the ground around your footsteps.', previewColor: '#38bdf8' },
  { id: 'aura_celestial_nebula', name: 'Cosmic Star Halo', slot: 'auraEffect', icon: '🌌', rarity: 'mythic', description: 'Orbiting planets and cosmic stardust revolve around you.', previewColor: '#c084fc' },

  // Victory Poses
  { id: 'pose_triumphant_sword', name: 'Sword of Victory Raised', slot: 'victoryPose', icon: '🤺', rarity: 'rare', description: 'Raises weapon high in triumph upon stage victory.', previewColor: '#f59e0b' },
  { id: 'pose_stoic_guardian', name: 'Stoic Bastion Stance', slot: 'victoryPose', icon: '🛡️', rarity: 'epic', description: 'Plants shield into the soil, calmly surveying the realm.', previewColor: '#3b82f6' },

  // Idle Animations
  { id: 'anim_blade_sharpen', name: 'Whetstone Flourish', slot: 'idleAnim', icon: '🔪', rarity: 'rare', description: 'Hero casually sharpens blade when idle.', previewColor: '#94a3b8' },
  { id: 'anim_mana_levitation', name: 'Arcane Levitation', slot: 'idleAnim', icon: '🧘', rarity: 'epic', description: 'Hero hovers 6 inches above ground while meditating.', previewColor: '#a855f7' },

  // Portrait Icons
  { id: 'port_golden_sovereign', name: 'Golden Sovereign Portrait', slot: 'portraitIcon', icon: '👑', rarity: 'rare', description: 'Ornate gold frame and illuminated portrait border.', previewColor: '#fbbf24' },
  { id: 'port_void_lord', name: 'Abyssal Overlord Border', slot: 'portraitIcon', icon: '👿', rarity: 'legendary', description: 'Dark smoking portal icon frame.', previewColor: '#7c3aed' },

  // Voice Packs
  { id: 'voice_royal_marshal', name: 'Voice of the Sovereign Commander', slot: 'voicePack', icon: '🗣️', rarity: 'rare', description: 'Commanding authoritative voice lines for abilities.', previewColor: '#eab308' },
  { id: 'voice_shadow_whisper', name: 'Voice of the Eclipse Phantom', slot: 'voicePack', icon: '🎙️', rarity: 'epic', description: 'Chilling whispering voice lines echoing through shadows.', previewColor: '#6366f1' },
];

// Complete 10-slot Hero Equipment Items
export const EXPANDED_HERO_EQUIPMENT: HeroEquipmentItem[] = [
  // 1. Weapon
  { id: 'eq_sunblade_excalibur', name: 'Sunblade of Excalibur', slot: 'weapon', rarity: 'mythic', icon: '⚔️', description: 'Legendary holy broadsword.', statBoosts: { damage: 85, critChance: 0.15, range: 25 } },
  { id: 'eq_void_scythe', name: 'Scythe of the Harvester', slot: 'weapon', rarity: 'legendary', icon: '🪓', description: 'Drains enemy vitality on hit.', statBoosts: { damage: 70, critChance: 0.2 } },

  // 2. Armor
  { id: 'eq_aegis_cuirass', name: 'Aegis Cuirass of Fortitude', slot: 'armor', rarity: 'legendary', icon: '🥋', description: 'Heavy battle plate forged in dragonfire.', statBoosts: { hp: 1200, armor: 35 } },
  { id: 'eq_celestial_mail', name: 'Celestial Chainmail', slot: 'armor', rarity: 'mythic', icon: '🎽', description: 'Lightweight chainmail blessed by seraphs.', statBoosts: { hp: 1500, armor: 40, abilityCooldownReduction: 0.15 } },

  // 3. Helmet
  { id: 'eq_crown_valiance', name: 'Crown of High Valiance', slot: 'helmet', rarity: 'epic', icon: '👑', description: 'Inspires adjacent forces.', statBoosts: { hp: 600, range: 20, auraBoost: 0.25 } },
  { id: 'eq_dragon_helm', name: 'Visor of the Red Dragon', slot: 'helmet', rarity: 'legendary', icon: '🐲', description: 'Immunity to burn and fears creeps.', statBoosts: { hp: 800, damage: 30 } },

  // 4. Gloves
  { id: 'eq_gauntlets_might', name: 'Adamantine War Gauntlets', slot: 'gloves', rarity: 'epic', icon: '🧤', description: 'Multiplies kinetic strike impact.', statBoosts: { damage: 45, attackSpeed: 0.25 } },
  { id: 'eq_grips_of_wind', name: 'Grips of the Swift Gale', slot: 'gloves', rarity: 'rare', icon: '🥊', description: 'Light gloves allowing blinding attacks.', statBoosts: { attackSpeed: 0.35, moveSpeed: 20 } },

  // 5. Boots
  { id: 'eq_boots_of_hermes', name: 'Winged Greaves of Hermes', slot: 'boots', rarity: 'mythic', icon: '👢', description: 'Allows instantaneous movement across track.', statBoosts: { moveSpeed: 45, abilityCooldownReduction: 0.1 } },
  { id: 'eq_ironclad_treads', name: 'Ironclad Stomp Greaves', slot: 'boots', rarity: 'epic', icon: '🥾', description: 'Heavy boots that crush the earth.', statBoosts: { hp: 500, armor: 15, moveSpeed: 15 } },

  // 6. Amulet
  { id: 'eq_amulet_of_eternity', name: 'Amulet of Eternal Dawn', slot: 'amulet', rarity: 'mythic', icon: '📿', description: 'Greatly boosts aura radius and ability power.', statBoosts: { damage: 40, auraBoost: 0.35, abilityCooldownReduction: 0.2 } },
  { id: 'eq_pendant_of_frost', name: 'Glacial Tear Pendant', slot: 'amulet', rarity: 'rare', icon: '💎', description: 'Infuses attacks with slowing frost.', statBoosts: { damage: 25, range: 15 } },

  // 7. Ring
  { id: 'eq_ring_of_kings', name: 'Royal Signet Ring', slot: 'ring', rarity: 'legendary', icon: '💍', description: 'Decreases all ability cooldowns by 15%.', statBoosts: { abilityCooldownReduction: 0.15, critChance: 0.1 } },
  { id: 'eq_band_of_shadows', name: 'Shadow Band of Evasion', slot: 'ring', rarity: 'epic', icon: '🖤', description: 'Increases critical strike chance.', statBoosts: { critChance: 0.2, damage: 30 } },

  // 8. Relic
  { id: 'eq_relic_phoenix_heart', name: 'Heart of the Immortal Phoenix', slot: 'relic', rarity: 'mythic', icon: '🔥', description: 'Restores full health upon lethal damage once per match.', statBoosts: { hp: 1000, damage: 50 } },
  { id: 'eq_relic_world_tree', name: 'Seed of the World Tree', slot: 'relic', rarity: 'legendary', icon: '🌱', description: 'Regenerates hero and castle lives.', statBoosts: { hp: 800, auraBoost: 0.3 } },

  // 9. Artifact
  { id: 'eq_art_astral_compass', name: 'Astral Navigator Compass', slot: 'artifact', rarity: 'legendary', icon: '🧭', description: 'Reveals all stealthed monsters on screen.', statBoosts: { range: 40, abilityCooldownReduction: 0.1 } },
  { id: 'eq_art_timepiece', name: 'Chronos Pocket Chronometer', slot: 'artifact', rarity: 'mythic', icon: '⏱️', description: 'Overclocks hero attack speed by 40%.', statBoosts: { attackSpeed: 0.4, moveSpeed: 25 } },

  // 10. Accessory
  { id: 'eq_acc_war_banner', name: 'Lionheart Battle Standard', slot: 'accessory', icon: '🚩', rarity: 'epic', description: 'Planting this standard grants nearby towers +20% damage.', statBoosts: { damage: 35, auraBoost: 0.25 } },
  { id: 'eq_acc_horn_of_gondor', name: 'Horn of the Valorous Host', slot: 'accessory', icon: '📯', rarity: 'legendary', description: 'Calls allied reinforcements to aid.', statBoosts: { hp: 600, attackSpeed: 0.2 } },
];
