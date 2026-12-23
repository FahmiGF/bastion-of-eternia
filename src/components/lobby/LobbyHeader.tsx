import React from 'react';
import { useGame } from '../../context/GameContext';
import { Volume2, VolumeX, Settings, Trophy, BookOpen, Award } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface LobbyHeaderProps {
  onOpenSettings: () => void;
  onOpenLeaderboard: () => void;
  onOpenAchievements: () => void;
  onOpenIndex: () => void;
}

export const LobbyHeader: React.FC<LobbyHeaderProps> = ({
  onOpenSettings,
  onOpenLeaderboard,
  onOpenAchievements,
  onOpenIndex,
}) => {
  const { profile } = useGame();
  const [isMuted, setIsMuted] = React.useState(false);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    sound.setMuted(next);
  };

  return (
    <header className="w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-700/80 px-4 py-3 flex items-center justify-between shadow-lg sticky top-0 z-30">
      {/* Player Profile & Level */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-amber-900 border-2 border-amber-400/80 flex items-center justify-center text-2xl shadow-md">
          {profile.avatar}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-100 text-sm tracking-wide">{profile.name}</span>
            <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-semibold">
              Lv. {profile.level}
            </span>
          </div>
          <div className="text-[11px] text-amber-400/90 font-bold tracking-wide">
            {profile.title}
          </div>
          {/* XP Progress */}
          <div className="w-32 bg-slate-800 rounded-full h-1 mt-1 overflow-hidden border border-slate-700">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${(profile.xp / 500) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Currencies Bar */}
      <div className="flex items-center gap-2 md:gap-4 overflow-x-auto py-1">
        {/* Silver Coins */}
        <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-lg shadow-inner">
          <span className="text-lg">🪙</span>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-semibold uppercase leading-none">Silver</span>
            <span className="text-sm font-extrabold text-amber-200">{profile.currencies.silver.toLocaleString()}</span>
          </div>
        </div>

        {/* Royal Gems */}
        <div className="flex items-center gap-1.5 bg-slate-800/90 border border-purple-900/50 px-3 py-1.5 rounded-lg shadow-inner">
          <span className="text-lg">💎</span>
          <div className="flex flex-col">
            <span className="text-[10px] text-purple-300 font-semibold uppercase leading-none">Gems</span>
            <span className="text-sm font-extrabold text-purple-200">{profile.currencies.gems.toLocaleString()}</span>
          </div>
        </div>

        {/* Summon Scrolls */}
        <div className="flex items-center gap-1.5 bg-slate-800/90 border border-amber-900/50 px-3 py-1.5 rounded-lg shadow-inner">
          <span className="text-lg">📜</span>
          <div className="flex flex-col">
            <span className="text-[10px] text-amber-400 font-semibold uppercase leading-none">Scrolls</span>
            <span className="text-sm font-extrabold text-amber-300">{profile.currencies.scrolls.toLocaleString()}</span>
          </div>
        </div>

        {/* Honor (PvP) */}
        <button
          onClick={onOpenLeaderboard}
          className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-700/80 border border-cyan-800/60 px-3 py-1.5 rounded-lg transition-all"
        >
          <Trophy className="w-4 h-4 text-cyan-400" />
          <div className="flex flex-col items-start">
            <span className="text-[10px] text-cyan-300 font-semibold uppercase leading-none">{profile.pvpRank}</span>
            <span className="text-sm font-extrabold text-cyan-100">{profile.pvpMMR} MMR</span>
          </div>
        </button>
      </div>

      {/* Control Actions & Navigation Buttons */}
      <div className="flex items-center gap-2">
        {/* Achievements Modal */}
        <button
          onClick={onOpenAchievements}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition"
          title="Achievements & Deeds"
        >
          <Award className="w-5 h-5" />
        </button>

        {/* Codex / Index */}
        <button
          onClick={onOpenIndex}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 transition"
          title="Archives & Bestiary Index"
        >
          <BookOpen className="w-5 h-5" />
        </button>

        {/* Audio Mute */}
        <button
          onClick={toggleMute}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-emerald-400" />}
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
          title="Settings"
        >
          <Settings className="w-5 h-5 text-slate-300" />
        </button>
      </div>
    </header>
  );
};
