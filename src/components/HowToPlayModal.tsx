import React from 'react';
import { Target, Flag, Award, Clock, Heart, HelpCircle, X, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import { GAME_BADGES } from '../data/badges';

interface HowToPlayModalProps {
  onClose: () => void;
  onStartNow?: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onClose, onStartNow }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl w-full max-w-2xl p-6 shadow-2xl my-8 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-emerald-950 text-emerald-400 border border-emerald-800">
            <HelpCircle className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-100">คู่มือแนะนำวิธีเล่นเกม Globle Explorer</h2>
            <p className="text-xs text-slate-400">กติกานวัตกรรมการเรียนรู้ภูมิศาสตร์โลกและระบบสะสมคะแนน</p>
          </div>
        </div>

        <div className="space-y-6 text-sm text-slate-300">
          {/* 1. Goal & Narrative */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
            <h3 className="font-bold text-emerald-400 flex items-center gap-2 text-base">
              <Target className="w-5 h-5" /> 1. เป้าหมายและภารกิจของเกม (Game Goal)
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              ผู้เล่นสวมบทบาทเป็น <span className="text-emerald-300 font-semibold">"สายลับนักสำรวจภูมิศาสตร์โลก"</span> 
              รับภารกิจในการไขรหัสดินแดนปริศนาผ่าน 3 ด่านการเรียนรู้ โดยการตอบคำถามวิเคราะห์และใช้กลไกการทายประเทศสไตล์ Globle 
              เพื่อสะสมคะแนนและเหรียญเกียรติยศ
            </p>
          </div>

          {/* 2. Stages & Levels */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-base">
              <MapPin className="w-5 h-5 text-teal-400" /> 2. โครงสร้าง 3 ด่านการเรียนรู้ (3 Stages)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                <div className="text-xs font-bold text-emerald-400 mb-1">ด่านที่ 1: การจดจำ</div>
                <p className="text-[11px] text-slate-300">ทดสอบความจำเรื่องธงชาติ เมืองหลวง สัญลักษณ์ และสถาปัตยกรรมเอกลักษณ์</p>
              </div>
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                <div className="text-xs font-bold text-cyan-400 mb-1">ด่านที่ 2: การทำความเข้าใจ</div>
                <p className="text-[11px] text-slate-300">ความเข้าใจเขตภูมิอากาศ ทวีป ลองจิจูด-ละติจูด และเส้นเวลา GMT</p>
              </div>
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                <div className="text-xs font-bold text-purple-400 mb-1">ด่านที่ 3: การประยุกต์และวิเคราะห์</div>
                <p className="text-[11px] text-slate-300">วิเคราะห์ระยะทาง (กม.) และทิศทาง Globle เพื่อระบุประเทศปริศนา</p>
              </div>
            </div>
          </div>

          {/* 3. Globle Distance Mechanism */}
          <div className="bg-gradient-to-r from-emerald-950/60 via-slate-900 to-cyan-950/60 p-4 rounded-xl border border-emerald-800/60 space-y-2">
            <h3 className="font-bold text-emerald-300 flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-emerald-400" /> กลไกการทายระยะทาง Globle (Distance Clues)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              เมื่อทายประเทศในด่านปริศนา ระบบจะแสดง <span className="font-semibold text-white">ระยะทาง (กิโลเมตร)</span> 
              และ <span className="font-semibold text-white">ทิศทาง</span> ไปยังประเทศเป้าหมาย พร้อมแถบสีระดับความใกล้เคียง:
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] pt-1">
              <span className="px-2 py-1 rounded bg-emerald-600 text-emerald-100 font-bold">🟢 ร้อนจัด (&lt;1,000 กม.)</span>
              <span className="px-2 py-1 rounded bg-amber-500 text-amber-950 font-bold">🟠 อุ่นมาก (1,000 - 2,500 กม.)</span>
              <span className="px-2 py-1 rounded bg-yellow-500 text-yellow-950 font-bold">🟡 ปานกลาง (2,500 - 5,000 กม.)</span>
              <span className="px-2 py-1 rounded bg-blue-500 text-blue-100 font-bold">🔵 เย็น (&gt;5,000 กม.)</span>
            </div>
          </div>

          {/* 4. Scoring, Hearts, Timer */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-start gap-2">
              <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-300 block">การคิดคะแนน (Points)</span>
                <span>ตอบถูกได้ 100-200 คะแนน/ข้อ + คะแนนโบนัสเวลาที่เหลือ</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-start gap-2">
              <Heart className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-rose-300 block">หัวใจชีวิต (3-5 Hearts)</span>
                <span>ตอบผิดจะเสีย 1 หัวใจ เมื่อหัวใจหมด สามารถเรียนรู้เฉลยแล้วลองใหม่ได้</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-start gap-2">
              <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-cyan-300 block">เวลาที่ใช้ (Timer)</span>
                <span>มีตัวนับเวลาแบบพอดี ไม่เร่งด่วนกดดันจนเสียบรรยากาศเรียนรู้</span>
              </div>
            </div>
          </div>

          {/* 5. Badges Unlocked */}
          <div>
            <h3 className="font-bold text-slate-100 mb-2 flex items-center gap-2 text-sm">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> เหรียญรางวัลที่สามารถปลดล็อกได้
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {GAME_BADGES.slice(0, 3).map((badge) => (
                <div key={badge.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                  <span className="text-2xl">{badge.icon}</span>
                  <div>
                    <div className="text-xs font-bold text-slate-200">{badge.name}</div>
                    <div className="text-[10px] text-slate-400">{badge.condition}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer buttons */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm transition-colors cursor-pointer"
          >
            เข้าใจแล้ว ปิดหน้าต่าง
          </button>

          {onStartNow && (
            <button
              onClick={() => {
                onClose();
                onStartNow();
              }}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-sm shadow-md shadow-emerald-500/20 hover:scale-105 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>เริ่มภารกิจทันที</span>
              <Flag className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
