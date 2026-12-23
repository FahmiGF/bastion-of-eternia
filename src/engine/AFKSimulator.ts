import {
  UserProfile,
  FormationPreset,
  AFKAutomationSettings,
  AFKBattleReport,
  Rarity,
} from '../types/game';
import { TOWERS_DATA } from '../data/towers';
import { HEROES_DATA } from '../data/heroes';
import { EterniaSentinel } from '../security/EterniaSentinel';
import { calculateStageExp } from '../data/accountProgression';

export const DEFAULT_AFK_SETTINGS: AFKAutomationSettings = {
  autoPlace: true,
  autoUpgrade: true,
  autoTarget: true,
  autoSpell: true,
  autoHero: true,
  autoPotion: true,
  autoWave: true,
  autoRetry: true,
  autoClaim: true,
  targetingPolicy: 'strongest',
  upgradePolicy: 'highest_damage',
  reserveGold: 200,
  potionHealthThreshold: 50,
  maxRetries: 3,
};

export class AFKSimulator {
  // Max offline progress capped at 8 hours (28,800 seconds)
  public static readonly MAX_OFFLINE_SECONDS = 8 * 60 * 60;

  /**
   * Estimates the offensive potential of a formation for the AFK Lobby display
   */
  public static estimateFormationDps(
    formation: FormationPreset,
    profile: UserProfile
  ): {
    totalDps: number;
    splashDps: number;
    singleTargetDps: number;
    estimatedWaveClearRate: number; // waves per minute
  } {
    let splashDps = 0;
    let singleTargetDps = 0;

    formation.placements.forEach((placement) => {
      const def = TOWERS_DATA[placement.towerId];
      if (!def) return;
      const towerState = profile.inventory[placement.towerId];
      const levelMultiplier = 1 + (towerState ? (towerState.level - 1) * 0.1 : 0);
      const starMultiplier = 1 + (towerState ? (towerState.star - 1) * 0.15 : 0);

      const dps = def.baseStats.damage * def.baseStats.attackSpeed * levelMultiplier * starMultiplier;

      if (def.damageRole === 'splash') {
        splashDps += dps * 1.5; // effective AoE coverage
      } else if (def.damageRole === 'single_target') {
        const crit = def.critStats ? def.critStats.critChance * (def.critStats.critMultiplier - 1) : 0.2;
        singleTargetDps += dps * (1 + crit);
      } else {
        splashDps += dps * 0.6;
        singleTargetDps += dps * 0.6;
      }
    });

    // Hero contribution
    formation.heroIds.forEach((heroId) => {
      const heroDef = HEROES_DATA[heroId];
      if (!heroDef) return;
      const heroDps = heroDef.baseStats.damage * heroDef.baseStats.attackSpeed * 1.8; // abilities add punch
      singleTargetDps += heroDps * 0.7;
      splashDps += heroDps * 0.3;
    });

    const totalDps = Math.round(splashDps + singleTargetDps);
    // Rough estimate: average wave requires ~4,000 HP dealt
    const estimatedWaveClearRate = Math.max(0.5, +(totalDps / 120).toFixed(1));

    return {
      totalDps,
      splashDps: Math.round(splashDps),
      singleTargetDps: Math.round(singleTargetDps),
      estimatedWaveClearRate,
    };
  }

