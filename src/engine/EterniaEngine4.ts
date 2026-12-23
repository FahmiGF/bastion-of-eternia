/**
 * BASTION OF ETERNIA — ETERNIA ENGINE 4.0
 * Unified Core Engine Architecture
 * 
 * Houses 10 Core Engine Modules:
 *  1. World Runtime
 *  2. Combat Runtime
 *  3. Navigation Runtime
 *  4. Entity Runtime
 *  5. Animation Runtime
 *  6. Rendering Runtime
 *  7. Audio Runtime
 *  8. Resource Manager
 *  9. Event Runtime
 * 10. Simulation Runtime
 */

import { QualityProfile, AnimationState, AttackCategory } from '../types/game';
import { NavigationRuntime, NavigationAgent, Point2D } from './NavigationRuntime';

// --- MODULE 1: WORLD RUNTIME ---
export interface WorldZone {
  id: string;
  worldNumber: number;
  name: string;
  theme: string;
  gridDimensions: { width: number; height: number };
  terrainType: 'grass' | 'forest' | 'water' | 'sand' | 'ice' | 'machinery' | 'celestial';
  ambientLight: string;
  activeWeather: 'clear' | 'sandstorm' | 'blizzard' | 'poison_mist' | 'storm' | 'aurora';
}

export class WorldRuntime {
  private currentZone: WorldZone | null = null;
  private streamingCache: Map<string, WorldZone> = new Map();

  public loadZone(zone: WorldZone): void {
    this.currentZone = zone;
    this.streamingCache.set(zone.id, zone);
  }

  public getCurrentZone(): WorldZone | null {
    return this.currentZone;
  }

  public streamScene(zoneId: string): WorldZone | undefined {
    return this.streamingCache.get(zoneId);
  }
}

// --- MODULE 2: COMBAT RUNTIME (WITH CENTRALIZED HIT REGISTRATION) ---
export interface HitRecord {
  impactId: string;
  targetId: string;
  timestamp: number;
}

export class CombatRuntime {
  // Centralized impact ledger: prevents a splash projectile from hitting the same enemy multiple times in one burst
  private impactLedger: Map<string, Set<string>> = new Map(); // impactId -> Set of enemyIds hit

  public registerSplashImpact(impactId: string, enemyId: string): boolean {
    if (!this.impactLedger.has(impactId)) {
      this.impactLedger.set(impactId, new Set());
    }
    const hitSet = this.impactLedger.get(impactId)!;
    if (hitSet.has(enemyId)) {
      return false; // Already hit by this splash impact! Reject duplicate damage!
    }
    hitSet.add(enemyId);
    return true; // Valid first hit
  }

  public calculateDamage(
    baseDamage: number,
    attackCategory: AttackCategory,
    distanceFromCenter: number,
    splashRadius: number
  ): number {
    if (attackCategory === 'splash' || attackCategory === 'multi_chain') {
      // Clean quadratic falloff from center (minimum 40% damage at edge)
      const ratio = Math.max(0, Math.min(1, distanceFromCenter / Math.max(1, splashRadius)));
      const falloff = 1 - (ratio * 0.6);
      return Math.round(baseDamage * falloff);
    }
    return baseDamage;
  }

  public pruneImpactLedger(): void {
    if (this.impactLedger.size > 200) {
      this.impactLedger.clear();
    }
  }
}

// --- MODULE 4: ENTITY RUNTIME (WITH OBJECT POOLING) ---
export interface PooledEntity {
  id: string;
  inUse: boolean;
  type: 'projectile' | 'particle' | 'damage_number';
  x: number;
  y: number;
}

export class EntityRuntime {
  private projectilePool: PooledEntity[] = [];
  private particlePool: PooledEntity[] = [];

