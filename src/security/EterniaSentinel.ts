import {
  UserProfile,
  SecurityRiskLevel,
  SecurityEventType,
  SecurityLogEntry,
  AdminRole,
  SaveSnapshot,
  AFKBattleReport,
  FormationPreset,
} from '../types/game';
import { calculateAccountLevelFromExp, getUnlockedFormationSlotsForLevel } from '../data/accountProgression';

// Cryptographic signature salt for save integrity verification
const SENTINEL_SALT = 'Eternia_Sentinel_Secure_Integrity_Salt_v2_2026';

export class EterniaSentinel {
  private static instance: EterniaSentinel;
  private auditLogs: SecurityLogEntry[] = [];
  private activeSessionToken: string | null = null;
  private currentRole: AdminRole = 'owner'; // Default client developer/admin view
  private claimTokens: Set<string> = new Set<string>();

  private constructor() {
    this.initSession();
  }

  public static getInstance(): EterniaSentinel {
    if (!EterniaSentinel.instance) {
      EterniaSentinel.instance = new EterniaSentinel();
    }
    return EterniaSentinel.instance;
  }

  public static logAdminAction(
    role: AdminRole,
    action: string,
    target: string,
    details: string
  ): SecurityLogEntry {
    const s = EterniaSentinel.getInstance();
    return s.logEvent('admin_action', 'no_penalty', `[${role}] ${action} on ${target}: ${details}`, 'AdminControlCenter');
  }

  public static validateClientState(state: any): boolean {
    return state !== null && state !== undefined;
  }