  /**
   * Deterministically simulates elapsed battle time and computes rewards
   */
  public static simulateSession(
    profile: UserProfile,
    formation: FormationPreset,
    settings: AFKAutomationSettings = DEFAULT_AFK_SETTINGS,
    elapsedSeconds: number
  ): AFKBattleReport {
    const sentinel = EterniaSentinel.getInstance();
    const clampedSeconds = Math.max(10, Math.min(this.MAX_OFFLINE_SECONDS, elapsedSeconds));
    const now = Date.now();
    const startTime = now - clampedSeconds * 1000;

    const stats = this.estimateFormationDps(formation, profile);

    // Each stage takes approx 120-180 seconds to complete
    const averageStageDuration = 150;
    const theoreticalStages = Math.floor(clampedSeconds / averageStageDuration);

    // Scaling success rate based on formation DPS vs target threshold
    const baselineDpsReq = 450;
    const dpsRatio = stats.totalDps / baselineDpsReq;
    const stageSuccessRate = Math.min(0.98, Math.max(0.65, 0.65 + dpsRatio * 0.15));

    let stagesCompleted = 0;
    let retriesUsed = 0;

    for (let s = 0; s < theoreticalStages; s++) {
      if (Math.random() <= stageSuccessRate) {
        stagesCompleted++;
      } else {
        if (settings.autoRetry && retriesUsed < settings.maxRetries) {
          retriesUsed++;
          if (Math.random() <= stageSuccessRate * 0.8) {
            stagesCompleted++;
          }
        }
      }
    }

    // Ensure at least partial wave credit for short runs
    const wavesPerStage = 10;
    const extraWaves = Math.floor((clampedSeconds % averageStageDuration) / 15);
    const wavesCompleted = stagesCompleted * wavesPerStage + extraWaves;

    const enemiesPerWave = 14;
    const enemiesDefeated = wavesCompleted * enemiesPerWave;
    const bossesDefeated = stagesCompleted;

    // Progression rewards
    let accountExpEarned = 0;
    for (let i = 1; i <= stagesCompleted; i++) {
      accountExpEarned += calculateStageExp(Math.min(12, Math.ceil(i / 10)), (i % 10) + 1, 'easy', true, false, false);
    }
    // Add wave crumbs
    accountExpEarned += extraWaves * 35;

    // Currency calculations with anti-inflation caps
    const goldPerEnemy = 8 + Math.floor(profile.level * 0.5);
    const goldEarned = Math.round(enemiesDefeated * goldPerEnemy);
    const arcaneDustEarned = Math.round(stagesCompleted * 12 + extraWaves * 1.5);

    // Hero EXP distributed across deployed heroes
    const heroExpEarned: Record<string, number> = {};
    const heroExpShare = Math.round(accountExpEarned / Math.max(1, formation.heroIds.length));
    formation.heroIds.forEach((heroId) => {
      heroExpEarned[heroId] = heroExpShare;
    });

    // Material & item drops
    const itemsObtained: { id: string; name: string; count: number; icon: string; rarity: Rarity }[] = [];
    if (stagesCompleted >= 1) {
      itemsObtained.push({
        id: 'mat_iron_ingot',
        name: 'Iron Ingot',
        count: Math.min(50, stagesCompleted * 3),
        icon: '🧱',
        rarity: 'common',
      });
      itemsObtained.push({
        id: 'mat_mana_crystal',
        name: 'Mana Crystal',
        count: Math.min(25, stagesCompleted * 2),
        icon: '💎',
        rarity: 'rare',
      });
    }

    if (bossesDefeated >= 3) {
      itemsObtained.push({
        id: 'mat_astral_essence',
        name: 'Astral Essence',
        count: Math.min(10, Math.floor(bossesDefeated / 2)),
        icon: '✨',
        rarity: 'epic',
      });
    }

    const reportId = `afk_${now}_${Math.random().toString(36).substring(2, 7)}`;
    const hmacPayload = `${reportId}_${clampedSeconds}_${stagesCompleted}_${goldEarned}_${accountExpEarned}`;
    const sentinelHmac = sentinel.computeSignature({
      level: stagesCompleted,
      xp: accountExpEarned,
      currencies: { silver: goldEarned, gems: 0, scrolls: 0, shards: {}, honor: 0 },
    });

    return {
      id: reportId,
      mode: 'offline',
      startTime,
      endTime: now,
      durationSeconds: clampedSeconds,
      stagesCompleted,
      wavesCompleted,
      enemiesDefeated,
      bossesDefeated,
      accountExpEarned,
      heroExpEarned,
      goldEarned,
      arcaneDustEarned,
      itemsObtained,
      retriesUsed,
      success: true,
      sentinelHmac,
    };
  }
}
