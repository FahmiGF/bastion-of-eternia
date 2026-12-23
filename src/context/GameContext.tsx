import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  UserProfile,
  Rarity,
  Faction,
  FormationType,
  AFKAutomationSettings,
  AFKBattleReport,
  FormationPreset,
  HeroCosmeticsConfig,
  TowerSpecializationBranch,
  CustomMapDefinition,
  GameSettingsConfig,
  UserCurrencies,
} from '../types/game';
import { TOWERS_DATA } from '../data/towers';
import { HEROES_DATA } from '../data/heroes';
import { GACHA_BANNERS, rollGacha, DUPLICATE_SHARDS } from '../data/gacha';
import { TECH_TREE_NODES } from '../data/techTree';
import { ACHIEVEMENTS_DATA } from '../data/achievements';
import { FACTIONS_DATA } from '../data/factions';
import { SKINS_CATALOG } from '../data/skins';
import { FORMATION_PRESETS } from '../data/formationPresets';
import { DEFAULT_AFK_SETTINGS } from '../engine/AFKSimulator';
import { calculateAccountLevelFromExp, getUnlockedHeroSlotsForLevel, getUnlockedFormationSlotsForLevel } from '../data/accountProgression';
import { EterniaSentinel } from '../security/EterniaSentinel';
import { sound } from '../audio/SoundEngine';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'bastion_of_eternia_save_v3';
const LEGACY_STORAGE_KEY_V2 = 'bastion_of_eternia_save_v2';

export const DEFAULT_GAME_SETTINGS: GameSettingsConfig = {
  graphicsQuality: 'high',
  resolution: '1920x1080',
  targetFps: 60,
  masterVolume: 80,
  musicVolume: 70,
  sfxVolume: 85,
  voiceVolume: 80,
  ambientVolume: 65,
  screenShake: true,
  highContrastMode: false,
  colorBlindFilter: 'none',
  showDamageNumbers: true,
  showHealthBars: true,
  autoPauseOnFocusLost: true,
  subtitlesEnabled: true,
};

