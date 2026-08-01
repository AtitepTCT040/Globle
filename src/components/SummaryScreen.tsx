import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, Trophy, RotateCcw, Share2, CheckCircle2, XCircle, Clock, Sparkles, BookOpen, Send, User } from 'lucide-react';
import { GameRecord } from '../types';
import { GAME_BADGES } from '../data/badges';
import { soundFx } from '../utils/audio';

interface SummaryScreenProps {
  record: GameRecord;
  onPlayAgain: () => void;
  onOpenDashboard: () => void;
  sheetSyncStatus?: string;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  record,
  onPlayAgain,
  onOpenDashboard,
  sheetSyncStatus
}) => {
  useEffect(() => {
    // Fire confetti for celebration
    try {
      soundFx.badgeUnlock();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  }, []);

  const unlockedBadgesList = GAME_BADGES.filter((b) => record.unlockedBadges.includes(b.id));

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-6 text-slate-100 animate-fade-in">
      {/* Celebration Banner Header */}
      <div className="bg-indigo-950/50 border border-indigo-800/80 rounded-3xl p-6 sm:p-8 text-center space-y-3 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-900/80 text-indigo-300 text-xs font-bold uppercase tracking-wider border border-indigo-700">
          <Sparkles className="w-4 h-4 text-amber-400" /> สรุปผลภารกิจ Globle Explorer
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
          {record.percentage >= 60 ? '🎉 ยินดีด้วย! ผ่านภารกิจสำรวจโลกสำเร็จ' : '💪 พยายามได้ดีมาก! เรียนรู้และพัฒนาต่อไป'}
        </h1>

        <div className="text-base font-bold text-indigo-300">
          ระดับผลการเล่น: <span className="text-amber-400 font-mono underline underline-offset-4">{record.performanceRank}</span>
        </div>

        {sheetSyncStatus && (
          <div className="text-xs bg-[#0f172a] px-3 py-1.5 rounded-xl border border-indigo-800/80 text-indigo-200 inline-block font-mono">
            {sheetSyncStatus}
          </div>
        )}
      </div>

      {/* Player Identity Info */}
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-2xl shadow-inner">
            {record.avatarId || '🧭'}
          </div>
          <div>
            <div className="font-bold text-base text-slate-100 flex items-center gap-1.5">
              <span>{record.fullName}</span>
              <span className="text-xs text-indigo-400 font-semibold">({record.nickname})</span>
            </div>
            <div className="text-xs text-slate-400 font-mono">
              รหัสนักศึกษา: {record.studentId} | ชั้น/กลุ่มเรียน: {record.classGroup}
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-300 bg-[#0f172a] px-3 py-1.5 rounded-xl border border-slate-700">
          โหมด: {record.difficulty === 'easy' ? 'ระดับ 1 (มีภาพเอกลักษณ์)' : 'ระดับ 2 (ไม่มีภาพภายนอก)'}
        </div>
      </div>

      {/* Key Performance Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Score */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl text-center space-y-1">
          <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">คะแนนที่ได้รับ</div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-amber-400">
            {record.totalScore} <span className="text-xs text-slate-400 font-sans">/ {record.maxScore}</span>
          </div>
          <div className="text-[11px] text-indigo-400 font-bold font-mono">คิดเป็น {record.percentage}%</div>
        </div>

        {/* Correct Answers */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl text-center space-y-1">
          <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">ตอบถูกต้อง</div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-emerald-400 flex items-center justify-center gap-1">
            <CheckCircle2 className="w-6 h-6" /> {record.correctCount}
          </div>
          <div className="text-[11px] text-slate-400">จากทั้งหมด {record.correctCount + record.wrongCount} ข้อ</div>
        </div>

        {/* Wrong Answers */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl text-center space-y-1">
          <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">ตอบผิด / พลาด</div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-rose-400 flex items-center justify-center gap-1">
            <XCircle className="w-6 h-6" /> {record.wrongCount}
          </div>
          <div className="text-[11px] text-slate-400">วิเคราะห์เพื่อพัฒนาในรอบถัดไป</div>
        </div>

        {/* Duration */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl text-center space-y-1">
          <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">เวลาที่ใช้ทั้งหมด</div>
          <div className="text-xl sm:text-2xl font-mono font-bold text-indigo-300 flex items-center justify-center gap-1">
            <Clock className="w-5 h-5 text-indigo-400" /> {record.timeSpentFormatted}
          </div>
          <div className="text-[11px] text-slate-400 font-mono">{record.durationSeconds} วินาที</div>
        </div>
      </div>

      {/* Unlocked Badges / Medals Section */}
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" /> เหรียญรางวัลที่ได้รับ ({unlockedBadgesList.length} เหรียญ)
          </h3>
        </div>

        {unlockedBadgesList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {unlockedBadgesList.map((badge) => (
              <div
                key={badge.id}
                className="p-3.5 rounded-xl bg-[#0f172a]/80 border border-slate-700 flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl shadow-lg shrink-0">
                  {badge.icon}
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-100">{badge.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{badge.description}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-xs text-slate-400 text-center py-3">ยังไม่มีเหรียญรางวัลในรอบนี้ ลองสะสมคะแนนเพิ่มขึ้นในรอบหน้า!</div>
        )}
      </div>

      {/* Encouragement & Further Learning Recommendations */}
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5 space-y-3">
        <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4" /> คำแนะนำสำหรับการเรียนรู้เพิ่มเติม
        </h3>

        <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <p>
            • <b>ทบทวนพิกัดและเมืองหลวง:</b> หากคุณต้องการพัฒนาคะแนนในด่าน Globle สามารถฝึกจดจำพิกัดละติจูด-ลองจิจูดและตำแหน่งประเทศเพื่อนบ้านในทวีปเอเชีย ยุโรป และอเมริกา
          </p>
          <p>
            • <b>สังเกตทิศทางและระยะทาง (กม.):</b> สังเกตตัวบอกทิศทาง เช่น North (เหนือ) หรือ East (ตะวันออก) และใช้ระยะทางประมาณการเพื่อแคบขอบเขตค้นหา
          </p>
          <p>
            • <b>ท้าทายระดับยาก (Hard Mode):</b> ฝึกตอบคำถามโดยซ่อนภาพคำใบ้ เพื่อเตรียมความพร้อมสู่ระดับผู้เชี่ยวชาญภูมิศาสตร์
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <button
          onClick={() => {
            soundFx.click();
            onPlayAgain();
          }}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/20 transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wide"
        >
          <RotateCcw className="w-5 h-5" />
          <span>ท้าทายใหม่อีกครั้ง</span>
        </button>

        <button
          onClick={() => {
            soundFx.click();
            onOpenDashboard();
          }}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wide"
        >
          <Trophy className="w-5 h-5 text-amber-400" />
          <span>ดูแดชบอร์ดสถิติผู้เรียน</span>
        </button>
      </div>
    </div>
  );
};
