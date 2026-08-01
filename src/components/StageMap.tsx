import React from 'react';
import { Lock, CheckCircle2, MapPin, Sparkles, Compass } from 'lucide-react';

interface StageMapProps {
  currentStage: 1 | 2 | 3;
  clearedStages: number[];
  onSelectStage: (stage: 1 | 2 | 3) => void;
  totalScore: number;
}

export const StageMap: React.FC<StageMapProps> = ({
  currentStage,
  clearedStages,
  onSelectStage,
  totalScore
}) => {
  const STAGES = [
    {
      num: 1,
      name: 'ด่านที่ 1: การจดจำ',
      subName: 'Memory & Identity',
      desc: 'ธงชาติ เมืองหลวง สัญลักษณ์สถาปัตยกรรมเอกลักษณ์ประจำชาติ',
      icon: '🏛️',
      color: 'from-indigo-500 to-indigo-700',
      minScoreToUnlock: 0
    },
    {
      num: 2,
      name: 'ด่านที่ 2: การทำความเข้าใจ',
      subName: 'Logic & Geography',
      desc: 'เขตภูมิอากาศ ทวีป ลองจิจูด-ละติจูด และเวลาสากล GMT',
      icon: '🌍',
      color: 'from-indigo-600 to-slate-800',
      minScoreToUnlock: 200
    },
    {
      num: 3,
      name: 'ด่านที่ 3: การประยุกต์ใช้ & Globle',
      subName: 'Spatial Analysis',
      desc: 'ไขปริศนาทายประเทศ Globle ด้วยระยะทาง กม. และพิกัดทิศทาง',
      icon: '🎯',
      color: 'from-indigo-700 to-slate-900',
      minScoreToUnlock: 450
    }
  ];

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-indigo-400" />
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Stages Map (แผนที่ภารกิจ)</h3>
        </div>
        <div className="text-xs bg-[#0f172a] px-3 py-1 rounded-full text-amber-400 font-mono font-bold border border-slate-700 flex items-center gap-1">
          <span>⭐</span>
          <span>{totalScore.toLocaleString()} pts</span>
        </div>
      </div>

      {/* Stage Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {STAGES.map((st) => {
          const isCleared = clearedStages.includes(st.num);
          const isUnlocked = st.num === 1 || clearedStages.includes(st.num - 1) || totalScore >= st.minScoreToUnlock;
          const isCurrent = currentStage === st.num;

          return (
            <div
              key={st.num}
              onClick={() => {
                if (isUnlocked) onSelectStage(st.num as 1 | 2 | 3);
              }}
              className={`relative rounded-xl p-3.5 border transition-all ${
                isUnlocked ? 'cursor-pointer hover:border-indigo-500/80' : 'opacity-40 cursor-not-allowed'
              } ${
                isCurrent
                  ? 'bg-indigo-500/10 border-indigo-500 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/30'
                  : isCleared
                  ? 'bg-emerald-500/10 border-emerald-500/50'
                  : 'bg-[#0f172a]/60 border-slate-700'
              }`}
            >
              {/* Badge Overlay */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{st.icon}</span>
                {isCleared ? (
                  <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Cleared
                  </span>
                ) : isCurrent ? (
                  <span className="text-[10px] uppercase font-bold text-indigo-200 bg-indigo-600 px-2.5 py-0.5 rounded-full border border-indigo-400 flex items-center gap-1 shadow">
                    <Sparkles className="w-3 h-3" /> ACTIVE
                  </span>
                ) : !isUnlocked ? (
                  <span className="text-[10px] uppercase text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Locked
                  </span>
                ) : (
                  <span className="text-[10px] uppercase text-indigo-400 bg-slate-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Ready
                  </span>
                )}
              </div>

              <div className="font-bold text-sm text-slate-100">{st.name}</div>
              <div className="text-[11px] text-indigo-400 font-semibold uppercase tracking-wider">{st.subName}</div>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{st.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
