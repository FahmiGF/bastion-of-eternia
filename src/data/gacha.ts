import { Rarity } from '../types/game';
import { TOWERS_DATA } from './towers';
import { HEROES_DATA } from './heroes';

export interface GachaBanner {
  id: string;
  name: string;
  subtitle: string;
  type: 'beginner' | 'standard' | 'rateup' | 'hero';
  featuredTowerId?: string;
  costScrolls: number;
  costGems: number;
  badge: string;
  color: string;
}

export const GACHA_BANNERS: GachaBanner[] = [
  {
    id: 'banner_beginner',
    name: "Squire's Calling",
    subtitle: 'Beginner Special: Guaranteed Epic unit in first 10 pulls! (Discounted)',
    type: 'beginner',
    costScrolls: 8,
    costGems: 900,
    badge: '10-PULL DISCOUNT',
    color: '#3b82f6'
  },
  {
    id: 'banner_rateup_archmage',
    name: 'Celestial Dawn: Archmage',
    subtitle: 'Featured Rate-Up: Archmage (50% of all Legendary drops). 80 Hard Pity.',
    type: 'rateup',
    featuredTowerId: 'archmage',
    costScrolls: 10,
    costGems: 1350,
    badge: 'RATE UP 5x',
    color: '#a855f7'
  },
  {
    id: 'banner_event_celestial',
    name: 'Mythic Event: Celestial Valkyrie',
    subtitle: 'Limited Exclusive: Astraea the Celestial Valkyrie & Chronos Weaver. 70 Hard Pity.',
    type: 'rateup',
    featuredTowerId: 'celestial_valkyrie',
    costScrolls: 10,
    costGems: 1500,
    badge: 'LIMITED EXCLUSIVE',
    color: '#fbbf24'
  },
  {
    id: 'banner_standard',
    name: 'High Citadel Summon',
    subtitle: 'Standard Banner: Contains all unlocked kingdom towers and defensive forces.',
    type: 'standard',
    costScrolls: 10,
    costGems: 1350,
    badge: 'ALL TOWERS',
    color: '#eab308'
  }
];

export const GACHA_RATES: Record<Rarity, number> = {
  common: 0.40,
  uncommon: 0.25,
  rare: 0.23,
  epic: 0.09,
  legendary: 0.027,
  mythic: 0.003
};

export const DUPLICATE_SHARDS: Record<Rarity, number> = {
  common: 5,
  uncommon: 10,
  rare: 15,
  epic: 40,
  legendary: 100,
  mythic: 250
};

export function rollGacha(
  banner: GachaBanner,
  currentPity: { standardPulls: number; rateUpPulls: number; epicPity: number; guaranteedRateUp: boolean }
): {
  id: string;
  rarity: Rarity;
  name: string;
  icon: string;
  color: string;
  isRateUp: boolean;
  newPity: { standardPulls: number; rateUpPulls: number; epicPity: number; guaranteedRateUp: boolean };
} {
  const pulls = currentPity.standardPulls + 1;
  const rateUpPulls = currentPity.rateUpPulls + 1;
  const epicPulls = currentPity.epicPity + 1;

  let chosenRarity: Rarity = 'common';
  let isRateUp = false;

  // Check 80 Hard Pity or soft pity (starts at 50)
  const isHardPity = pulls >= 80;
  const softPityBonus = pulls > 50 ? (pulls - 50) * 0.03 : 0;
  const legendaryChance = GACHA_RATES.legendary + softPityBonus;

  const roll = Math.random();

  if (isHardPity || roll < legendaryChance) {
    chosenRarity = 'legendary';
  } else if (epicPulls >= 20 || roll < legendaryChance + GACHA_RATES.epic) {
    chosenRarity = 'epic';
  } else if (roll < legendaryChance + GACHA_RATES.epic + GACHA_RATES.rare) {
    chosenRarity = 'rare';
  } else {
    chosenRarity = 'common';
  }

  // Next pity state calculation
  const newPity = {
    standardPulls: chosenRarity === 'legendary' ? 0 : pulls,
    rateUpPulls: chosenRarity === 'legendary' ? 0 : rateUpPulls,
    epicPity: (chosenRarity === 'epic' || chosenRarity === 'legendary') ? 0 : epicPulls,
    guaranteedRateUp: currentPity.guaranteedRateUp
  };

  // Select tower candidate from available pool matching rarity
  const allTowers = Object.values(TOWERS_DATA);
  let matching = allTowers.filter(t => t.rarity === chosenRarity);

  // If no matching tower in that rarity, fallback
  if (matching.length === 0) {
    matching = allTowers.filter(t => t.rarity === 'rare');
    chosenRarity = 'rare';
  }

  let selectedUnit = matching[Math.floor(Math.random() * matching.length)];

  // Banner Rate-up 50/50 check
  if (banner.type === 'rateup' && banner.featuredTowerId && chosenRarity === 'legendary') {
    if (currentPity.guaranteedRateUp || Math.random() < 0.5) {
      const feat = TOWERS_DATA[banner.featuredTowerId];
      if (feat) {
        selectedUnit = feat;
        isRateUp = true;
        newPity.guaranteedRateUp = false;
      }
    } else {
      // Lost 50/50, next is guaranteed!
      newPity.guaranteedRateUp = true;
    }
  }

  return {
    id: selectedUnit.id,
    rarity: selectedUnit.rarity,
    name: selectedUnit.name,
    icon: selectedUnit.icon,
    color: selectedUnit.color,
    isRateUp,
    newPity
  };
}