  constructor() {
    // Pre-allocate pools to prevent garbage collection spikes (Bounded Memory Target)
    for (let i = 0; i < 150; i++) {
      this.projectilePool.push({ id: `proj_${i}`, inUse: false, type: 'projectile', x: 0, y: 0 });
    }
    for (let i = 0; i < 300; i++) {
      this.particlePool.push({ id: `part_${i}`, inUse: false, type: 'particle', x: 0, y: 0 });
    }
  }

  public acquireProjectile(x: number, y: number): PooledEntity {
    let item = this.projectilePool.find(p => !p.inUse);
    if (!item) {
      item = { id: `proj_${this.projectilePool.length}`, inUse: true, type: 'projectile', x, y };
      this.projectilePool.push(item);
    } else {
      item.inUse = true;
      item.x = x;
      item.y = y;
    }
    return item;
  }

  public releaseProjectile(entity: PooledEntity): void {
    entity.inUse = false;
  }

  public getActiveEntityCount(): { projectiles: number; particles: number } {
    return {
      projectiles: this.projectilePool.filter(p => p.inUse).length,
      particles: this.particlePool.filter(p => p.inUse).length
    };
  }
}

// --- MODULE 5: ANIMATION RUNTIME ---
export interface AnimationDefinition {
  state: AnimationState;
  frameCount: number;
  durationMs: number;
  loop: boolean;
}

export class AnimationRuntime {
  private registeredAnimations: Map<string, Map<AnimationState, AnimationDefinition>> = new Map();

  public registerAnimation(characterId: string, state: AnimationState, frameCount: number, durationMs: number, loop: boolean = true) {
    if (!this.registeredAnimations.has(characterId)) {
      this.registeredAnimations.set(characterId, new Map());
    }
    this.registeredAnimations.get(characterId)!.set(state, { state, frameCount, durationMs, loop });
  }

  public resolveAnimationState(characterId: string, requestedState: AnimationState): AnimationDefinition {
    const charMap = this.registeredAnimations.get(characterId);
    if (charMap && charMap.has(requestedState)) {
      return charMap.get(requestedState)!;
    }
    // Fallback resolution: If requested 'run', fallback to 'walk', else fallback to 'idle'
    if (charMap && charMap.has('walk')) return charMap.get('walk')!;
    if (charMap && charMap.has('idle')) return charMap.get('idle')!;

    // Universal default fallback
    return { state: 'idle', frameCount: 4, durationMs: 600, loop: true };
  }
}

// --- MODULE 6: RENDERING RUNTIME (QUALITY PROFILES) ---
export class RenderingRuntime {
  private qualityProfile: QualityProfile = 'high';
  private targetFps: number = 60;
  private frameBudgetMs: number = 16.67;

  public setQualityProfile(profile: QualityProfile): void {
    this.qualityProfile = profile;
    switch (profile) {
      case 'low':
        this.targetFps = 30;
        this.frameBudgetMs = 33.33;
        break;
      case 'medium':
      case 'high':
        this.targetFps = 60;
        this.frameBudgetMs = 16.67;
        break;
      case 'ultra':
        this.targetFps = 120;
        this.frameBudgetMs = 8.33;
        break;
    }
  }

  public getQualityProfile(): QualityProfile {
    return this.qualityProfile;
  }

  public getFrameBudgetMs(): number {
    return this.frameBudgetMs;
  }
}

// --- MODULE 7: AUDIO RUNTIME (SYNTHETIC WEB AUDIO) ---
export class AudioRuntime {
  private masterVolume: number = 0.8;
  private musicVolume: number = 0.7;
  private sfxVolume: number = 0.9;

  public setVolumes(master: number, music: number, sfx: number): void {
    this.masterVolume = Math.max(0, Math.min(1, master));
    this.musicVolume = Math.max(0, Math.min(1, music));
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
  }

  public getVolumeLevels(): { master: number; music: number; sfx: number } {
    return { master: this.masterVolume, music: this.musicVolume, sfx: this.sfxVolume };
  }
}

