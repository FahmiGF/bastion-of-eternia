import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { Settings, Volume2, Music, RefreshCw, Globe } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { resetProgress } = useGame();
  const [sfxVol, setSfxVol] = useState(0.7);
  const [bgmVol, setBgmVol] = useState(0.4);
  const [language, setLanguage] = useState<'id' | 'en'>('en');

  const handleSfxChange = (val: number) => {
    setSfxVol(val);
    sound.setSfxVolume(val);
    sound.playCoin();
  };

  const handleBgmChange = (val: number) => {
    setBgmVol(val);
    sound.setBgmVolume(val);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all game data and progress? This cannot be undone.')) {
      resetProgress();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-md bg-slate-900 border-2 border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-slate-300" />
            <h2 className="text-lg font-black text-slate-100 font-fantasy tracking-wider">SETTINGS</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-5">
          {/* Audio Sliders */}
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-emerald-400" /> Sound Effects (SFX)
                </span>
                <span>{Math.round(sfxVol * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={sfxVol}
                onChange={(e) => handleSfxChange(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Music className="w-4 h-4 text-purple-400" /> Music & Ambience
                </span>
                <span>{Math.round(bgmVol * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={bgmVol}
                onChange={(e) => handleBgmChange(parseFloat(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Language Selection */}
          <div className="border-t border-slate-800 pt-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300 mb-2">
              <Globe className="w-4 h-4 text-blue-400" /> Language / Bahasa
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setLanguage('en')}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  language === 'en'
                    ? 'bg-amber-600 text-slate-950 border-amber-400'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                English (Global)
              </button>
              <button
                onClick={() => setLanguage('id')}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  language === 'id'
                    ? 'bg-amber-600 text-slate-950 border-amber-400'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                Bahasa Indonesia
              </button>
            </div>
          </div>

          {/* Reset Save Data */}
          <div className="border-t border-slate-800 pt-4">
            <button
              onClick={handleReset}
              className="w-full py-2.5 rounded-xl bg-red-950/60 hover:bg-red-900/80 border border-red-700/60 text-red-300 text-xs font-black flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> RESET SAVE PROGRESS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
