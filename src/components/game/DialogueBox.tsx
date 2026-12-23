import React, { useState } from 'react';
import { DialogueLine } from '../../types/game';
import { ChevronRight, FastForward } from 'lucide-react';
import { sound } from '../../audio/SoundEngine';

interface DialogueBoxProps {
  dialogues: DialogueLine[];
  onComplete: () => void;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({ dialogues, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!dialogues || dialogues.length === 0) {
    onComplete();
    return null;
  }

  const currentLine = dialogues[currentIndex];

  const handleNext = () => {
    sound.playCoin();
    if (currentIndex < dialogues.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    sound.playCoin();
    onComplete();
  };

  return (
    <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 animate-slideUp">
      <div className="relative w-full max-w-3xl bg-stone-950/95 border-2 border-amber-500/60 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.85)] p-5 backdrop-blur-md">
        {/* Skip button in corner */}
        <button
          onClick={handleSkip}
          className="absolute top-3 right-4 flex items-center gap-1 text-xs font-semibold text-stone-400 hover:text-amber-400 transition-colors cursor-pointer"
        >
          <span>Skip</span>
          <FastForward className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-start gap-4">
          {/* Character Avatar */}
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-stone-800 to-stone-900 border-2 border-amber-500/80 flex items-center justify-center text-4xl shadow-lg">
            {currentLine.avatar}
          </div>

          {/* Dialogue Body */}
          <div className="flex-1 pr-12">
            <h4 className="text-base font-bold text-amber-400 mb-1 tracking-wide">
              {currentLine.speaker}
            </h4>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-serif">
              "{currentLine.text}"
            </p>
          </div>
        </div>

        {/* Bottom controls */}
        <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {dialogues.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentIndex ? 'w-6 bg-amber-400' : 'w-1.5 bg-stone-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold text-sm tracking-wide shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>{currentIndex === dialogues.length - 1 ? 'Begin Battle' : 'Continue'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