// --- MODULE 8: RESOURCE MANAGER ---
export class ResourceManager {
  private loadedAssets: Map<string, { sizeBytes: number; loadedAt: number }> = new Map();

  public registerAsset(assetId: string, sizeBytes: number): void {
    this.loadedAssets.set(assetId, { sizeBytes, loadedAt: Date.now() });
  }

  public isAssetLoaded(assetId: string): boolean {
    return this.loadedAssets.has(assetId);
  }

  public getTotalMemoryFootprintKb(): number {
    let total = 0;
    this.loadedAssets.forEach(a => total += a.sizeBytes);
    return Math.round(total / 1024);
  }

  public unloadUnusedAssets(olderThanMs: number = 600000): number {
    let count = 0;
    const now = Date.now();
    for (const [id, asset] of this.loadedAssets.entries()) {
      if (now - asset.loadedAt > olderThanMs) {
        this.loadedAssets.delete(id);
        count++;
      }
    }
    return count;
  }
}

// --- MODULE 9: EVENT RUNTIME ---
export interface WorldTriggerEvent {
  id: string;
  triggerType: 'wave_start' | 'boss_spawn' | 'weather_change' | 'gate_open';
  timestamp: number;
  payload: any;
}

export class EventRuntime {
  private activeTriggers: WorldTriggerEvent[] = [];

  public triggerEvent(event: WorldTriggerEvent): void {
    this.activeTriggers.push(event);
  }

  public getActiveTriggers(): WorldTriggerEvent[] {
    return [...this.activeTriggers];
  }
}

// --- MODULE 10: SIMULATION RUNTIME (FIXED STEP & DETERMINISTIC SEED) ---
export class SimulationRuntime {
  private fixedStepTickMs: number = 16.67; // 60 Hz fixed tick
  private randomSeed: number = 12345;
  private simulatedTicks: number = 0;

  public setRandomSeed(seed: number): void {
    this.randomSeed = seed;
  }

  public getDeterministicRandom(): number {
    // Linear Congruential Generator (LCG) for reproducible battle replays
    this.randomSeed = (this.randomSeed * 1664525 + 1013904223) % 4294967296;
    return this.randomSeed / 4294967296;
  }

  public stepFixedTick(): void {
    this.simulatedTicks++;
  }

  public getSimulatedTicks(): number {
    return this.simulatedTicks;
  }
}

// --- ETERNIA ENGINE 4.0 MASTER ORCHESTRATOR ---
export class EterniaEngine4 {
  public static instance: EterniaEngine4 = new EterniaEngine4();

  public world: WorldRuntime;
  public combat: CombatRuntime;
  public navigation: NavigationRuntime;
  public entity: EntityRuntime;
  public animation: AnimationRuntime;
  public rendering: RenderingRuntime;
  public audio: AudioRuntime;
  public resources: ResourceManager;
  public events: EventRuntime;
  public simulation: SimulationRuntime;

  constructor() {
    this.world = new WorldRuntime();
    this.combat = new CombatRuntime();
    this.navigation = new NavigationRuntime(800, 600, 40);
    this.entity = new EntityRuntime();
    this.animation = new AnimationRuntime();
    this.rendering = new RenderingRuntime();
    this.audio = new AudioRuntime();
    this.resources = new ResourceManager();
    this.events = new EventRuntime();
    this.simulation = new SimulationRuntime();
  }

  public getDiagnostics() {
    const entities = this.entity.getActiveEntityCount();
    return {
      engineVersion: 'Eternia Engine 4.0.0-PROD',
      fixedTickMs: 16.67,
      qualityProfile: this.rendering.getQualityProfile(),
      frameBudgetMs: this.rendering.getFrameBudgetMs(),
      activeProjectiles: entities.projectiles,
      activeParticles: entities.particles,
      memoryFootprintKb: this.resources.getTotalMemoryFootprintKb(),
      simulatedTicks: this.simulation.getSimulatedTicks()
    };
  }
}