const INITIAL_PROFILE: UserProfile = {
  name: 'Commander of Eternia',
  title: 'Defender of the Realm',
  level: 1,
  xp: 0,
  avatar: '🛡️',
  currencies: {
    silver: 2000,
    gems: 3500,
    scrolls: 20,
    shards: {},
    honor: 300,
    tokens: 100,
    obsidianCore: 50,
    prismShards: 50,
    abyssalPearls: 50,
    gearTokens: 50,
    spiritFragments: 50,
    astralMedallions: 50,
    masterySeals: 50,
    heroInsignias: 50,
    crownTokens: 25,
  },
  inventory: {
    // Starters unlocked
    squire: { level: 1, star: 1, unlocked: true },
    archer: { level: 1, star: 1, unlocked: true },
    mage: { level: 1, star: 1, unlocked: true },
    catapult: { level: 1, star: 1, unlocked: true },
    bard: { level: 1, star: 1, unlocked: true },
    cleric: { level: 1, star: 1, unlocked: true },
    // Gacha recruits (locked initially)
    knight: { level: 1, star: 1, unlocked: false },
    paladin: { level: 1, star: 1, unlocked: false },
    champion: { level: 1, star: 1, unlocked: false },
    crossbowman: { level: 1, star: 1, unlocked: false },
    ranger_elf: { level: 1, star: 1, unlocked: false },
    elven_sniper: { level: 1, star: 1, unlocked: false },
    frost_witch: { level: 1, star: 1, unlocked: false },
    elf_druid: { level: 1, star: 1, unlocked: false },
    archmage: { level: 1, star: 1, unlocked: false },
    imp_caller: { level: 1, star: 1, unlocked: false },
    demon_warlock: { level: 1, star: 1, unlocked: false },
    demon_lord: { level: 1, star: 1, unlocked: false },
    ballista: { level: 1, star: 1, unlocked: false },
    alchemist: { level: 1, star: 1, unlocked: false },
    gold_merchant: { level: 1, star: 1, unlocked: false },
    dragon_tamer: { level: 1, star: 1, unlocked: false },
    // Expanded factions and races
    runic_golem: { level: 1, star: 1, unlocked: false },
    abyssal_harpooner: { level: 1, star: 1, unlocked: false },
    tide_caller: { level: 1, star: 1, unlocked: false },
    thunder_cannoneer: { level: 1, star: 1, unlocked: false },
    tempest_siren: { level: 1, star: 1, unlocked: false },
    // Exclusive Event Towers
    celestial_valkyrie: { level: 1, star: 1, unlocked: false },
    chronos_weaver: { level: 1, star: 1, unlocked: false },
  },
  loadout: {
    pve: ['squire', 'archer', 'mage', 'catapult', 'bard', 'cleric'],
    pvp: ['squire', 'archer', 'mage', 'catapult'],
    hero: 'lord_commander',
    formation: 'standard',
  },
  techTree: {},
  pvpMMR: 1000,
  pvpRank: 'Bronze',
  gachaPity: {
    standardPulls: 0,
    rateUpPulls: 0,
    epicPity: 0,
    guaranteedRateUp: false,
  },
  stats: {
    matchesPlayed: 0,
    victories: 0,
    pvpVictories: 0,
    wavesCleared: 0,
    enemiesDefeated: 0,
    abilitiesCast: 0,
    shattersTriggered: 0,
    totalGoldEarned: 0,
    totalSummonsDone: 0,
    electrocutesTriggered: 0,
  },
  claimedAchievements: [],
  campaignProgress: {},
  unlockedSkins: [],
  equippedSkins: {},
  // Expansion IV - AFK, Formations, Hero Progression & Accounts
  accountExp: 0,
  accountLevel: 1,
  heroDeploymentSlots: 1,
  unlockedFormationSlots: 1,
  formationPresets: FORMATION_PRESETS,
  activeFormationPresetId: 'preset_balanced_vanguard',
  heroesProgression: {},
  afkSettings: DEFAULT_AFK_SETTINGS,
  afkLastTimestamp: Date.now(),
  arcaneDust: 200,
  // Expansion V - Eternal Kingdoms, Masteries, Admin Center & Map Editor 2.0
  adminRole: 'owner',
  towerSpecializations: {},
  saveVersion: 3,
  recoverySnapshots: [],
  customMaps: [],
  gameSettings: DEFAULT_GAME_SETTINGS,
};

interface GachaPullResult {
  towerId: string;
  name: string;
  rarity: Rarity;
  icon: string;
  color: string;
  isNew: boolean;
  shardsGranted: number;
}

export interface ActiveFactionSynergy {
  faction: Faction;
  name: string;
  icon: string;
  color: string;
  count: number;
  activePerks: string[];
}

