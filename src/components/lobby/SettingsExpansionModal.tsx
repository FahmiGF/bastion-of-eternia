import React from 'react';
import { useGame, DEFAULT_GAME_SETTINGS } from '../../context/GameContext';
import { GameSettingsConfig } from '../../types/game';

interface SettingsExpansionModalProps {
  onClose: () => void;
}

export const SettingsExpansionModal: React.FC<SettingsExpansionModalProps> = ({ onClose }) => {
  const { profile, updateGameSettings } = useGame();
  const settings: GameSettingsConfig = profile.gameSettings || DEFAULT_GAME_SETTINGS;

  const handleChange = <K extends keyof GameSettingsConfig>(key: K, value: GameSettingsConfig[K]) => {
    updateGameSettings({ [key]: value });
  };

  const handleResetDefaults = () => {
    updateGameSettings(DEFAULT_GAME_SETTINGS);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="w-full max-w-3xl max-h-[92vh] bg-slate-900 border-2 border-indigo-500/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border-b border-indigo-500/40">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚙️</span>
            <div>
              <h2 className="text-xl font-black tracking-wider text-indigo-400 uppercase">
                Settings & Accessibility 2.0
              </h2>
              <p className="text-xs text-slate-400">
                Graphics quality, audio channels, colorblind filters & gameplay toggles
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-red-900/60 text-slate-400 hover:text-red-200 border border-slate-700 flex items-center justify-center font-bold text-lg transition"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
          {/* 1. GRAPHICS & VIDEO */}
          <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700 space-y-4">
            <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
              <span>🖥️</span> Graphics & Display
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="text-slate-400 block mb-1">Graphics Quality</label>
                <select
                  value={settings.graphicsQuality}
                  onChange={(e) => handleChange('graphicsQuality', e.target.value as any)}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
                >
                  <option value="low">Low (Performance)</option>
                  <option value="medium">Medium (Balanced)</option>
                  <option value="high">High (Recommended)</option>
                  <option value="ultra">Ultra (Max Particles)</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Display Resolution</label>
                <select
                  value={settings.resolution}
                  onChange={(e) => handleChange('resolution', e.target.value as any)}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
                >
                  <option value="1280x720">1280 x 720 (HD)</option>
                  <option value="1920x1080">1920 x 1080 (FHD)</option>
                  <option value="2560x1440">2560 x 1440 (QHD)</option>
                  <option value="native">Native Auto-Fit</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Target Framerate</label>
                <select
                  value={settings.targetFps}
                  onChange={(e) => handleChange('targetFps', Number(e.target.value) as any)}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
                >
                  <option value={30}>30 FPS (Battery Saver)</option>
                  <option value={60}>60 FPS (Standard)</option>
                  <option value={120}>120 FPS (High Refresh)</option>
                  <option value={144}>144 FPS (Ultra Smooth)</option>
                  <option value={0}>Unlimited</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div>
                <div className="font-semibold text-slate-200">Screen Shake Effects</div>
                <div className="text-[11px] text-slate-400">Cinematic camera rumble on mortar detonations and boss slams.</div>
              </div>
              <input
                type="checkbox"
                checked={settings.screenShake}
                onChange={(e) => handleChange('screenShake', e.target.checked)}
                className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
              />
            </div>
          </div>

          {/* 2. AUDIO SLIDERS */}
          <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700 space-y-4">
            <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
              <span>🔊</span> Audio Volumes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Master Volume</span>
                  <span className="font-mono text-indigo-400">{settings.masterVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.masterVolume}
                  onChange={(e) => handleChange('masterVolume', Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Music Volume</span>
                  <span className="font-mono text-indigo-400">{settings.musicVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.musicVolume}
                  onChange={(e) => handleChange('musicVolume', Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Sound Effects (SFX)</span>
                  <span className="font-mono text-indigo-400">{settings.sfxVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.sfxVolume}
                  onChange={(e) => handleChange('sfxVolume', Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Voice & Dialogues</span>
                  <span className="font-mono text-indigo-400">{settings.voiceVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.voiceVolume}
                  onChange={(e) => handleChange('voiceVolume', Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* 3. ACCESSIBILITY & GAMEPLAY */}
          <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700 space-y-4">
            <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
              <span>♿</span> Accessibility & Gameplay
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-200">Colorblind Filter</div>
                  <div className="text-[11px] text-slate-400">Palettes adjusted for protanopia, deuteranopia, or tritanopia.</div>
                </div>
                <select
                  value={settings.colorBlindFilter}
                  onChange={(e) => handleChange('colorBlindFilter', e.target.value as any)}
                  className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-lg text-white"
                >
                  <option value="none">None (Standard)</option>
                  <option value="protanopia">Protanopia (Red-Weak)</option>
                  <option value="deuteranopia">Deuteranopia (Green-Weak)</option>
                  <option value="tritanopia">Tritanopia (Blue-Weak)</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-200">High Contrast Mode</div>
                  <div className="text-[11px] text-slate-400">Emphasizes creep health bars and tower range borders.</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.highContrastMode}
                  onChange={(e) => handleChange('highContrastMode', e.target.checked)}
                  className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-200">Floating Damage Numbers</div>
                  <div className="text-[11px] text-slate-400">Displays real-time combat numbers when towers hit creeps.</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.showDamageNumbers}
                  onChange={(e) => handleChange('showDamageNumbers', e.target.checked)}
                  className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-200">Auto-Pause on Focus Loss</div>
                  <div className="text-[11px] text-slate-400">Automatically pauses combat if you switch browser tabs or windows.</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoPauseOnFocusLost}
                  onChange={(e) => handleChange('autoPauseOnFocusLost', e.target.checked)}
                  className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-200">Dialogue Subtitles</div>
                  <div className="text-[11px] text-slate-400">Displays story dialogue subtitles during boss trailers.</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.subtitlesEnabled}
                  onChange={(e) => handleChange('subtitlesEnabled', e.target.checked)}
                  className="w-5 h-5 accent-indigo-500 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <button
            onClick={handleResetDefaults}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-semibold transition"
          >
            Reset to Defaults
          </button>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg shadow transition"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};
