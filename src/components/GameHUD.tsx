import React from 'react';
import { Heart, Clock, Award, Flag, RotateCcw, Home } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface GameHUDProps {
  currentStage: 1 | 2 | 3;
  questionIndex: number;
  totalQuestions: number;
  score: number;
  hearts: number;
  maxHearts: number;
  elapsedSeconds: number;
  onRestart: () => void;
  onGoHome: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  currentStage,
  questionIndex,
  totalQuestions,
  score,
  hearts,
  maxHearts,
  elapsedSeconds,
  onRestart,
  onGoHome
}) => {
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const progressPercent = Math.min(100, Math.round((questionIndex / totalQuestions) * 100));

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-4 text-slate-100 shadow-xl space-y-3">
      {/* Top Row Stats */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        {/* Stage Badge */}
        <div className="flex items-center gap-1.5 font-bold px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/80">
          <Flag className="w-4 h-4 text-indigo-400" />
          <span className="uppercase tracking-wide text-xs">Stage {currentStage} ({questionIndex + 1}/{totalQuestions})</span>
        </div>

        {/* Hearts/Lives */}
        <div className="flex items-center gap-1.5 bg-[#0f172a]/80 px-3 py-1 rounded-full border border-slate-700">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Lives:</span>
          <div className="flex items-center gap-1">
            {Array.from({ length: maxHearts }).map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 ${
                  i < hearts ? 'text-rose-500 fill-rose-500 animate-pulse' : 'text-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Score Points */}
        <div className="flex items-center gap-1.5 bg-slate-900 text-amber-400 font-mono font-bold px-3.5 py-1 rounded-full border border-amber-500/30">
          <Award className="w-4 h-4 text-amber-400" />
          <span>{score.toLocaleString()} pts</span>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-1.5 bg-[#0f172a]/80 text-indigo-300 font-mono font-bold px-3 py-1 rounded-full border border-slate-700">
          <Clock className="w-4 h-4 text-indigo-400" />
          <span>{formatTime(elapsedSeconds)}</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              soundFx.click();
              onRestart();
            }}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700 cursor-pointer"
            title="เริ่มด่านใหม่"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              soundFx.click();
              onGoHome();
            }}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700 cursor-pointer"
            title="กลับหน้าหลัก"
          >
            <Home className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-[10px] text-slate-400 uppercase tracking-widest font-bold">
          <span>Mission Progress</span>
          <span className="font-mono text-indigo-400">{progressPercent}% Completed</span>
        </div>
        <div className="w-full bg-[#0f172a] h-2 rounded-full overflow-hidden p-0.5 border border-slate-700">
          <div
            className="bg-gradient-to-r from-indigo-600 to-indigo-400 h-full rounded-full transition-all duration-500 shadow-sm"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};
