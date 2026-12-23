import React, { useState } from 'react';
import { Play, Shield, Sparkles, BookOpen, ShoppingBag, Trophy, Flame, Users, Swords, Award, Compass } from 'lucide-react';
import { MAPS_DATA } from '../../data/maps';
import { useGame } from '../../context/GameContext';
import { sound } from '../../audio/SoundEngine';

interface MainMenuProps {
  onStartCampaign: (mapId: string, difficulty: 'easy' | 'medium' | 'hard' | 'nightmare') => void;
  onStartEndless: (mapId: string) => void;
  onStartPvP: (isOnline: boolean) => void;
  onOpenCollection: () => void;
  onOpenSummon: () => void;
  onOpenTechTree: () => void;
  onOpenShop: () => void;
  onOpenLeaderboard: () => void;
  onOpenAchievements: () => void;
  onOpenIndex: () => void;
  onOpenCampaignSaga: () => void;
  onOpenSkinsShop: () => void;
  onOpenMultiplayer: () => void;
  onOpenEvents: () => void;
  onOpenNPCQuests: () => void;
  onOpenCrafting: () => void;
  onOpenForgottenArchives: () => void;
  onOpenSentinelAdmin: () => void;
  onOpenBestiary?: () => void;
  onOpenBossArchive?: () => void;
  onOpenSpellbook?: () => void;
  onOpenAlchemy?: () => void;
  onOpenCodex?: () => void;
  // Expansion IV - AFK, Hero Customization, Formations & Progression
  onOpenAFKLobby?: () => void;
  onOpenHeroCustomization?: () => void;
  onOpenHeroDeployment?: () => void;
  onOpenTowerFormations?: () => void;
  onOpenAccountProgression?: () => void;
  onOpenTowerSpellLoadout?: () => void;
  // Expansion V - Bastion Command, Map Editor 2.0 & Settings 2.0
  onOpenAdminControlCenter?: () => void;
  onOpenMapEditor?: () => void;
  onOpenSettingsExpansion?: () => void;
  // Expansion VI - Tower Collection Showcase & Engine 4.0
  onOpenTowerShowcase?: () => void;
  // Expansion VII - Tower Leveling 2.0 & Ascendant Kingdoms
  onOpenTowerLeveling?: () => void;
  onOpenHeroEquipment?: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  onStartCampaign,
  onStartEndless,
  onStartPvP,
  onOpenCollection,
  onOpenSummon,
  onOpenTechTree,
  onOpenShop,
  onOpenLeaderboard,
  onOpenAchievements,
  onOpenIndex,
  onOpenCampaignSaga,
  onOpenSkinsShop,
  onOpenMultiplayer,
  onOpenEvents,
  onOpenNPCQuests,
  onOpenCrafting,
  onOpenForgottenArchives,
  onOpenSentinelAdmin,
  onOpenBestiary,
  onOpenBossArchive,
  onOpenSpellbook,
  onOpenAlchemy,
  onOpenCodex,
  onOpenAFKLobby,
  onOpenHeroCustomization,
  onOpenHeroDeployment,
  onOpenTowerFormations,
  onOpenAccountProgression,
  onOpenTowerSpellLoadout,
  onOpenAdminControlCenter,
  onOpenMapEditor,
  onOpenSettingsExpansion,
  onOpenTowerShowcase,
  onOpenTowerLeveling,
  onOpenHeroEquipment,
}) => {
  const { profile, getActiveFactionSynergies } = useGame();
  const [showModeModal, setShowModeModal] = useState(false);
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedMapId, setSelectedMapId] = useState<string>('kingdom_fields');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard' | 'nightmare'>('medium');
  const [selectedModeType, setSelectedModeType] = useState<'campaign' | 'endless' | 'pvp'>('campaign');

  const activeSynergies = getActiveFactionSynergies(profile.loadout.pve);

  const handleLaunchGame = () => {
    sound.playWaveHorn();
    if (selectedModeType === 'campaign') {
      onStartCampaign(selectedMapId, selectedDifficulty);
    } else if (selectedModeType === 'endless') {
      onStartEndless(selectedMapId);
    } else {
      onStartPvP(false);
    }
    setShowModeModal(false);
  };

  const zones = [
    { id: 'all', label: 'All Battlefields' },
    { id: 'Zone 1: Kingdom Heartlands', label: 'Zone 1: Heartlands' },
    { id: 'Zone 2: Whispering Forest', label: 'Zone 2: Forest' },
    { id: 'Zone 3: Frostpeak Glaciers', label: 'Zone 3: Glaciers' },
    { id: 'Zone 4: Infernal Caldera', label: 'Zone 4: Infernal' },
    { id: 'Zone 5: Celestial Void', label: 'Zone 5: Void' },
  ];

  const filteredMaps = Object.values(MAPS_DATA).filter((m) => {
    if (selectedZone === 'all') return true;
    return m.zone === selectedZone;
  });

  return (
    <div className="w-full flex flex-col items-center gap-6 mt-2">
      {/* Active Faction Synergies Banner (From Equipped Deck) */}
      {activeSynergies.length > 0 && (
        <div className="w-full max-w-4xl bg-slate-900/90 border border-amber-500/40 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 shadow-md">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <span>🛡️</span> Active Faction Synergies:
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeSynergies.map((syn) => (
              <div
                key={syn.faction}
                className="bg-slate-950/80 border border-slate-700 px-2.5 py-1 rounded-lg text-xs flex items-center gap-1.5"
                title={syn.activePerks.join('\n')}
              >
                <span>{syn.icon}</span>
                <span className="font-extrabold text-slate-200">{syn.name} ({syn.count})</span>
                <span className="text-[10px] text-amber-300 font-bold ml-1 bg-amber-950/80 px-1.5 py-0.2 rounded">
                  {syn.activePerks.length} Perk Active
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Primary Hero Play Callout Row */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* Campaign Saga Button */}
        <button
          onClick={() => {
            sound.playWaveHorn();
            onOpenCampaignSaga();
          }}
          className="px-8 py-5 rounded-2xl bg-gradient-to-r from-red-700 via-amber-600 to-amber-500 hover:from-red-600 hover:to-amber-400 text-white font-black text-xl md:text-2xl tracking-wider shadow-[0_0_35px_rgba(220,38,38,0.5)] hover:shadow-[0_0_50px_rgba(245,158,11,0.8)] border-2 border-amber-300 flex items-center gap-3 transform transition-all hover:-translate-y-1 active:scale-95 cursor-pointer"
        >
          <BookOpen className="w-7 h-7 text-amber-200" />
          <span>CAMPAIGN SAGA (40 CHAPTERS)</span>
        </button>

        {/* Special Events Button */}
        <button
          onClick={() => {
            sound.playWaveHorn();
            onOpenEvents();
          }}
          className="px-8 py-5 rounded-2xl bg-gradient-to-r from-purple-700 via-rose-600 to-amber-500 hover:from-purple-600 hover:to-amber-400 text-white font-black text-xl md:text-2xl tracking-wider shadow-[0_0_35px_rgba(225,29,72,0.5)] hover:shadow-[0_0_50px_rgba(244,63,94,0.8)] border-2 border-amber-300 flex items-center gap-3 transform transition-all hover:-translate-y-1 active:scale-95 cursor-pointer"
        >
          <span className="text-2xl animate-bounce">🔥</span>
          <span>SPECIAL EVENTS</span>
          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-red-500 text-white shadow ml-1">
            HOT
          </span>
        </button>

        {/* Quick Play Button */}
        <button
          onClick={() => {
            sound.playWaveHorn();
            setShowModeModal(true);
          }}
          className="px-10 py-5 rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-black text-xl md:text-2xl tracking-wider shadow-[0_0_35px_rgba(245,158,11,0.5)] hover:shadow-[0_0_50px_rgba(245,158,11,0.8)] border-2 border-amber-300 flex items-center gap-3 transform transition-all hover:-translate-y-1 active:scale-95 cursor-pointer"
        >
          <Play className="w-7 h-7 fill-slate-950 text-slate-950" />
          <span>CUSTOM BATTLE</span>
        </button>
      </div>

      {/* Main Hub Grid Navigation */}
      <div className="w-full max-w-5xl grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3 px-2">
        {/* Campaign Saga */}
        <button
          onClick={() => {
            sound.playWaveHorn();
            onOpenCampaignSaga();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-700/60 hover:border-amber-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            📖
          </div>
          <span className="font-bold text-xs text-amber-200">Saga</span>
          <span className="text-[10px] text-amber-400/80">40 Chapters</span>
        </button>

        {/* Collection / Barracks */}
        <button
          onClick={() => {
            sound.playCoin();
            onOpenCollection();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 hover:border-amber-500/50 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-950/60 border border-blue-500/30 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            🛡️
          </div>
          <span className="font-bold text-xs text-slate-200">Collection</span>
          <span className="text-[10px] text-slate-400">Towers & Deck</span>
        </button>

        {/* Summon Portal (Gacha) */}
        <button
          onClick={() => {
            sound.playGachaReveal('rare');
            onOpenSummon();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-purple-800/60 hover:border-purple-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            ✨
          </div>
          <span className="font-bold text-xs text-purple-200">Summon</span>
          <span className="text-[10px] text-purple-400">Gacha Portal</span>
        </button>

        {/* Wardrobe (Skins Shop) */}
        <button
          onClick={() => {
            sound.playCoin();
            onOpenSkinsShop();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-800/60 hover:border-amber-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            👑
          </div>
          <span className="font-bold text-xs text-amber-200">Wardrobe</span>
          <span className="text-[10px] text-amber-400/80">Skins & Crests</span>
        </button>

        {/* Multiplayer & Siege Duel Hub */}
        <button
          onClick={() => {
            sound.playWaveHorn();
            onOpenMultiplayer();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-red-800/60 hover:border-red-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-red-950/60 border border-red-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            ⚔️
          </div>
          <span className="font-bold text-xs text-red-200">Multiplayer</span>
          <span className="text-[10px] text-red-400">PvP & Co-op</span>
        </button>

        {/* Kingdom Tech Tree */}
        <button
          onClick={() => {
            sound.playCoin();
            onOpenTechTree();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-800/60 hover:border-amber-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            📜
          </div>
          <span className="font-bold text-xs text-amber-200">Kingdom</span>
          <span className="text-[10px] text-amber-400">Knowledge</span>
        </button>

        {/* Achievements */}
        <button
          onClick={() => {
            sound.playCoin();
            onOpenAchievements();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-700/60 hover:border-amber-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            🏆
          </div>
          <span className="font-bold text-xs text-amber-200">Deeds</span>
          <span className="text-[10px] text-amber-400">Achievements</span>
        </button>

        {/* Archives / Codex Index */}
        <button
          onClick={() => {
            sound.playCoin();
            onOpenIndex();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-blue-800/60 hover:border-blue-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-950/60 border border-blue-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            📚
          </div>
          <span className="font-bold text-xs text-blue-200">Archives</span>
          <span className="text-[10px] text-blue-400">Codex & Lore</span>
        </button>

        {/* NPC Citadel & Quests */}
        <button
          onClick={() => {
            sound.playCoin();
            onOpenNPCQuests();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-800/60 hover:border-amber-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            🏰
          </div>
          <span className="font-bold text-xs text-amber-200">Citadel</span>
          <span className="text-[10px] text-amber-400">NPCs & Quests</span>
        </button>

        {/* Royal Workshop / Crafting */}
        <button
          onClick={() => {
            sound.playSword();
            onOpenCrafting();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-emerald-800/60 hover:border-emerald-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            ⚒️
          </div>
          <span className="font-bold text-xs text-emerald-200">Workshop</span>
          <span className="text-[10px] text-emerald-400">Craft Equipment</span>
        </button>

        {/* Forgotten Secrets & Relics */}
        <button
          onClick={() => {
            sound.playMagic();
            onOpenForgottenArchives();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-purple-800/60 hover:border-purple-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            ✨
          </div>
          <span className="font-bold text-xs text-purple-200">Secrets</span>
          <span className="text-[10px] text-purple-400">Relics & Bosses</span>
        </button>

        {/* Eternia Sentinel Cybersecurity */}
        <button
          onClick={() => {
            sound.playMagic();
            onOpenSentinelAdmin();
          }}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-indigo-800/60 hover:border-indigo-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
            🛡️
          </div>
          <span className="font-bold text-xs text-indigo-200">Sentinel</span>
          <span className="text-[10px] text-indigo-400">Security & RBAC</span>
        </button>

        {/* Grand Bestiary (50 Mobs) */}
        {onOpenBestiary && (
          <button
            onClick={() => {
              sound.playMagic();
              onOpenBestiary();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-emerald-800/60 hover:border-emerald-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              📖
            </div>
            <span className="font-bold text-xs text-emerald-200">Bestiary</span>
            <span className="text-[10px] text-emerald-400">50 Monsters</span>
          </button>
        )}

        {/* Eternal Boss Archive (30 Bosses) */}
        {onOpenBossArchive && (
          <button
            onClick={() => {
              sound.playWaveHorn();
              onOpenBossArchive();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-rose-800/60 hover:border-rose-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-rose-950/60 border border-rose-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              👑
            </div>
            <span className="font-bold text-xs text-rose-200">Boss Archive</span>
            <span className="text-[10px] text-rose-400">30 Titans</span>
          </button>
        )}

        {/* Tower Spellbook */}
        {onOpenSpellbook && (
          <button
            onClick={() => {
              sound.playMagic();
              onOpenSpellbook();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-sky-800/60 hover:border-sky-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-sky-950/60 border border-sky-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              📜
            </div>
            <span className="font-bold text-xs text-sky-200">Spellbook</span>
            <span className="text-[10px] text-sky-400">Tower Spells</span>
          </button>
        )}

        {/* Battle Alchemy & Potions */}
        {onOpenAlchemy && (
          <button
            onClick={() => {
              sound.playMagic();
              onOpenAlchemy();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-teal-800/60 hover:border-teal-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-teal-950/60 border border-teal-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              🧪
            </div>
            <span className="font-bold text-xs text-teal-200">Alchemy</span>
            <span className="text-[10px] text-teal-400">20 Potions</span>
          </button>
        )}

        {/* Eternia Codex (Grand Index) */}
        {onOpenCodex && (
          <button
            onClick={() => {
              sound.playMagic();
              onOpenCodex();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-800/60 hover:border-amber-400/80 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              🌌
            </div>
            <span className="font-bold text-xs text-amber-200">Codex</span>
            <span className="text-[10px] text-amber-400">Grand Index</span>
          </button>
        )}

        {/* EXPANSION IV: Auto-Battle (AFK Mode) */}
        {onOpenAFKLobby && (
          <button
            onClick={() => {
              sound.playWaveHorn();
              onOpenAFKLobby();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-yellow-600/70 hover:border-yellow-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-yellow-950/60 border border-yellow-500/50 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              🤖
            </div>
            <span className="font-bold text-xs text-yellow-200">Auto-Battle</span>
            <span className="text-[10px] text-yellow-400 font-semibold">AFK Mode</span>
          </button>
        )}

        {/* EXPANSION IV: Hero Wardrobe & Cosmetics */}
        {onOpenHeroCustomization && (
          <button
            onClick={() => {
              sound.playClick();
              onOpenHeroCustomization();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-pink-700/60 hover:border-pink-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-pink-950/60 border border-pink-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              🪞
            </div>
            <span className="font-bold text-xs text-pink-200">Wardrobe</span>
            <span className="text-[10px] text-pink-400">Hero Cosmetics</span>
          </button>
        )}

        {/* EXPANSION IV: Multi-Hero Deployment */}
        {onOpenHeroDeployment && (
          <button
            onClick={() => {
              sound.playSword();
              onOpenHeroDeployment();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-red-700/60 hover:border-red-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-red-950/60 border border-red-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              ⚔️
            </div>
            <span className="font-bold text-xs text-red-200">Commanders</span>
            <span className="text-[10px] text-red-400">1-10 Hero Slots</span>
          </button>
        )}

        {/* EXPANSION IV: Tower Formations 2.0 */}
        {onOpenTowerFormations && (
          <button
            onClick={() => {
              sound.playClick();
              onOpenTowerFormations();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-cyan-700/60 hover:border-cyan-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              📐
            </div>
            <span className="font-bold text-xs text-cyan-200">Formations</span>
            <span className="text-[10px] text-cyan-400">10 Presets</span>
          </button>
        )}

        {/* EXPANSION IV: Account Levels 1-100 */}
        {onOpenAccountProgression && (
          <button
            onClick={() => {
              sound.playCoin();
              onOpenAccountProgression();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-600/70 hover:border-amber-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              👑
            </div>
            <span className="font-bold text-xs text-amber-200">Progression</span>
            <span className="text-[10px] text-amber-400">Lvl 1-100 Roadmap</span>
          </button>
        )}

        {/* EXPANSION IV: Spell Loadouts */}
        {onOpenTowerSpellLoadout && (
          <button
            onClick={() => {
              sound.playMagic();
              onOpenTowerSpellLoadout();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-purple-700/60 hover:border-purple-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              🔮
            </div>
            <span className="font-bold text-xs text-purple-200">Spells 2.0</span>
            <span className="text-[10px] text-purple-400">Equip Spells</span>
          </button>
        )}

        {/* EXPANSION V: Bastion Command (Admin Center) */}
        {onOpenAdminControlCenter && (
          <button
            onClick={() => {
              sound.playMagic();
              onOpenAdminControlCenter();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-600 hover:border-amber-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-950/70 border border-amber-500/60 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              🛡️
            </div>
            <span className="font-bold text-xs text-amber-200">Bastion Command</span>
            <span className="text-[10px] text-amber-400 font-semibold">Admin Center</span>
          </button>
        )}

        {/* EXPANSION V: Map Editor 2.0 */}
        {onOpenMapEditor && (
          <button
            onClick={() => {
              sound.playClick();
              onOpenMapEditor();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-cyan-600 hover:border-cyan-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-cyan-950/70 border border-cyan-500/60 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              🗺️
            </div>
            <span className="font-bold text-xs text-cyan-200">Map Editor 2.0</span>
            <span className="text-[10px] text-cyan-400 font-semibold">Create Levels</span>
          </button>
        )}

        {/* EXPANSION V: Settings & Accessibility 2.0 */}
        {onOpenSettingsExpansion && (
          <button
            onClick={() => {
              sound.playClick();
              onOpenSettingsExpansion();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-indigo-600 hover:border-indigo-400 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-950/70 border border-indigo-500/60 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              ⚙️
            </div>
            <span className="font-bold text-xs text-indigo-200">Settings 2.0</span>
            <span className="text-[10px] text-indigo-400 font-semibold">Audio & Visuals</span>
          </button>
        )}

        {/* EXPANSION VI: Tower Collection Showcase */}
        {onOpenTowerShowcase && (
          <button
            onClick={() => {
              sound.playClick();
              onOpenTowerShowcase();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-500 hover:border-amber-300 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-950/70 border border-amber-500/60 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              ✨
            </div>
            <span className="font-bold text-xs text-amber-200">Showcase</span>
            <span className="text-[10px] text-amber-400 font-semibold">26 Collections</span>
          </button>
        )}

        {/* EXPANSION VII: Tower Leveling 2.0 & Stat Allocation */}
        {onOpenTowerLeveling && (
          <button
            onClick={() => {
              sound.playClick();
              onOpenTowerLeveling();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-emerald-500 hover:border-emerald-300 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-950/70 border border-emerald-500/60 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              🏰
            </div>
            <span className="font-bold text-xs text-emerald-200">Leveling 2.0</span>
            <span className="text-[10px] text-emerald-400 font-semibold">Stats & Awakening</span>
          </button>
        )}

        {/* EXPANSION VII: Hero Equipment Armory */}
        {onOpenHeroEquipment && (
          <button
            onClick={() => {
              sound.playClick();
              onOpenHeroEquipment();
            }}
            className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/90 border border-amber-500 hover:border-amber-300 shadow-lg transition-all group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-950/70 border border-amber-500/60 flex items-center justify-center text-xl group-hover:scale-110 transition-transform mb-1">
              ⚔️
            </div>
            <span className="font-bold text-xs text-amber-200">Hero Armory</span>
            <span className="text-[10px] text-amber-400 font-semibold">8 Slots & Sets</span>
          </button>
        )}
      </div>

      {/* Mode & Map Selection Modal */}
      {showModeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-slate-900 border-2 border-amber-600/50 rounded-2xl p-6 shadow-2xl flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center gap-2">
                <Swords className="w-6 h-6 text-amber-400" />
                <h2 className="text-xl font-black text-amber-300 font-fantasy tracking-wide">CHOOSE BATTLE MODE</h2>
              </div>
              <button
                onClick={() => setShowModeModal(false)}
                className="text-slate-400 hover:text-slate-100 text-2xl font-bold px-2"
              >
                ✕
              </button>
            </div>

            {/* Mode Tabs */}
            <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setSelectedModeType('campaign')}
                className={`py-2 rounded-lg font-bold text-sm transition-all ${
                  selectedModeType === 'campaign'
                    ? 'bg-amber-600 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Campaign
              </button>
              <button
                onClick={() => setSelectedModeType('endless')}
                className={`py-2 rounded-lg font-bold text-sm transition-all ${
                  selectedModeType === 'endless'
                    ? 'bg-purple-600 text-white shadow-md font-black'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Endless Mode
              </button>
              <button
                onClick={() => setSelectedModeType('pvp')}
                className={`py-2 rounded-lg font-bold text-sm transition-all ${
                  selectedModeType === 'pvp'
                    ? 'bg-red-600 text-white shadow-md font-black'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Siege Duel (PvP)
              </button>
            </div>

            {selectedModeType !== 'pvp' ? (
              <>
                {/* Zone Filter Tabs */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-amber-400" /> Filter by Kingdom Zone
                    </span>
                  </div>
                  <div className="flex gap-1.5 pb-2 overflow-x-auto">
                    {zones.map((z) => (
                      <button
                        key={z.id}
                        onClick={() => setSelectedZone(z.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                          selectedZone === z.id
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                      >
                        {z.label}
                      </button>
                    ))}
                  </div>

                  {/* Maps Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                    {filteredMaps.map((map) => {
                      const isSel = selectedMapId === map.id;
                      return (
                        <div
                          key={map.id}
                          onClick={() => setSelectedMapId(map.id)}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                            isSel
                              ? 'bg-amber-950/40 border-amber-400 shadow-md ring-1 ring-amber-400'
                              : 'bg-slate-800/60 border-slate-700 hover:border-slate-500'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-slate-100">{map.name}</span>
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700">
                              {map.difficulty}
                            </span>
                          </div>
                          <span className="text-[11px] text-amber-400/80 font-semibold block mt-0.5">{map.zone}</span>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-2">{map.description}</p>
                          <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-300">
                            <span>🌊 {map.totalWaves} Waves</span>
                            <span>💰 {map.startingGold} Gold</span>
                            <span>❤️ {map.startingLives} Lives</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Difficulty Selector (For Campaign) */}
                {selectedModeType === 'campaign' && (
                  <div>
                    <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Difficulty</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'easy', label: "Squire's Trial", color: 'border-emerald-500 text-emerald-300' },
                        { id: 'medium', label: "Knight's Oath", color: 'border-blue-500 text-blue-300' },
                        { id: 'hard', label: "Champion's Burden", color: 'border-amber-500 text-amber-300' },
                        { id: 'nightmare', label: "Demon's Gauntlet", color: 'border-red-500 text-red-300' },
                      ].map((diff) => (
                        <button
                          key={diff.id}
                          onClick={() => setSelectedDifficulty(diff.id as any)}
                          className={`p-2 rounded-lg text-xs font-bold border transition-all ${diff.color} ${
                            selectedDifficulty === diff.id ? 'bg-slate-800 ring-2 ring-white/40 shadow-md' : 'opacity-60 hover:opacity-100'
                          }`}
                        >
                          {diff.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* PvP Description */
              <div className="bg-red-950/30 border border-red-800/60 rounded-xl p-4 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-red-400 font-bold">
                  <Flame className="w-5 h-5" />
                  <span>Siege Duel (BTD Battles Mechanics)</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Both players defend identical lanes. In addition to building towers, you can spend Gold to send Raiders (Goblins, Skeletons, Orcs, Wyverns, Titans) to your opponent! Every raider sent permanently increases your Gold Income. The first player whose castle life reaches 0 loses!
                </p>
                <div className="flex items-center justify-between text-xs text-amber-300 font-bold bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <span>Match Type: Real-time Duel vs Adaptive Smart AI or Online WebSocket</span>
                  <span>🏆 Ranked Honor</span>
                </div>
              </div>
            )}

            {/* Launch Button */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-700">
              <button
                onClick={() => setShowModeModal(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleLaunchGame}
                className="px-8 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-base font-extrabold shadow-lg flex items-center gap-2 transform transition-transform active:scale-95"
              >
                <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
                <span>START MATCH</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
