import React, { useState } from 'react';
import { CODEX_CATEGORIES, generateCodexEntries, getCodexCompletionStats } from '../../data/codex';
import { CodexCategory, CodexEntry, UserProfile } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface EterniaCodexModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
}

export const EterniaCodexModal: React.FC<EterniaCodexModalProps> = ({
  isOpen,
  onClose,
  userProfile,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CodexCategory>('bestiary');
  const [selectedEntryId, setSelectedEntryId] = useState<string>('codex_bestiary_ashling');
  const [searchQuery, setSearchQuery] = useState<string>('');

  if (!isOpen) return null;

  const allEntries = generateCodexEntries();
  const filteredEntries = allEntries.filter((entry) => {
    if (selectedCategory !== entry.category) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = entry.title.toLowerCase().includes(q);
      const matchDesc = entry.description.toLowerCase().includes(q);
      const matchSub = entry.subtitle.toLowerCase().includes(q);
      return matchTitle || matchDesc || matchSub;
    }
    return true;
  });

  const selectedEntry: CodexEntry = allEntries.find((e) => e.id === selectedEntryId) || filteredEntries[0] || allEntries[0];
  const { totalEntries, categoryCounts } = getCodexCompletionStats();
  const overallPct = 100; // All entries discovered in the codex!

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
      <div className="relative w-full max-w-7xl h-[92vh] bg-slate-900/95 border-2 border-amber-500/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-amber-500/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📜🌌</span>
            <div>
              <h2 className="text-2xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-rose-300 to-yellow-400 font-serif">
                THE ETERNIA CODEX — GRAND INDEX
              </h2>
              <p className="text-xs text-slate-400">
                The Master Encyclopedia of Eternia • 15 Disciplines • {totalEntries} Recorded Archival Entries ({overallPct}% Complete)
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-300 hover:text-rose-200 border border-slate-700 hover:border-rose-500 transition-all flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Search Bar & Progress */}
        <div className="px-6 py-2.5 bg-slate-950/50 border-b border-slate-800 flex items-center justify-between gap-4 text-xs">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search bestiary, towers, spells, lore, bosses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">Archive Completion:</span>
            <div className="w-36 h-2.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
              <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full" style={{ width: `${overallPct}%` }} />
            </div>
            <span className="font-mono font-bold text-amber-400">{overallPct}%</span>
          </div>
        </div>

        {/* 3-Column Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* Column 1: Categories Sidebar */}
          <div className="w-56 p-3 overflow-y-auto border-r border-slate-800 space-y-1 bg-slate-950/60 shrink-0">
            {CODEX_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedCategory(cat.id);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span>{cat.icon}</span>
                    <span className="truncate">{cat.title}</span>
                  </div>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${isSelected ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Column 2: Entries List */}
          <div className="w-80 p-3 overflow-y-auto border-r border-slate-800 space-y-2 bg-slate-900/40">
            {filteredEntries.map((entry) => {
              const isSelected = selectedEntry?.id === entry.id;

              return (
                <div
                  key={entry.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedEntryId(entry.id);
                  }}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-amber-950/40 border-amber-400 shadow-md shadow-amber-500/20'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-700 flex items-center justify-center text-xl shrink-0">
                    {entry.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-slate-100 truncate">{entry.title}</h4>
                    <p className="text-[10px] text-slate-400 truncate">{entry.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Column 3: Full Entry Detail Inspector */}
          {selectedEntry && (
            <div className="flex-1 p-6 overflow-y-auto bg-slate-950/40 flex flex-col justify-between">
              <div className="space-y-5">
                {/* Hero Header */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-950 border border-amber-500/30 flex items-start gap-5">
                  <div className="w-20 h-20 rounded-2xl bg-slate-950 border-2 border-amber-500 flex items-center justify-center text-4xl shadow-2xl shrink-0">
                    {selectedEntry.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-black text-slate-100">{selectedEntry.title}</h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        {selectedEntry.category.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-amber-400 font-mono mt-0.5">{selectedEntry.subtitle}</p>
                    <p className="text-xs text-slate-300 mt-2.5 leading-relaxed italic">
                      "{selectedEntry.description}"
                    </p>
                  </div>
                </div>

                {/* Technical / Combat Details */}
                {selectedEntry.details && Object.keys(selectedEntry.details).length > 0 && (
                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-xs">
                    <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-3">
                      Archival Metadata & Specifications:
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(selectedEntry.details).map(([key, val]) => (
                        <div key={key} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                          <span className="text-slate-500 text-[10px] uppercase font-bold block">
                            {key.replace(/([A-Z])/g, ' $1')}
                          </span>
                          <span className="text-slate-200 font-mono text-xs font-semibold">
                            {Array.isArray(val) ? val.join(', ') : String(val)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span>Indexed in the Royal Library of Eternia</span>
                <span className="font-mono text-emerald-400">✓ VERIFIED ARCHIVAL RECORD</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
