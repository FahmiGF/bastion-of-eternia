/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VI
 * Data: Account Level Expansion — Eternia Ascension
 * 
 * Account Level Cap increased from 150 to 500!
 * Plus 10 Prestige Tiers: Eternal Ascension I through X.
 * Multi-Hero deployment slots expanded up to 20 slots!
 */

export interface AccountRankTier {
  minLevel: number;
  maxLevel: number;
  title: string;
  badge: string;
  heroSlotsUnlocked: number;
  formationSlotsUnlocked: number;
  bonusBlueprintTokens: number;
}

export const ACCOUNT_RANK_TIERS_VI: AccountRankTier[] = [
  { minLevel: 1, maxLevel: 50, title: 'Kingdom Initiate', badge: 'badge_rank_1', heroSlotsUnlocked: 3, formationSlotsUnlocked: 3, bonusBlueprintTokens: 100 },
  { minLevel: 51, maxLevel: 100, title: 'Royal Defender', badge: 'badge_rank_2', heroSlotsUnlocked: 6, formationSlotsUnlocked: 5, bonusBlueprintTokens: 250 },
  { minLevel: 101, maxLevel: 150, title: 'Eternal Guardian', badge: 'badge_rank_3', heroSlotsUnlocked: 10, formationSlotsUnlocked: 8, bonusBlueprintTokens: 500 },
  { minLevel: 151, maxLevel: 200, title: 'World Conqueror', badge: 'badge_rank_4', heroSlotsUnlocked: 12, formationSlotsUnlocked: 10, bonusBlueprintTokens: 800 },
  { minLevel: 201, maxLevel: 250, title: 'Celestial Commander', badge: 'badge_rank_5', heroSlotsUnlocked: 14, formationSlotsUnlocked: 12, bonusBlueprintTokens: 1200 },
  { minLevel: 251, maxLevel: 300, title: 'Legendary Sovereign', badge: 'badge_rank_6', heroSlotsUnlocked: 16, formationSlotsUnlocked: 14, bonusBlueprintTokens: 1600 },
  { minLevel: 301, maxLevel: 350, title: 'Ancient Ascendant', badge: 'badge_rank_7', heroSlotsUnlocked: 17, formationSlotsUnlocked: 16, bonusBlueprintTokens: 2000 },
  { minLevel: 351, maxLevel: 400, title: 'Eternal Monarch', badge: 'badge_rank_8', heroSlotsUnlocked: 18, formationSlotsUnlocked: 18, bonusBlueprintTokens: 2500 },
  { minLevel: 401, maxLevel: 450, title: 'Transcendent Guardian', badge: 'badge_rank_9', heroSlotsUnlocked: 19, formationSlotsUnlocked: 19, bonusBlueprintTokens: 3200 },
  { minLevel: 451, maxLevel: 500, title: 'Eternia\'s First Sovereign', badge: 'badge_rank_10', heroSlotsUnlocked: 20, formationSlotsUnlocked: 20, bonusBlueprintTokens: 5000 }
];

export interface PrestigeAscensionTier {
  tier: number; // 1 to 10
  name: string;
  prestigeTitle: string;
  profileBorder: string;
  requiredExpAtCap: number;
  bonusCosmeticsReward: string;
}

export const PRESTIGE_ASCENSIONS_VI: PrestigeAscensionTier[] = [
  { tier: 1, name: 'Ascension I: Awakening', prestigeTitle: 'Ascendant I - Seeker of the Cosmos', profileBorder: 'border_ascension_1', requiredExpAtCap: 100000, bonusCosmeticsReward: 'Cosmic Wing Cloak' },
  { tier: 2, name: 'Ascension II: Radiance', prestigeTitle: 'Ascendant II - Radiant Sovereign', profileBorder: 'border_ascension_2', requiredExpAtCap: 250000, bonusCosmeticsReward: 'Solar Crown of Light' },
  { tier: 3, name: 'Ascension III: Eclipse', prestigeTitle: 'Ascendant III - Weaver of Shadows', profileBorder: 'border_ascension_3', requiredExpAtCap: 450000, bonusCosmeticsReward: 'Voidwalker Footsteps' },
  { tier: 4, name: 'Ascension IV: Nebula', prestigeTitle: 'Ascendant IV - Nebula Walker', profileBorder: 'border_ascension_4', requiredExpAtCap: 700000, bonusCosmeticsReward: 'Stardust Orbit' },
  { tier: 5, name: 'Ascension V: Supernova', prestigeTitle: 'Ascendant V - Star Render', profileBorder: 'border_ascension_5', requiredExpAtCap: 1000000, bonusCosmeticsReward: 'Supernova Halo' },
  { tier: 6, name: 'Ascension VI: Singularity', prestigeTitle: 'Ascendant VI - Gravity Master', profileBorder: 'border_ascension_6', requiredExpAtCap: 1400000, bonusCosmeticsReward: 'Graviton Sigil' },
  { tier: 7, name: 'Ascension VII: Chronos', prestigeTitle: 'Ascendant VII - Lord of Timelines', profileBorder: 'border_ascension_7', requiredExpAtCap: 1900000, bonusCosmeticsReward: 'Hourglass of the Void' },
  { tier: 8, name: 'Ascension VIII: Primordial', prestigeTitle: 'Ascendant VIII - Titan of Genesis', profileBorder: 'border_ascension_8', requiredExpAtCap: 2500000, bonusCosmeticsReward: 'Genesis Plate Armor' },
  { tier: 9, name: 'Ascension IX: Omniscience', prestigeTitle: 'Ascendant IX - Eye of Eternity', profileBorder: 'border_ascension_9', requiredExpAtCap: 3200000, bonusCosmeticsReward: 'Crown of All-Sight' },
  { tier: 10, name: 'Ascension X: The Eternal One', prestigeTitle: 'The Eternal Sovereign of All Realms', profileBorder: 'border_ascension_10', requiredExpAtCap: 5000000, bonusCosmeticsReward: 'Throne of Infinite Realities' }
];

export class AccountProgressionEngineVI {
  public static calculateExpForLevel(level: number): number {
    if (level <= 1) return 0;
    // Scalable formula: 120 * L + 25 * L^1.6
    return Math.floor(120 * level + 25 * Math.pow(level, 1.6));
  }

  public static getRankTierForLevel(level: number): AccountRankTier {
    const clampedLevel = Math.max(1, Math.min(500, level));
    const tier = ACCOUNT_RANK_TIERS_VI.find(t => clampedLevel >= t.minLevel && clampedLevel <= t.maxLevel);
    return tier || ACCOUNT_RANK_TIERS_VI[ACCOUNT_RANK_TIERS_VI.length - 1];
  }

  public static getHeroDeploymentSlots(level: number): number {
    return this.getRankTierForLevel(level).heroSlotsUnlocked;
  }

  public static getFormationSlots(level: number): number {
    return this.getRankTierForLevel(level).formationSlotsUnlocked;
  }
}