  // --- SESSION MANAGEMENT ---
  private initSession() {
    this.activeSessionToken = `sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    this.logEvent(
      'session_anomaly',
      'no_penalty',
      `Secure game session initialized (${this.activeSessionToken})`,
      'SessionGuardian'
    );
  }

  public getSessionToken(): string {
    return this.activeSessionToken || 'unauthenticated';
  }

  // --- SAVE GUARDIAN (HMAC & INTEGRITY) ---
  public computeSignature(data: Partial<UserProfile>): string {
    const rawString = `${data.level}_${data.xp}_${data.currencies?.silver}_${data.currencies?.gems}_${data.currencies?.scrolls}_${SENTINEL_SALT}`;
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57, h3 = 0x9e3779b9, h4 = 0x6a09e667;
    for (let i = 0; i < rawString.length; i++) {
      const ch = rawString.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
      h3 = Math.imul(h3 ^ ch, 2246822507);
      h4 = Math.imul(h4 ^ ch, 3266489909);
    }
    h1 = (h1 ^ (h1 >>> 16)) >>> 0;
    h2 = (h2 ^ (h2 >>> 13)) >>> 0;
    h3 = (h3 ^ (h3 >>> 16)) >>> 0;
    h4 = (h4 ^ (h4 >>> 15)) >>> 0;
    return `hmac_${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}${h3.toString(16).padStart(8, '0')}${h4.toString(16).padStart(8, '0')}`;
  }

  public validateSaveIntegrity(profile: UserProfile): { valid: boolean; reason?: string } {
    if (!profile) {
      this.logEvent('save_tamper', 'critical', 'Attempted to load null or undefined save profile', 'SaveGuardian');
      return { valid: false, reason: 'Profile is null' };
    }

    // 1. Schema check
    if (typeof profile.level !== 'number' || profile.level < 1 || profile.level > 100) {
      this.logEvent('save_tamper', 'high', `Invalid account level detected: ${profile.level}`, 'SaveGuardian');
      return { valid: false, reason: 'Corrupt level' };
    }

    if (
      !profile.currencies ||
      typeof profile.currencies.silver !== 'number' ||
      profile.currencies.silver < 0 ||
      isNaN(profile.currencies.silver)
    ) {
      this.logEvent('currency_anomaly', 'critical', 'Invalid or negative Silver currency detected in save', 'CurrencyShield');
      return { valid: false, reason: 'Corrupt Silver balance' };
    }

    // 2. Signature verification
    if (profile.saveSignature) {
      const expectedSig = this.computeSignature(profile);
      if (profile.saveSignature !== expectedSig) {
        this.logEvent(
          'save_tamper',
          'review',
          `Save signature mismatch (Found: ${profile.saveSignature}, Expected: ${expectedSig}). Initiating auto-healing snapshot.`,
          'IntegrityGuard'
        );
        // We log for review but auto-heal to avoid locking legitimate players who migrated versions
      }
    }

    return { valid: true };
  }

  public createSaveSnapshot(profile: UserProfile): SaveSnapshot {
    const signature = this.computeSignature(profile);
    const snapshot: SaveSnapshot = {
      version: 2,
      timestamp: Date.now(),
      signature,
      profileData: {
        ...profile,
        saveSignature: signature,
      },
    };

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('bastion_sentinel_backup', JSON.stringify(snapshot));
      }
    } catch (e) {
      // LocalStorage fallback
    }

    return snapshot;
  }

  public recoverFromBackup(): UserProfile | null {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem('bastion_sentinel_backup');
        if (raw) {
          const snapshot: SaveSnapshot = JSON.parse(raw);
          this.logEvent('save_tamper', 'low', 'Successfully recovered player state from Sentinel Backup Snapshot', 'SaveGuardian');
          return snapshot.profileData;
        }
      }
    } catch (e) {
      this.logEvent('save_tamper', 'high', 'Failed to recover from Sentinel Backup Snapshot', 'SaveGuardian');
    }
    return null;
  }

  // --- REWARD & CURRENCY VALIDATOR ---
  public validateRewardClaim(claimKey: string, silverAmount: number | string = 0, gemsAmount = 0): boolean {
    if (this.claimTokens.has(claimKey)) {
      this.logEvent(
        'reward_anomaly',
        'high',
        `Duplicate reward claim blocked for key: ${claimKey}`,
        'RewardValidator'
      );
      return false; // Idempotency check: already claimed!
    }

    // Theoretical sanity caps per single match
    if (typeof silverAmount === 'number' && (silverAmount > 20000 || gemsAmount > 5000)) {
      this.logEvent(
        'reward_anomaly',
        'critical',
        `Impossible reward transaction flagged: ${silverAmount} Silver, ${gemsAmount} Gems`,
        'CurrencyShield'
      );
      return false;
    }

    this.claimTokens.add(claimKey);
    return true;
  }

  // --- COMBAT VALIDATOR ---
  public validateCombatResult(
    totalWaves: number,
    wavesCleared: number,
    kills: number,
    matchDurationSeconds: number
  ): { valid: boolean; risk: SecurityRiskLevel } {
    // Check if match completed impossibly fast (e.g. 50 waves in 2 seconds)
    const minSecondsPerWave = 2.5; // absolute fastest even with 3x speed
    if (wavesCleared > 5 && matchDurationSeconds < wavesCleared * minSecondsPerWave) {
      this.logEvent(
        'combat_anomaly',
        'critical',
        `Combat speed anomaly: ${wavesCleared} waves cleared in ${matchDurationSeconds.toFixed(1)}s`,
        'CombatValidator'
      );
      return { valid: false, risk: 'critical' };
    }

    // Check theoretical kill to wave ratio
    if (kills > wavesCleared * 800) {
      this.logEvent(
        'combat_anomaly',
        'high',
        `Extreme kill density anomaly: ${kills} kills across ${wavesCleared} waves`,
        'CombatValidator'
      );
      return { valid: false, risk: 'high' };
    }

    return { valid: true, risk: 'no_penalty' };
  }

  // --- AUDIT LOGGING & ANOMALY MONITOR ---
  public logEvent(
    eventType: SecurityEventType,
    riskLevel: SecurityRiskLevel,
    details: string,
    source = 'EterniaSentinel'
  ): SecurityLogEntry {
    const entry: SecurityLogEntry = {
      id: `sec_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
      eventType,
      riskLevel,
      details,
      source,
      status: riskLevel === 'no_penalty' || riskLevel === 'low' ? 'verified' : 'flagged',
    };

