import React, { useState } from 'react';
import { AFKBattleReport } from '../../types/game';
import { sound } from '../../audio/SoundEngine';

interface AFKReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: AFKBattleReport | null;
  onClaim: (report: AFKBattleReport) => boolean;
}

export const AFKReportModal: React.FC<AFKReportModalProps> = ({
  isOpen,
  onClose,
  report,
  onClaim,
}) => {
  const [claimed, setClaimed] = useState(false);
  const [claimError, setClaimError] = useState<string | null>(null);

  if (!isOpen || !report) return null;

  const hours = Math.floor(report.durationSeconds / 3600);
  const mins = Math.floor((report.durationSeconds % 3600) / 60);
  const secs = report.durationSeconds % 60;
  const formattedTime = `${hours}h ${mins}m ${secs}s`;

  const handleClaim = () => {
    sound.playCoin();
    const success = onClaim(report);
    if (success) {
      setClaimed(true);
      setClaimError(null);
    } else {
      setClaimError('Sentinel verification failed: Duplicate or tampered report detected!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-2xl border border-amber-500/50 bg-gradient-to-b from-stone-900 via-neutral-900 to-black p-6 shadow-2xl text-stone-100 flex flex-col space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📜</span>
            <div>
              <h2 className="text-xl font-bold tracking-wide text-amber-400 font-serif">
                AFK BATTLE REPORT
              </h2>
              <p className="text-xs text-stone-400 font-mono">
                Session ID: {report.id} • Duration: {formattedTime}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="rounded-lg bg-stone-800 px-3 py-1 text-sm text-stone-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Combat Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="rounded-xl bg-stone-950/80 border border-stone-800 p-3">
            <div className="text-xs text-stone-400">Stages Cleared</div>
            <div className="text-xl font-black text-amber-400 mt-0.5">{report.stagesCompleted}</div>
          </div>
          <div className="rounded-xl bg-stone-950/80 border border-stone-800 p-3">
            <div className="text-xs text-stone-400">Waves Survived</div>
            <div className="text-xl font-black text-sky-400 mt-0.5">{report.wavesCompleted}</div>
          </div>
          <div className="rounded-xl bg-stone-950/80 border border-stone-800 p-3">
            <div className="text-xs text-stone-400">Monsters Slain</div>
            <div className="text-xl font-black text-red-400 mt-0.5">{report.enemiesDefeated.toLocaleString()}</div>
          </div>
          <div className="rounded-xl bg-stone-950/80 border border-stone-800 p-3">
            <div className="text-xs text-stone-400">Bosses Defeated</div>
            <div className="text-xl font-black text-purple-400 mt-0.5">{report.bossesDefeated}</div>
          </div>
        </div>

        {/* Rewards Earned */}
        <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-4 space-y-3">
          <h3 className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
            Progression & Currency Rewards
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-stone-900/90 p-2.5 border border-stone-800">
              <span className="text-2xl">🪙</span>
              <div>
                <div className="text-[10px] text-stone-400">Gold Coins</div>
                <div className="text-sm font-bold text-amber-300">+{report.goldEarned.toLocaleString()}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-stone-900/90 p-2.5 border border-stone-800">
              <span className="text-2xl">⭐</span>
              <div>
                <div className="text-[10px] text-stone-400">Account EXP</div>
                <div className="text-sm font-bold text-sky-300">+{report.accountExpEarned.toLocaleString()}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-stone-900/90 p-2.5 border border-stone-800">
              <span className="text-2xl">✨</span>
              <div>
                <div className="text-[10px] text-stone-400">Arcane Dust</div>
                <div className="text-sm font-bold text-indigo-300">+{report.arcaneDustEarned.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Drops */}
        {report.itemsObtained.length > 0 && (
          <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-4 space-y-2">
            <h3 className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
              Loot & Material Drops
            </h3>
            <div className="flex flex-wrap gap-2">
              {report.itemsObtained.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-lg bg-stone-900 border border-stone-700/60 px-3 py-1.5 text-xs text-stone-200"
                >
                  <span className="text-base">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                  <span className="font-bold text-amber-400">x{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Security Signature & Error Notice */}
        {claimError && (
          <div className="rounded-lg bg-red-950/60 border border-red-500/50 p-2.5 text-xs text-red-300">
            ⚠️ {claimError}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div className="text-[10px] text-stone-500 font-mono">
            HMAC Signature: <span className="text-amber-500/70">{report.sentinelHmac.substring(0, 20)}...</span>
          </div>

          <button
            onClick={claimed ? onClose : handleClaim}
            disabled={claimed}
            className={`px-6 py-2.5 rounded-xl font-bold transition shadow-lg text-sm ${
              claimed
                ? 'bg-emerald-600/80 text-white cursor-default'
                : 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-stone-950'
            }`}
          >
            {claimed ? '✓ Rewards Claimed' : '🎁 Claim All Rewards'}
          </button>
        </div>
      </div>
    </div>
  );
};