interface GameContextType {
  profile: UserProfile;
  addSilver: (amount: number) => void;
  addGems: (amount: number) => void;
  addScrolls: (amount: number) => void;
  addHonor: (amount: number) => void;
  levelUpTower: (towerId: string) => boolean;
  ascendStar: (towerId: string) => boolean;
  upgradeTechNode: (nodeId: string) => boolean;
  setHero: (heroId: string) => void;
  setFormation: (formation: FormationType) => void;
  setTitle: (title: string) => void;
  setLoadoutTower: (mode: 'pve' | 'pvp', index: number, towerId: string) => void;
  removeLoadoutTower: (mode: 'pve' | 'pvp', index: number) => void;
  executeGacha: (bannerId: string, count: 1 | 10) => GachaPullResult[] | null;
  recordMatchResult: (won: boolean, isPvp: boolean, wavesCleared: number, goldEarned?: number) => void;
  recordAbilityCast: () => void;
  recordShatter: () => void;
  recordElectrocute: () => void;
  recordCampaignClear: (chapterId: string, stars: number) => void;
  unlockSkin: (skinId: string) => boolean;
  equipSkin: (targetId: string, skinId: string) => void;
  claimAchievement: (achievementId: string) => boolean;
  getActiveFactionSynergies: (towerIds: string[]) => ActiveFactionSynergy[];
  resetProgress: () => void;
  updateProfile: (newProfile: Partial<UserProfile>) => void;
  addTokens: (amount: number) => void;
  addAccountExp: (amount: number, source?: string) => void;
  addArcaneDust: (amount: number) => void;
  updateAfkSettings: (settings: AFKAutomationSettings) => void;
  claimAfkReport: (report: AFKBattleReport) => boolean;
  setActiveFormationPreset: (presetId: string) => void;
  updateFormationPreset: (preset: FormationPreset) => void;
  updateHeroCosmetics: (heroId: string, cosmetics: HeroCosmeticsConfig) => void;
  equipHeroItem: (heroId: string, slot: string, itemId: string) => void;
  // Expansion V Additions
  addCurrencies: (currencies: Partial<UserCurrencies>) => void;
  setTowerSpecialization: (towerId: string, branch: TowerSpecializationBranch) => void;
  createBackupSnapshot: (summary: string) => void;
  restoreBackupSnapshot: (timestamp: number) => boolean;
  saveCustomMap: (map: CustomMapDefinition) => void;
  deleteCustomMap: (mapId: string) => void;
  updateGameSettings: (settings: Partial<GameSettingsConfig>) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY_V2);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_PROFILE,
          ...parsed,
          currencies: { ...INITIAL_PROFILE.currencies, ...parsed.currencies },
          inventory: { ...INITIAL_PROFILE.inventory, ...parsed.inventory },
          stats: { ...INITIAL_PROFILE.stats, ...parsed.stats },
          campaignProgress: parsed.campaignProgress || {},
          unlockedSkins: parsed.unlockedSkins || [],
          equippedSkins: parsed.equippedSkins || {},
          towerSpecializations: parsed.towerSpecializations || {},
          recoverySnapshots: parsed.recoverySnapshots || [],
          customMaps: parsed.customMaps || [],
          gameSettings: { ...DEFAULT_GAME_SETTINGS, ...(parsed.gameSettings || {}) },
          saveVersion: 3,
        };
      }
    } catch (e) {
      console.warn('Failed to parse local storage save:', e);
    }
    return INITIAL_PROFILE;
  });

  // Auto-save on state change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }, [profile]);

  const addSilver = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      currencies: { ...prev.currencies, silver: prev.currencies.silver + amount },
    }));
  };

  const addGems = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      currencies: { ...prev.currencies, gems: prev.currencies.gems + amount },
    }));
  };

  const addScrolls = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      currencies: { ...prev.currencies, scrolls: prev.currencies.scrolls + amount },
    }));
  };

  const addHonor = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      currencies: { ...prev.currencies, honor: prev.currencies.honor + amount },
    }));
  };

  const addTokens = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      currencies: { ...prev.currencies, tokens: (prev.currencies.tokens || 0) + amount },
    }));
  };

  const updateProfile = (newProfile: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...newProfile }));
  };

  const setTitle = (title: string) => {
    setProfile((prev) => ({ ...prev, title }));
  };

  // Level Up Tower using Silver Coins (Level 1 to 30)
  const levelUpTower = (towerId: string): boolean => {
    const unit = profile.inventory[towerId];
    if (!unit || !unit.unlocked || unit.level >= 30) return false;

    const cost = 100 + unit.level * 60;
    if (profile.currencies.silver < cost) return false;

    setProfile((prev) => ({
      ...prev,
      currencies: { ...prev.currencies, silver: prev.currencies.silver - cost },
      inventory: {
        ...prev.inventory,
        [towerId]: { ...unit, level: unit.level + 1 },
      },
    }));

    sound.playUpgrade();
    return true;
  };

  // Ascend Tower Star (Star 1 to 5) using duplicate Shards
  const ascendStar = (towerId: string): boolean => {
    const unit = profile.inventory[towerId];
    if (!unit || !unit.unlocked || unit.star >= 5) return false;

    const requiredShards = unit.star * 25;
    const currentShards = profile.currencies.shards[towerId] || 0;
    if (currentShards < requiredShards) return false;

    setProfile((prev) => ({
      ...prev,
      currencies: {
        ...prev.currencies,
        shards: {
          ...prev.currencies.shards,
          [towerId]: currentShards - requiredShards,
        },
      },
      inventory: {
        ...prev.inventory,
        [towerId]: { ...unit, star: unit.star + 1 },
      },
    }));

    sound.playVictory();
    confetti({ particleCount: 60, spread: 50 });
    return true;
  };

  // Tech Tree Upgrade
  const upgradeTechNode = (nodeId: string): boolean => {
    const node = TECH_TREE_NODES.find((n) => n.id === nodeId);
    if (!node) return false;

    const currentRank = profile.techTree[nodeId] || 0;
    if (currentRank >= node.maxRank) return false;

    const cost = node.costSilver[currentRank];
    if (profile.currencies.silver < cost) return false;

    setProfile((prev) => ({
      ...prev,
      currencies: { ...prev.currencies, silver: prev.currencies.silver - cost },
      techTree: {
        ...prev.techTree,
        [nodeId]: currentRank + 1,
      },
    }));

    sound.playUpgrade();
    return true;
  };

  const setHero = (heroId: string) => {
    if (!HEROES_DATA[heroId]) return;
    setProfile((prev) => ({
      ...prev,
      loadout: { ...prev.loadout, hero: heroId },
    }));
  };

  const setLoadoutTower = (mode: 'pve' | 'pvp', index: number, towerId: string) => {
    const list = [...profile.loadout[mode]];
    const maxSlots = mode === 'pve' ? 8 : 6;
    if (index >= maxSlots) return;

    // Prevent duplicate in loadout
    const existingIdx = list.indexOf(towerId);
    if (existingIdx !== -1) {
      list.splice(existingIdx, 1);
    }

    list[index] = towerId;
    setProfile((prev) => ({
      ...prev,
      loadout: { ...prev.loadout, [mode]: list.filter(Boolean) },
    }));
  };

  const removeLoadoutTower = (mode: 'pve' | 'pvp', index: number) => {
    const list = [...profile.loadout[mode]];
    list.splice(index, 1);
    setProfile((prev) => ({
      ...prev,
      loadout: { ...prev.loadout, [mode]: list },
    }));
  };

  const setFormation = (formation: FormationType) => {
    setProfile((prev) => ({
      ...prev,
      loadout: {
        ...prev.loadout,
        formation,
      },
    }));
  };

  // Execute Gacha Pulls (1x or 10x)
  const executeGacha = (bannerId: string, count: 1 | 10): GachaPullResult[] | null => {
    const banner = GACHA_BANNERS.find((b) => b.id === bannerId);
    if (!banner) return null;

    const scrollsCost = count === 1 ? 1 : banner.costScrolls;
    const gemsCost = count === 1 ? 150 : banner.costGems;

    let useScrolls = false;
    if (profile.currencies.scrolls >= scrollsCost) {
      useScrolls = true;
    } else if (profile.currencies.gems < gemsCost) {
      return null;
    }

    let updatedPity = { ...profile.gachaPity };
    const results: GachaPullResult[] = [];
    const newInventory = { ...profile.inventory };
    const newShards = { ...profile.currencies.shards };

    for (let i = 0; i < count; i++) {
      const rolled = rollGacha(banner, updatedPity);
      updatedPity = rolled.newPity;

      const isAlreadyUnlocked = !!newInventory[rolled.id]?.unlocked;
      let shards = 0;

      if (!isAlreadyUnlocked) {
        newInventory[rolled.id] = { level: 1, star: 1, unlocked: true };
      } else {
        shards = DUPLICATE_SHARDS[rolled.rarity] || 10;
        newShards[rolled.id] = (newShards[rolled.id] || 0) + shards;
      }

      results.push({
        towerId: rolled.id,
        name: rolled.name,
        rarity: rolled.rarity,
        icon: rolled.icon,
        color: rolled.color,
        isNew: !isAlreadyUnlocked,
        shardsGranted: shards,
      });
    }

    const bestRarity = results.some((r) => r.rarity === 'legendary' || r.rarity === 'mythic')
      ? 'legendary'
      : results.some((r) => r.rarity === 'epic')
      ? 'epic'
      : results.some((r) => r.rarity === 'rare')
      ? 'rare'
      : 'common';

    sound.playGachaReveal(bestRarity);

    if (bestRarity === 'legendary') {
      confetti({ particleCount: 120, spread: 90 });
    }

    setProfile((prev) => ({
      ...prev,
      currencies: {
        ...prev.currencies,
        scrolls: useScrolls ? prev.currencies.scrolls - scrollsCost : prev.currencies.scrolls,
        gems: !useScrolls ? prev.currencies.gems - gemsCost : prev.currencies.gems,
        shards: newShards,
      },
      inventory: newInventory,
      gachaPity: updatedPity,
      stats: {
        ...prev.stats,
        totalSummonsDone: prev.stats.totalSummonsDone + count,
      },
    }));

    return results;
  };

  const recordMatchResult = (won: boolean, isPvp: boolean, wavesCleared: number, goldEarned = 1200) => {
    setProfile((prev) => {
      const xpGain = won ? 180 : 60;
      const silverGain = won ? 350 : 100;
      const honorGain = isPvp && won ? 50 : isPvp ? 15 : 0;
      const mmrChange = isPvp && won ? 25 : isPvp ? -15 : 0;

      const newXp = prev.xp + xpGain;
      const newLevel = prev.level + Math.floor(newXp / 500);

      const newMMR = Math.max(0, prev.pvpMMR + mmrChange);
      let rank: UserProfile['pvpRank'] = 'Bronze';
      if (newMMR >= 2200) rank = 'Grandmaster';
      else if (newMMR >= 1800) rank = 'Diamond';
      else if (newMMR >= 1500) rank = 'Platinum';
      else if (newMMR >= 1300) rank = 'Gold';
      else if (newMMR >= 1100) rank = 'Silver';

      return {
        ...prev,
        level: newLevel,
        xp: newXp % 500,
        pvpMMR: newMMR,
        pvpRank: rank,
        currencies: {
          ...prev.currencies,
          silver: prev.currencies.silver + silverGain,
          honor: prev.currencies.honor + honorGain,
        },
        stats: {
          ...prev.stats,
          matchesPlayed: prev.stats.matchesPlayed + 1,
          victories: prev.stats.victories + (won ? 1 : 0),
          pvpVictories: prev.stats.pvpVictories + (isPvp && won ? 1 : 0),
          wavesCleared: prev.stats.wavesCleared + wavesCleared,
          enemiesDefeated: prev.stats.enemiesDefeated + wavesCleared * 14,
          totalGoldEarned: prev.stats.totalGoldEarned + goldEarned,
        },
      };
    });
  };

  const recordAbilityCast = () => {
    setProfile((prev) => ({
      ...prev,
      stats: { ...prev.stats, abilitiesCast: prev.stats.abilitiesCast + 1 },
    }));
  };

  const recordShatter = () => {
    setProfile((prev) => ({
      ...prev,
      stats: { ...prev.stats, shattersTriggered: prev.stats.shattersTriggered + 1 },
    }));
  };

  // Claim Achievement
  const claimAchievement = (achievementId: string): boolean => {
    const ach = ACHIEVEMENTS_DATA.find((a) => a.id === achievementId);
    if (!ach || profile.claimedAchievements.includes(achievementId)) return false;

    // Check condition based on target
    let currentVal = 0;
    if (ach.id === 'ach_first_blood' || ach.id === 'ach_victor_10') currentVal = profile.stats.victories;
    else if (ach.id === 'ach_monster_100' || ach.id === 'ach_monster_1000') currentVal = profile.stats.enemiesDefeated;
    else if (ach.id === 'ach_shatter_25') currentVal = profile.stats.shattersTriggered;
    else if (ach.id === 'ach_ability_50') currentVal = profile.stats.abilitiesCast;
    else if (ach.id === 'ach_gold_10k' || ach.id === 'ach_gold_50k') currentVal = profile.stats.totalGoldEarned;
    else if (ach.id === 'ach_summon_10' || ach.id === 'ach_summon_50') currentVal = profile.stats.totalSummonsDone;
    else if (ach.id === 'ach_pvp_1' || ach.id === 'ach_pvp_10') currentVal = profile.stats.pvpVictories;
    else if (ach.id === 'ach_level_10') currentVal = profile.level;

    if (currentVal < ach.targetCount) return false;

    setProfile((prev) => ({
      ...prev,
      claimedAchievements: [...prev.claimedAchievements, achievementId],
      currencies: {
        ...prev.currencies,
        silver: prev.currencies.silver + (ach.reward.silver || 0),
        gems: prev.currencies.gems + (ach.reward.gems || 0),
        scrolls: prev.currencies.scrolls + (ach.reward.scrolls || 0),
      },
      title: ach.reward.title || prev.title,
    }));

    sound.playVictory();
    confetti({ particleCount: 75, spread: 60 });
    return true;
  };

  // Calculate Faction Synergies
  const getActiveFactionSynergies = (towerIds: string[]): ActiveFactionSynergy[] => {
    const counts: Partial<Record<Faction, number>> = {};
    towerIds.forEach((tId) => {
      const def = TOWERS_DATA[tId];
      if (def) {
        counts[def.faction] = (counts[def.faction] || 0) + 1;
      }
    });

    const active: ActiveFactionSynergy[] = [];
    Object.entries(counts).forEach(([fId, count]) => {
      const faction = fId as Faction;
      const fDef = FACTIONS_DATA[faction];
      if (!fDef || !count) return;

      const perks = fDef.synergies
        .filter((s) => count >= s.requiredCount)
        .map((s) => `${s.name}: ${s.description}`);

      if (perks.length > 0) {
        active.push({
          faction,
          name: fDef.name,
          icon: fDef.icon,
          color: fDef.color,
          count,
          activePerks: perks,
        });
      }
    });

    return active;
  };

  const recordElectrocute = () => {
    setProfile((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        electrocutesTriggered: (prev.stats.electrocutesTriggered || 0) + 1,
      },
    }));
  };

  const recordCampaignClear = (chapterId: string, stars: number) => {
    setProfile((prev) => {
      const existing = prev.campaignProgress[chapterId];
      const bestStars = Math.max(existing?.stars || 0, stars);
      return {
        ...prev,
        campaignProgress: {
          ...prev.campaignProgress,
          [chapterId]: { stars: bestStars, cleared: true },
        },
      };
    });
  };

  const unlockSkin = (skinId: string): boolean => {
    const skin = SKINS_CATALOG.find((s) => s.id === skinId);
    if (!skin) return false;
    if (profile.unlockedSkins.includes(skinId)) return true;

    // Check currencies
    if (skin.costGems && profile.currencies.gems < skin.costGems) return false;
    if (skin.costHonor && profile.currencies.honor < skin.costHonor) return false;

    setProfile((prev) => ({
      ...prev,
      currencies: {
        ...prev.currencies,
        gems: skin.costGems ? prev.currencies.gems - skin.costGems : prev.currencies.gems,
        honor: skin.costHonor ? prev.currencies.honor - skin.costHonor : prev.currencies.honor,
      },
      unlockedSkins: [...prev.unlockedSkins, skinId],
      equippedSkins: {
        ...prev.equippedSkins,
        [skin.targetId]: skinId,
      },
    }));

    sound.playVictory();
    confetti({ particleCount: 35, spread: 60 });
    return true;
  };

  const equipSkin = (targetId: string, skinId: string) => {
    setProfile((prev) => ({
      ...prev,
      equippedSkins: {
        ...prev.equippedSkins,
        [targetId]: skinId,
      },
    }));
    sound.playCoin();
  };

  const addAccountExp = (amount: number, source = 'Battle') => {
    const sentinel = EterniaSentinel.getInstance();
    const check = sentinel.validateAccountExp(profile, amount, source);
    if (!check.valid) return;

    setProfile((prev) => {
      const newExp = (prev.accountExp || 0) + amount;
      const calc = calculateAccountLevelFromExp(newExp);
      const newHeroSlots = getUnlockedHeroSlotsForLevel(calc.level);
      const newFormationSlots = getUnlockedFormationSlotsForLevel(calc.level);

      if (calc.level > (prev.accountLevel || 1)) {
        sound.playWaveHorn();
        try {
          confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
        } catch (_) {}
      }

      return {
        ...prev,
        accountExp: newExp,
        accountLevel: calc.level,
        level: calc.level,
        heroDeploymentSlots: newHeroSlots,
        unlockedFormationSlots: newFormationSlots,
      };
    });
  };

  const addArcaneDust = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      arcaneDust: (prev.arcaneDust || 0) + amount,
    }));
  };

  const updateAfkSettings = (settings: AFKAutomationSettings) => {
    setProfile((prev) => ({
      ...prev,
      afkSettings: settings,
    }));
  };

  const claimAfkReport = (report: AFKBattleReport): boolean => {
    const sentinel = EterniaSentinel.getInstance();
    const check = sentinel.validateAFKReport(report, profile);
    if (!check.valid) return false;

    setProfile((prev) => {
      const newExp = (prev.accountExp || 0) + report.accountExpEarned;
      const calc = calculateAccountLevelFromExp(newExp);
      return {
        ...prev,
        accountExp: newExp,
        accountLevel: calc.level,
        level: calc.level,
        currencies: {
          ...prev.currencies,
          silver: prev.currencies.silver + report.goldEarned,
        },
        arcaneDust: (prev.arcaneDust || 0) + report.arcaneDustEarned,
        afkLastTimestamp: Date.now(),
      };
    });

    sound.playCoin();
    try {
      confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
    } catch (_) {}
    return true;
  };

  const setActiveFormationPreset = (presetId: string) => {
    setProfile((prev) => ({
      ...prev,
      activeFormationPresetId: presetId,
    }));
  };

  const updateFormationPreset = (preset: FormationPreset) => {
    setProfile((prev) => {
      const presets = prev.formationPresets || FORMATION_PRESETS;
      const idx = presets.findIndex((p) => p.id === preset.id);
      let updated: FormationPreset[];
      if (idx >= 0) {
        updated = [...presets];
        updated[idx] = preset;
      } else {
        updated = [...presets, preset];
      }
      return {
        ...prev,
        formationPresets: updated,
      };
    });
  };

  const updateHeroCosmetics = (heroId: string, cosmetics: HeroCosmeticsConfig) => {
    setProfile((prev) => {
      const prog = prev.heroesProgression || {};
      const current = prog[heroId] || {
        heroId,
        level: 1,
        exp: 0,
        unlocked: true,
        equipment: {},
        cosmetics: {},
        aiStance: 'aggressive',
        autoCast: true,
      };
      return {
        ...prev,
        heroesProgression: {
          ...prog,
          [heroId]: {
            ...current,
            cosmetics: { ...current.cosmetics, ...cosmetics },
          },
        },
      };
    });
  };

  const equipHeroItem = (heroId: string, slot: string, itemId: string) => {
    setProfile((prev) => {
      const prog = prev.heroesProgression || {};
      const current = prog[heroId] || {
        heroId,
        level: 1,
        exp: 0,
        unlocked: true,
        equipment: {},
        cosmetics: {},
        aiStance: 'aggressive',
        autoCast: true,
      };
      return {
        ...prev,
        heroesProgression: {
          ...prog,
          [heroId]: {
            ...current,
            equipment: { ...current.equipment, [slot]: itemId },
          },
        },
      };
    });
  };

  const addCurrencies = (currencies: Partial<UserCurrencies>) => {
    setProfile((prev) => {
      const cur = { ...prev.currencies };
      for (const [k, v] of Object.entries(currencies)) {
        if (typeof v === 'number') {
          const key = k as keyof UserCurrencies;
          if (key === 'shards') continue;
          const existing = (cur[key] as number) || 0;
          (cur as any)[key] = Math.max(0, existing + v);
        }
      }
      return { ...prev, currencies: cur };
    });
  };

  const setTowerSpecialization = (towerId: string, branch: TowerSpecializationBranch) => {
    setProfile((prev) => ({
      ...prev,
      towerSpecializations: {
        ...(prev.towerSpecializations || {}),
        [towerId]: branch,
      },
    }));
  };

  const createBackupSnapshot = (summary: string) => {
    setProfile((prev) => {
      const snapshots = [...(prev.recoverySnapshots || [])];
      snapshots.unshift({
        timestamp: Date.now(),
        summary,
        snapshot: JSON.stringify(prev),
      });
      // Keep last 10 snapshots
      if (snapshots.length > 10) snapshots.pop();
      return { ...prev, recoverySnapshots: snapshots };
    });
  };

  const restoreBackupSnapshot = (timestamp: number): boolean => {
    const snap = profile.recoverySnapshots?.find((s) => s.timestamp === timestamp);
    if (!snap) return false;
    try {
      const restored = JSON.parse(snap.snapshot);
      setProfile(restored);
      return true;
    } catch (e) {
      console.error('Failed to restore snapshot:', e);
      return false;
    }
  };

  const saveCustomMap = (map: CustomMapDefinition) => {
    setProfile((prev) => {
      const existing = (prev.customMaps || []).filter((m) => m.id !== map.id);
      return { ...prev, customMaps: [...existing, map] };
    });
  };

  const deleteCustomMap = (mapId: string) => {
    setProfile((prev) => ({
      ...prev,
      customMaps: (prev.customMaps || []).filter((m) => m.id !== mapId),
    }));
  };

  const updateGameSettings = (settings: Partial<GameSettingsConfig>) => {
    setProfile((prev) => ({
      ...prev,
      gameSettings: {
        ...(prev.gameSettings || DEFAULT_GAME_SETTINGS),
        ...settings,
      },
    }));
  };

  const resetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProfile(INITIAL_PROFILE);
  };

  return (
    <GameContext.Provider
      value={{
        profile,
        addSilver,
        addGems,
        addScrolls,
        addHonor,
        levelUpTower,
        ascendStar,
        upgradeTechNode,
        setHero,
        setFormation,
        setTitle,
        setLoadoutTower,
        removeLoadoutTower,
        executeGacha,
        recordMatchResult,
        recordAbilityCast,
        recordShatter,
        recordElectrocute,
        recordCampaignClear,
        unlockSkin,
        equipSkin,
        claimAchievement,
        getActiveFactionSynergies,
        resetProgress,
        updateProfile,
        addTokens,
        addAccountExp,
        addArcaneDust,
        updateAfkSettings,
        claimAfkReport,
        setActiveFormationPreset,
        updateFormationPreset,
        updateHeroCosmetics,
        equipHeroItem,
        addCurrencies,
        setTowerSpecialization,
        createBackupSnapshot,
        restoreBackupSnapshot,
        saveCustomMap,
        deleteCustomMap,
        updateGameSettings,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
