import React, { useState } from 'react';
import { UserProfile, HeroStance } from '../../types/game';
import { HEROES_DATA } from '../../data/heroes';
import { getUnlockedHeroSlotsForLevel } from '../../data/accountProgression';
import { HERO_SYNERGY_PAIRS } from '../../data/expansion7Heroes';
import { HeroEquipmentModal } from './HeroEquipmentModal';
import { sound } from '../../audio/SoundEngine';

interface HeroDeploymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateDeployment: (deployedHeroIds: string[]) => void;
}

export const HeroDeploymentModal: React.FC<HeroDeploymentModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateDeployment,
}) => {
  const currentLevel = userProfile.accountLevel || userProfile.level || 1;
  const maxSlots = 10;
  const unlockedSlotsCount = getUnlockedHeroSlotsForLevel(currentLevel);

  // Initial deployed list from preset or loadout
  const activePreset = userProfile.formationPresets?.find(
    (p) => p.id === userProfile.activeFormationPresetId
  ) || userProfile.formationPresets?.[0];

  const [deployedHeroIds, setDeployedHeroIds] = useState<string[]>(
    activePreset ? [...activePreset.heroIds] : [userProfile.loadout.hero]
  );

  const [stances, setStances] = useState<Record<number, HeroStance>>({
    0: 'aggressive',
    1: 'defensive',
    2: 'patrol',
    3: 'castle_guard',
  });

  const [autoCast, setAutoCast] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
  });

  const [equipmentModalHeroId, setEquipmentModalHeroId] = useState<string | null>(null);

  if (!isOpen) return null;

  const heroesList = Object.values(HEROES_DATA);

  const activeSynergies = HERO_SYNERGY_PAIRS.filter(
    (syn) => deployedHeroIds.includes(syn.heroIdA) && deployedHeroIds.includes(syn.heroIdB)
  );

  const handleAssignHero = (slotIndex: number, heroId: string) => {
    sound.playClick();
    const updated = [...deployedHeroIds];
    if (heroId === '') {
      updated.splice(slotIndex, 1);
    } else {
      updated[slotIndex] = heroId;
    }
    setDeployedHeroIds(updated);
    onUpdateDeployment(updated);
  };

  const handleToggleStance = (slotIndex: number, stance: HeroStance) => {
    sound.playClick();
    setStances({ ...stances, [slotIndex]: stance });
  };

  const handleToggleAutoCast = (slotIndex: number) => {
    sound.playClick();
    setAutoCast({ ...autoCast, [slotIndex]: !autoCast[slotIndex] });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-2xl border border-amber-500/50 bg-gradient-to-b from-stone-900 via-neutral-900 to-black p-6 shadow-2xl text-stone-100 flex flex-col max-h-[90vh] space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚔️</span>
            <div>
              <h2 className="text-xl font-bold tracking-wide text-amber-400 font-serif">
                MULTI-HERO BATTLEFIELD DEPLOYMENT
              </h2>
              <p className="text-xs text-stone-400">
                Deploy up to 10 Commanders Simultaneously • Unlocked via Account Level Progression
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sound.playClick();
                setEquipmentModalHeroId(deployedHeroIds[0] || 'arvandor');
              }}
              className="rounded-lg bg-amber-600/40 hover:bg-amber-500/50 border border-amber-500/50 px-3 py-1.5 text-xs text-amber-200 font-bold transition flex items-center gap-1.5"
            >
              <span>⚔️</span> Open 8-Slot Hero Armory
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="rounded-lg bg-stone-800 px-3 py-1.5 text-sm text-stone-400 hover:text-white"
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* Level & Slots Status Banner */}
        <div className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-950/20 px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-amber-300">Account Level: {currentLevel}</span>
            <span className="text-stone-400">•</span>
            <span className="text-stone-300">
              Unlocked Hero Slots: <strong className="text-amber-400">{unlockedSlotsCount}</strong> / 10
            </span>
          </div>
          <span className="text-stone-400 text-[11px]">
            Next slot unlock at Level:{' '}
            {currentLevel < 5 ? 5 : currentLevel < 10 ? 10 : currentLevel < 20 ? 20 : currentLevel < 30 ? 30 : currentLevel < 45 ? 45 : currentLevel < 60 ? 60 : currentLevel < 80 ? 80 : currentLevel < 90 ? 90 : 100}
          </span>
        </div>

        {/* Active Hero Synergies Banner */}
        {activeSynergies.length > 0 && (
          <div className="p-3 bg-purple-950/40 border border-purple-500/40 rounded-xl space-y-1">
            <div className="text-[11px] font-black uppercase text-purple-300 tracking-wider flex items-center gap-2">
              <span>✨ Active Hero Synergies ({activeSynergies.length})</span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {activeSynergies.map((syn) => (
                <div
                  key={syn.id}
                  className="px-2.5 py-1 rounded-lg bg-purple-900/40 border border-purple-400/40 text-[11px] text-purple-200 flex items-center gap-2"
                >
                  <strong className="text-amber-300">{syn.synergyName}:</strong>
                  <span>{syn.bonusDescription}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 10 Deployment Slots List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 overflow-y-auto pr-1">
          {Array.from({ length: maxSlots }).map((_, slotIdx) => {
            const isUnlocked = slotIdx < unlockedSlotsCount;
            const assignedHeroId = deployedHeroIds[slotIdx];
            const hero = assignedHeroId ? HEROES_DATA[assignedHeroId] : null;
            const stance = stances[slotIdx] || 'aggressive';
            const isAuto = autoCast[slotIdx] !== false;

            if (!isUnlocked) {
              return (
                <div
                  key={slotIdx}
                  className="rounded-xl border border-stone-800/60 bg-stone-950/40 p-4 flex items-center justify-between opacity-50"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl text-stone-600">🔒</span>
                    <div>
                      <div className="text-xs font-bold text-stone-400">Hero Slot #{slotIdx + 1}</div>
                      <div className="text-[10px] text-stone-500">Locked (Requires Account Level)</div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={slotIdx}
                className="rounded-xl border border-stone-800 bg-stone-900/80 p-3.5 flex flex-col justify-between space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-400 font-mono">
                      SLOT #{slotIdx + 1}
                    </span>
                    {hero && (
                      <span className="text-xs font-semibold text-stone-200">
                        {hero.icon} {hero.name}
                      </span>
                    )}
                  </div>

                  {/* Auto-Cast Toggle */}
                  <button
                    onClick={() => handleToggleAutoCast(slotIdx)}
                    className={`text-[10px] px-2 py-0.5 rounded font-bold transition border ${
                      isAuto
                        ? 'border-emerald-500/50 bg-emerald-950/40 text-emerald-300'
                        : 'border-stone-700 bg-stone-800 text-stone-500'
                    }`}
                  >
                    Auto-Cast: {isAuto ? 'ON' : 'OFF'}
                  </button>
                </div>

                {/* Hero Selector */}
                <select
                  value={assignedHeroId || ''}
                  onChange={(e) => handleAssignHero(slotIdx, e.target.value)}
                  className="rounded-lg bg-stone-950 border border-stone-700 px-3 py-1.5 text-xs text-amber-200 focus:outline-none"
                >
                  <option value="">-- No Commander Assigned --</option>
                  {heroesList.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.icon} {h.name} ({h.rarity.toUpperCase()})
                    </option>
                  ))}
                </select>

                {/* Tactical Stance Selector & Equipment Shortcut */}
                <div className="flex items-center justify-between text-[11px] pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-stone-400">AI:</span>
                    <div className="flex gap-1">
                      {(['aggressive', 'defensive', 'patrol', 'castle_guard'] as HeroStance[]).map((st) => (
                        <button
                          key={st}
                          onClick={() => handleToggleStance(slotIdx, st)}
                          className={`px-1.5 py-0.5 rounded capitalize transition text-[10px] border ${
                            stance === st
                              ? 'bg-amber-500/30 border-amber-500 text-amber-200 font-bold'
                              : 'bg-stone-950 border-stone-800 text-stone-400'
                          }`}
                        >
                          {st.replace(/_/g, ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {assignedHeroId && (
                    <button
                      onClick={() => {
                        sound.playClick();
                        setEquipmentModalHeroId(assignedHeroId);
                      }}
                      className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/40 border border-amber-500/40 text-[10px] text-amber-300 font-bold transition flex items-center gap-1"
                    >
                      <span>🛡️</span> Equip
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Hero Equipment Armory Modal */}
        {equipmentModalHeroId && (
          <HeroEquipmentModal
            isOpen={Boolean(equipmentModalHeroId)}
            onClose={() => setEquipmentModalHeroId(null)}
            initialHeroId={equipmentModalHeroId}
          />
        )}
      </div>
    </div>
  );
};