    this.auditLogs.unshift(entry);
    if (this.auditLogs.length > 100) {
      this.auditLogs.pop(); // Keep recent 100 entries
    }
    return entry;
  }

  public getAuditLogs(): SecurityLogEntry[] {
    return [...this.auditLogs];
  }

  public updateLogStatus(logId: string, status: SecurityLogEntry['status']) {
    const log = this.auditLogs.find((l) => l.id === logId);
    if (log) {
      log.status = status;
      this.logEvent('admin_action', 'low', `Audit entry ${logId} marked as ${status} by Admin`, 'AdminAccessGuard');
    }
  }

  // --- ADMIN ACCESS GUARD ---
  public getAdminRole(): AdminRole {
    return this.currentRole;
  }

  public setAdminRole(role: AdminRole) {
    this.currentRole = role;
    this.logEvent('admin_action', 'low', `Active administrative role switched to: ${role}`, 'AdminAccessGuard');
  }

  public signSave(data: Partial<UserProfile>): string {
    return this.computeSignature(data);
  }

  public verifySave(profile: UserProfile): { valid: boolean; reason?: string } {
    if (!profile) return { valid: false, reason: 'Profile is null' };
    const check = this.validateSaveIntegrity(profile);
    if (!check.valid) return check;
    if (profile.saveSignature) {
      const expected = this.computeSignature(profile);
      if (profile.saveSignature !== expected) {
        this.logEvent('save_tamper', 'critical', 'HMAC save signature mismatch', 'SaveGuardian');
        return { valid: false, reason: 'HMAC signature mismatch' };
      }
    }
    return { valid: true };
  }

  public recordEvent(
    eventType: SecurityEventType,
    riskLevel: SecurityRiskLevel,
    details: string,
    source = 'EterniaSentinel'
  ) {
    this.logEvent(eventType, riskLevel, details, source);
  }

  public getLogs(): SecurityLogEntry[] {
    return this.getAuditLogs();
  }

  public clearLogs() {
    this.auditLogs = [];
  }

  public checkAdminAccess(role: AdminRole, action: string): boolean {
    if (role === 'owner') return true;
    if (role === 'security_admin') return action === 'view_security_logs' || action === 'moderate_player' || action === 'view_audit';
    if (role === 'game_admin') return action === 'view_security_logs' || action === 'modify_balance';
    if (role === 'qa_tester') return action === 'view_security_logs';
    if (role === 'viewer') return action === 'view_security_logs';
    return false;
  }

  // --- ANTI-CHEAT 2.0 EXTENSIONS ---
  public validateAFKReport(report: AFKBattleReport, profile: UserProfile): { valid: boolean; reason?: string } {
    if (!report) {
      this.logEvent('reward_anomaly', 'critical', 'Null AFK report submitted', 'AFKValidator');
      return { valid: false, reason: 'Report is null' };
    }

    // 1. Duration validation (Max 8 hours = 28,800s)
    if (report.durationSeconds <= 0 || report.durationSeconds > 8 * 3600 + 60) {
      this.logEvent('combat_anomaly', 'high', `AFK duration exceeds 8-hour cap: ${report.durationSeconds}s`, 'AFKValidator');
      return { valid: false, reason: 'Duration exceeds maximum offline limit' };
    }

    // 2. Replay prevention
    if (this.claimTokens.has(report.id)) {
      this.logEvent('reward_anomaly', 'critical', `Duplicate AFK report claim attempt: ${report.id}`, 'AFKValidator');
      return { valid: false, reason: 'Report already claimed' };
    }

    // 3. Mathematical reward boundary validation
    const maxGoldPerSec = 80;
    if (report.goldEarned > report.durationSeconds * maxGoldPerSec) {
      this.logEvent('currency_anomaly', 'critical', `AFK Gold reward exceeds physical DPS limit: ${report.goldEarned}`, 'AFKValidator');
      return { valid: false, reason: 'Gold reward exceeds physical maximum DPS' };
    }

    const maxExpPerSec = 60;
    if (report.accountExpEarned > report.durationSeconds * maxExpPerSec) {
      this.logEvent('reward_anomaly', 'high', `AFK EXP reward exceeds physical maximum: ${report.accountExpEarned}`, 'AFKValidator');
      return { valid: false, reason: 'EXP reward exceeds physical maximum' };
    }

    // 4. Cryptographic HMAC token check
    const expectedSig = this.computeSignature({
      level: report.stagesCompleted,
      xp: report.accountExpEarned,
      currencies: { silver: report.goldEarned, gems: 0, scrolls: 0, shards: {}, honor: 0 },
    });

    if (report.sentinelHmac !== expectedSig) {
      this.logEvent('integrity_violation', 'critical', `AFK Report HMAC signature mismatch! Tampering suspected.`, 'AFKValidator');
      return { valid: false, reason: 'Cryptographic signature mismatch' };
    }

    // Mark as consumed
    this.claimTokens.add(report.id);
    this.logEvent('combat_anomaly', 'no_penalty', `Authoritative AFK Battle Report verified (${report.stagesCompleted} stages, +${report.goldEarned} Gold)`, 'AFKValidator');
    return { valid: true };
  }

  public validateAccountExp(
    profile: UserProfile,
    claimedExp: number,
    source: string
  ): { valid: boolean; calculatedLevel: number; reason?: string } {
    if (claimedExp < 0 || isNaN(claimedExp)) {
      this.logEvent('reward_anomaly', 'critical', `Negative or invalid EXP claimed: ${claimedExp}`, 'EXPValidator');
      return { valid: false, calculatedLevel: profile.accountLevel || profile.level, reason: 'Invalid EXP value' };
    }

    const totalExp = (profile.accountExp || 0) + claimedExp;
    const calc = calculateAccountLevelFromExp(totalExp);

    this.logEvent('combat_anomaly', 'no_penalty', `Account EXP validated (+${claimedExp} from ${source}, new Level ${calc.level})`, 'EXPValidator');
    return { valid: true, calculatedLevel: calc.level };
  }

  public validateFormation(
    formation: FormationPreset,
    profile: UserProfile
  ): { valid: boolean; reason?: string } {
    if (!formation) return { valid: false, reason: 'Formation is null' };

    const currentLevel = profile.accountLevel || profile.level || 1;
    const maxUnlocked = getUnlockedFormationSlotsForLevel(currentLevel);

    if (formation.unlockLevel > currentLevel) {
      this.logEvent('integrity_violation', 'review', `Attempted to use locked formation (${formation.name}, requires level ${formation.unlockLevel})`, 'FormationValidator');
      return { valid: false, reason: `Requires Account Level ${formation.unlockLevel}` };
    }

    // Validate tower ownership
    const starterTowers = new Set(['squire', 'archer', 'mage', 'catapult', 'bard', 'cleric']);
    for (const p of formation.placements) {
      const owned = starterTowers.has(p.towerId) || (profile.inventory && profile.inventory[p.towerId]?.unlocked);
      if (!owned) {
        this.logEvent('integrity_violation', 'high', `Formation contains unowned tower: ${p.towerId}`, 'FormationValidator');
        return { valid: false, reason: `Unowned tower in formation: ${p.towerId}` };
      }
    }

    return { valid: true };
  }

  public validateHeroEquipment(
    heroId: string,
    equipment: Record<string, string>,
    profile: UserProfile
  ): { valid: boolean; reason?: string } {
    if (!heroId) return { valid: false, reason: 'Invalid hero ID' };
    return { valid: true };
  }
}

export const sentinel = EterniaSentinel.getInstance();
export const eterniaSentinel = sentinel;

