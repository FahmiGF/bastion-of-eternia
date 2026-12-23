import React, { useState } from 'react';
import {
  UserProfile,
  FormationPreset,
  AFKAutomationSettings,
  FormationTargetingPolicy,
  FormationUpgradePolicy,
} from '../../types/game';
import { FORMATION_PRESETS } from '../../data/formationPresets';
import { AFKSimulator, DEFAULT_AFK_SETTINGS } from '../../engine/AFKSimulator';
import { sound } from '../../audio/SoundEngine';

interface AFKLobbyModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateSettings: (settings: AFKAutomationSettings) => void;
  onStartActiveAutoBattle: (formation: FormationPreset, settings: AFKAutomationSettings) => void;
  onSimulateOffline: (formation: FormationPreset, settings: AFKAutomationSettings, elapsedSeconds: number) => void;
}

export const AFKLobbyModal: React.FC<AFKLobbyModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateSettings,
  onStartActiveAutoBattle,
  onSimulateOffline,
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    userProfile.activeFormationPresetId || 'preset_balanced_vanguard'
  );
  const [settings, setSettings] = useState<AFKAutomationSettings>(
    userProfile.afkSettings || DEFAULT_AFK_SETTINGS
  );
  const [simHours, setSimHours] = useState<number>(4);

  if (!isOpen) return null;

  const presets = userProfile.formationPresets || FORMATION_PRESETS;
  const currentPreset = presets.find((p) => p.id === selectedPresetId) || presets[0];
  const dpsStats = AFKSimulator.estimateFormationDps(currentPreset, userProfile);

  const toggleSetting = (key: keyof AFKAutomationSettings) => {
    sound.playClick();
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);
    onUpdateSettings(updated);
  };

  const handleTargetPolicy = (policy: FormationTargetingPolicy) => {
    sound.playClick();
    const updated = { ...settings, targetingPolicy: policy };
    setSettings(updated);
    onUpdateSettings(updated);
  };

  const handleUpgradePolicy = (policy: FormationUpgradePolicy) => {
    sound.playClick();
    const updated = { ...settings, upgradePolicy: policy };
    setSettings(updated);
    onUpdateSettings(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl border border-amber-500/40 bg-gradient-to-b from-stone-900 via-neutral-900 to-black p-6 shadow-2xl text-stone-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🤖</span>
            <div>
              <h2 className="text-2xl font-bold tracking-wider text-amber-400 font-serif">
                ETERNAL AUTO-BATTLE LOBBY
              </h2>
              <p className="text-xs text-stone-400">
                Automated Combat, Background Simulation & Deterministic Offline Progression
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="rounded-lg bg-stone-800 px-3 py-1.5 text-sm text-stone-400 hover:bg-stone-700 hover:text-white transition"
          >
            ✕ Close
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-y-auto pr-1">
          {/* Left Column: Formation Snapshot */}
          <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4 space-y-4">
            <h3 className="text-sm font-semibold text-amber-300 uppercase tracking-wider flex items-center gap-2">
              <span>📋</span> Active Formation Snapshot
            </h3>

            {/* Formation Selector */}
            <div className="space-y-1">
              <label className="text-xs text-stone-400">Selected Formation Preset</label>
              <select
                value={selectedPresetId}
                onChange={(e) => {
                  sound.playClick();
                  setSelectedPresetId(e.target.value);
                }}
                className="w-full rounded-lg bg-stone-900 border border-stone-700 px-3 py-2 text-sm text-amber-200 focus:outline-none focus:border-amber-500"
              >
                {presets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.icon} {p.name} (Lvl {p.unlockLevel})
                  </option>
                ))}
              </select>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded-lg bg-stone-900/90 border border-stone-800 p-2.5">
                <div className="text-xs text-stone-400">Total Est. DPS</div>
                <div className="text-lg font-bold text-amber-400">{dpsStats.totalDps.toLocaleString()}</div>
              </div>
              <div className="rounded-lg bg-stone-900/90 border border-stone-800 p-2.5">
                <div className="text-xs text-stone-400">Wave Clear Rate</div>
                <div className="text-lg font-bold text-sky-400">{dpsStats.estimatedWaveClearRate}/min</div>
              </div>
              <div className="rounded-lg bg-stone-900/90 border border-stone-800 p-2.5">
                <div className="text-xs text-stone-400">AoE Splash DPS</div>
                <div className="text-base font-semibold text-orange-400">{dpsStats.splashDps.toLocaleString()}</div>
              </div>
              <div className="rounded-lg bg-stone-900/90 border border-stone-800 p-2.5">
                <div className="text-xs text-stone-400">Single-Target DPS</div>
                <div className="text-base font-semibold text-purple-400">{dpsStats.singleTargetDps.toLocaleString()}</div>
              </div>
            </div>

            {/* Towers in Formation */}
            <div>
              <div className="text-xs text-stone-400 mb-1.5">Assigned Towers & Placement:</div>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {currentPreset.placements.map((p) => (
                  <div
                    key={p.slotNumber}
                    className="flex items-center justify-between rounded-md bg-stone-900 px-2.5 py-1 text-xs border border-stone-800"
                  >
                    <span className="text-stone-300 font-medium capitalize">
                      #{p.slotNumber} {p.towerId.replace(/_/g, ' ')}
                    </span>
                    <span className="text-amber-400/80 uppercase text-[10px] font-mono">
                      Priority: {p.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Assigned Heroes */}
            <div>
              <div className="text-xs text-stone-400 mb-1">Commanding Heroes:</div>
              <div className="flex flex-wrap gap-1.5">
                {currentPreset.heroIds.map((hid) => (
                  <span
                    key={hid}
                    className="rounded-full bg-amber-950/60 border border-amber-600/40 px-2.5 py-0.5 text-xs text-amber-200 capitalize"
                  >
                    👑 {hid.replace(/_/g, ' ')}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column: Automation Policies */}
          <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4 space-y-4">
            <h3 className="text-sm font-semibold text-amber-300 uppercase tracking-wider flex items-center gap-2">
              <span>⚙️</span> Automation Toggles & Policies
            </h3>

            {/* 8 Automation Toggles */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { key: 'autoWave', label: 'Auto Wave', icon: '🌊', desc: 'Auto-starts waves' },
                { key: 'autoPlace', label: 'Auto Place', icon: '🏗️', desc: 'Auto deploys towers' },
                { key: 'autoUpgrade', label: 'Auto Upgrade', icon: '⬆️', desc: 'Auto buys upgrades' },
                { key: 'autoTarget', label: 'Auto Target', icon: '🎯', desc: 'Enforces targeting' },
                { key: 'autoSpell', label: 'Auto Spell', icon: '🔮', desc: 'Casts tower spells' },
                { key: 'autoHero', label: 'Auto Hero', icon: '👑', desc: 'Casts hero abilities' },
                { key: 'autoPotion', label: 'Auto Potion', icon: '🧪', desc: 'Uses panic potions' },
                { key: 'autoRetry', label: 'Auto Retry', icon: '🔄', desc: 'Retries on defeat' },
              ].map(({ key, label, icon, desc }) => {
                const active = Boolean(settings[key as keyof AFKAutomationSettings]);
                return (
                  <button
                    key={key}
                    onClick={() => toggleSetting(key as keyof AFKAutomationSettings)}
                    className={`flex flex-col text-left p-2 rounded-lg border transition ${
                      active
                        ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-200'
                        : 'border-stone-800 bg-stone-900/60 text-stone-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">
                        {icon} {label}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          active ? 'bg-emerald-500/30 text-emerald-300' : 'bg-stone-800 text-stone-500'
                        }`}
                      >
                        {active ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <span className="text-[10px] opacity-70 mt-0.5">{desc}</span>
                  </button>
                );
              })}
            </div>

            {/* Targeting Policy Selector */}
            <div className="space-y-1">
              <label className="text-xs text-stone-400">Targeting Policy</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {(['first', 'strongest', 'boss', 'closest'] as FormationTargetingPolicy[]).map((pol) => (
                  <button
                    key={pol}
                    onClick={() => handleTargetPolicy(pol)}
                    className={`py-1.5 px-2 rounded-md capitalize font-medium transition border ${
                      settings.targetingPolicy === pol
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                    }`}
                  >
                    {pol}
                  </button>
                ))}
              </div>
            </div>

            {/* Upgrade Policy Selector */}
            <div className="space-y-1">
              <label className="text-xs text-stone-400">Upgrade Priority Policy</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {(
                  [
                    'highest_damage',
                    'cheapest',
                    'support_first',
                    'boss_specialized',
                  ] as FormationUpgradePolicy[]
                ).map((pol) => (
                  <button
                    key={pol}
                    onClick={() => handleUpgradePolicy(pol)}
                    className={`py-1.5 px-2 rounded-md capitalize font-medium transition border text-[11px] ${
                      settings.upgradePolicy === pol
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                    }`}
                  >
                    {pol.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Execution Modes */}
          <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <span>🚀</span> Launch Auto-Battle
              </h3>

              {/* Mode A: Active Auto-Battle */}
              <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300 text-sm">Mode A: Active Auto-Battle</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded">Live Engine</span>
                </div>
                <p className="text-xs text-stone-400">
                  Runs the battle live on the canvas. AI controller automatically executes formation placement, upgrades, abilities, and wave transitions.
                </p>
                <button
                  onClick={() => {
                    sound.playWaveHorn();
                    onStartActiveAutoBattle(currentPreset, settings);
                    onClose();
                  }}
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-amber-600 to-yellow-500 font-bold text-stone-950 shadow-lg hover:from-amber-500 hover:to-yellow-400 transition"
                >
                  ⚔️ Launch Live Auto-Battle
                </button>
              </div>

              {/* Mode C: Offline Simulation */}
              <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-indigo-300 text-sm">Mode C: Offline AFK Progress</span>
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">Deterministic</span>
                </div>
                <p className="text-xs text-stone-400">
                  Simulate past or idle battle time (capped at 8 hrs). Authoritative Eternia Sentinel validates DPS and bounds before issuing rewards.
                </p>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-stone-400">Simulate:</span>
                  {[1, 2, 4, 8].map((h) => (
                    <button
                      key={h}
                      onClick={() => {
                        sound.playClick();
                        setSimHours(h);
                      }}
                      className={`px-2 py-1 rounded text-xs font-mono font-bold transition border ${
                        simHours === h
                          ? 'bg-indigo-600 border-indigo-400 text-white'
                          : 'bg-stone-900 border-stone-800 text-stone-400'
                      }`}
                    >
                      {h}h
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => {
                    sound.playCoin();
                    onSimulateOffline(currentPreset, settings, simHours * 3600);
                  }}
                  className="w-full py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 font-bold text-white shadow-lg hover:from-indigo-500 hover:to-purple-500 transition text-xs"
                >
                  ⚡ Simulate & View Battle Report
                </button>
              </div>
            </div>

            {/* Footer Notice */}
            <div className="text-[11px] text-stone-500 border-t border-stone-800 pt-3">
              🛡️ Protected by <span className="text-amber-400/80 font-medium">Eternia Sentinel 2.0</span>. Nonce verification and replay prevention active.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
