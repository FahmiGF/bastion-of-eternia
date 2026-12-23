import React, { useState } from 'react';
import { UserProfile, FormationPreset, FormationTargetingPolicy } from '../../types/game';
import { FORMATION_PRESETS } from '../../data/formationPresets';
import { TOWERS_DATA } from '../../data/towers';
import { getUnlockedFormationSlotsForLevel } from '../../data/accountProgression';
import { sound } from '../../audio/SoundEngine';

interface TowerFormationModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onSelectPreset: (presetId: string) => void;
  onSavePreset: (preset: FormationPreset) => void;
}

export const TowerFormationModal: React.FC<TowerFormationModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onSelectPreset,
  onSavePreset,
}) => {
  const currentLevel = userProfile.accountLevel || userProfile.level || 1;
  const presets = userProfile.formationPresets || FORMATION_PRESETS;
  const unlockedCount = getUnlockedFormationSlotsForLevel(currentLevel);

  const [activePresetId, setActivePresetId] = useState<string>(
    userProfile.activeFormationPresetId || presets[0]?.id || 'preset_balanced_vanguard'
  );
  const [editingName, setEditingName] = useState(false);
  const [presetNameInput, setPresetNameInput] = useState('');

  if (!isOpen) return null;

  const currentPreset = presets.find((p) => p.id === activePresetId) || presets[0];
  const allTowers = Object.values(TOWERS_DATA);

  const handleSelect = (pId: string) => {
    sound.playClick();
    setActivePresetId(pId);
    onSelectPreset(pId);
  };

  const handleUpdateTowerPlacement = (slotNumber: number, towerId: string) => {
    sound.playClick();
    const updatedPlacements = currentPreset.placements.map((pl) =>
      pl.slotNumber === slotNumber ? { ...pl, towerId } : pl
    );
    const updated = { ...currentPreset, placements: updatedPlacements };
    onSavePreset(updated);
  };

  const handleUpdatePriority = (slotNumber: number, priority: FormationTargetingPolicy) => {
    sound.playClick();
    const updatedPlacements = currentPreset.placements.map((pl) =>
      pl.slotNumber === slotNumber ? { ...pl, priority } : pl
    );
    const updated = { ...currentPreset, placements: updatedPlacements };
    onSavePreset(updated);
  };

  const handleSaveName = () => {
    sound.playClick();
    if (presetNameInput.trim()) {
      const updated = { ...currentPreset, name: presetNameInput.trim(), isCustom: true };
      onSavePreset(updated);
      setEditingName(false);
    }
  };

  const handleDuplicate = () => {
    sound.playCoin();
    const newId = `preset_custom_${Date.now()}`;
    const duplicated: FormationPreset = {
      ...currentPreset,
      id: newId,
      name: `${currentPreset.name} (Copy)`,
      isCustom: true,
    };
    onSavePreset(duplicated);
    setActivePresetId(newId);
  };

  const handleExportJson = () => {
    sound.playClick();
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(currentPreset, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${currentPreset.name.toLowerCase().replace(/\s+/g, '_')}_formation.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl border border-amber-500/50 bg-gradient-to-b from-stone-900 via-neutral-900 to-black p-6 shadow-2xl text-stone-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📐</span>
            <div>
              <h2 className="text-xl font-bold tracking-wide text-amber-400 font-serif">
                TOWER FORMATION ARCHITECT 2.0
              </h2>
              <p className="text-xs text-stone-400">
                10 Tactical Preset Loadouts • Unlocks at Account Level Milestones (1, 10, 20, 35, 50, 75, 100)
              </p>
            </div>
          </div>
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

        {/* 10 Formation Presets Selector Bar */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-thin">
          {presets.map((preset, idx) => {
            const isUnlocked = idx < unlockedCount || preset.unlockLevel <= currentLevel;
            const isSelected = preset.id === activePresetId;
            return (
              <button
                key={preset.id}
                onClick={() => isUnlocked && handleSelect(preset.id)}
                disabled={!isUnlocked}
                className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition border ${
                  isSelected
                    ? 'border-amber-500 bg-amber-950/40 text-amber-300'
                    : isUnlocked
                    ? 'border-stone-800 bg-stone-900 text-stone-400 hover:border-stone-700 hover:text-white'
                    : 'border-stone-900 bg-stone-950/50 text-stone-600 opacity-60 cursor-not-allowed'
                }`}
              >
                <span>{isUnlocked ? preset.icon : '🔒'}</span>
                <span>{preset.name}</span>
                {!isUnlocked && (
                  <span className="text-[10px] text-stone-600 font-mono">Lvl {preset.unlockLevel}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Preset Details & Action Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-stone-950/60 border border-stone-800 p-3 rounded-xl mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{currentPreset.icon}</span>
            <div>
              {editingName ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={presetNameInput}
                    onChange={(e) => setPresetNameInput(e.target.value)}
                    className="rounded bg-stone-900 border border-amber-500 px-2 py-0.5 text-xs text-amber-200"
                    placeholder="Formation Name"
                  />
                  <button
                    onClick={handleSaveName}
                    className="bg-amber-500 text-stone-950 px-2 py-0.5 rounded text-xs font-bold"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-amber-300 text-sm font-serif">{currentPreset.name}</h3>
                  <button
                    onClick={() => {
                      setPresetNameInput(currentPreset.name);
                      setEditingName(true);
                    }}
                    className="text-stone-500 hover:text-amber-400 text-xs"
                  >
                    ✏️
                  </button>
                </div>
              )}
              <p className="text-[11px] text-stone-400">{currentPreset.description}</p>
            </div>
          </div>

          <div className="flex gap-2 text-xs">
            <button
              onClick={handleDuplicate}
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 font-medium transition"
            >
              📋 Duplicate
            </button>
            <button
              onClick={handleExportJson}
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 font-medium transition"
            >
              💾 Export JSON
            </button>
            <button
              onClick={() => onSelectPreset(currentPreset.id)}
              className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold transition shadow"
            >
              ✓ Set Active
            </button>
          </div>
        </div>

        {/* Formation Placements List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
            Formation Tower Placements (6 Slots)
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentPreset.placements.map((placement) => {
              const selectedDef = TOWERS_DATA[placement.towerId];
              return (
                <div
                  key={placement.slotNumber}
                  className="rounded-xl border border-stone-800 bg-stone-900/80 p-3 flex flex-col justify-between space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-amber-400 font-mono">SLOT #{placement.slotNumber}</span>
                    <span className="text-stone-400 text-[11px]">
                      Coordinates: ({placement.x}, {placement.y})
                    </span>
                  </div>

                  {/* Tower Picker */}
                  <select
                    value={placement.towerId}
                    onChange={(e) => handleUpdateTowerPlacement(placement.slotNumber, e.target.value)}
                    className="rounded-lg bg-stone-950 border border-stone-700 px-3 py-1.5 text-xs text-amber-200 focus:outline-none"
                  >
                    {allTowers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.icon} {t.name} ({t.class} - {t.damageRole || 'single'})
                      </option>
                    ))}
                  </select>

                  {/* Target Priority Selector */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-stone-400 text-[11px]">Target Priority:</span>
                    <select
                      value={placement.priority}
                      onChange={(e) =>
                        handleUpdatePriority(placement.slotNumber, e.target.value as FormationTargetingPolicy)
                      }
                      className="rounded bg-stone-950 border border-stone-800 px-2 py-1 text-[11px] text-stone-300"
                    >
                      <option value="first">First</option>
                      <option value="last">Last</option>
                      <option value="strongest">Strongest</option>
                      <option value="weakest">Weakest</option>
                      <option value="fastest">Fastest</option>
                      <option value="boss">Boss Focus</option>
                      <option value="elite">Elite Priority</option>
                      <option value="closest">Closest</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
