import React from 'react';
import { Play, HelpCircle, Trophy, Globe, MapPin, Award, Compass, Sparkles, BookOpen, Rocket, Orbit, Database } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface StartScreenProps {
  onStartGame: () => void;
  onOpenHowToPlay: () => void;
  onOpenLeaderboard: () => void;
  onOpenSheetsGuide: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  onStartGame,
  onOpenHowToPlay,
  onOpenLeaderboard,
  onOpenSheetsGuide
}) => {
  return (
    <div className="min-h-[calc(100vh-65px)] flex flex-col items-center justify-center p-4 sm:p-6 text-slate-100 relative overflow-hidden bg-[#050814]">
      {/* Deep Space Background Atmosphere & Star particles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative Star Dust Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-15 pointer-events-none" />

      <div className="max-w-4xl w-full text-center z-10 space-y-8 my-auto py-6">
        {/* Animated Space Hero Globe Badge */}
        <div className="relative inline-block my-2">
          {/* Glowing Aura Ring */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 blur-xl opacity-40 animate-pulse-glow" />

          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full bg-slate-950/90 border-2 border-sky-400/60 p-2 shadow-[0_0_50px_rgba(56,189,248,0.3)] relative group cursor-pointer" onClick={() => soundFx.click()}>
            <div className="w-full h-full rounded-full bg-gradient-to-b from-sky-950/80 to-slate-950 flex items-center justify-center relative overflow-hidden border border-sky-800">
              <Globe className="w-20 h-20 sm:w-24 sm:h-24 text-sky-400 animate-spin-slow drop-shadow-[0_0_15px_rgba(56,189,248,0.6)]" />
              <Compass className="w-9 h-9 text-amber-400 absolute bottom-3 right-3 drop-shadow-[0_2px_10px_rgba(245,158,11,0.5)]" />
              <Rocket className="w-6 h-6 text-sky-300 absolute top-3 left-3 animate-bounce" />
            </div>
          </div>

          <span className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-xs font-black px-3.5 py-1 rounded-full shadow-lg flex items-center gap-1 border-2 border-slate-950 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 animate-spin" /> SPACE GLOBLE
          </span>
        </div>

        {/* Space Title & Subtitle */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-950/80 border border-sky-700/60 text-sky-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md shadow-inner">
            <Orbit className="w-4 h-4 text-sky-400 animate-spin" /> ภารกิจสำรวจพิกัดและภูมิศาสตร์โลก
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-indigo-200 to-emerald-300 uppercase tracking-wider filter drop-shadow-[0_2px_15px_rgba(56,189,248,0.3)]">
              Globle Explorer
            </span>
          </h1>
          <h2 className="text-lg sm:text-2xl font-bold text-slate-200">
            สถานีวิจัยภูมิศาสตร์ และ เกมทายประเทศสไตล์ Globle
          </h2>
          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            เชื่อมต่อกับดาวเทียมพิกัด ค้นหาประเทศลับประจำวันด้วยค่าระยะทาง (กม.) ทิศทางย้อนกลับ รูปเอกลักษณ์ประจำชาติ 
            พร้อมระบบบันทึกคะแนนและวิเคราะห์ผลการเรียนรู้อัตโนมัติ!
          </p>
        </div>

        {/* Feature Cards Grid - Sci-Fi Glass Panels */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-left">
          <div className="bg-slate-900/70 backdrop-blur-md border border-sky-900/60 p-3.5 rounded-2xl hover:border-sky-500/60 transition-all shadow-md group">
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/30 w-fit mb-2 group-hover:scale-110 transition-transform">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-xs font-extrabold text-slate-100">3 ขั้นตอนเรียนรู้</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">จดจำ • ทำความเข้าใจ • วิเคราะห์</div>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-md border border-sky-900/60 p-3.5 rounded-2xl hover:border-sky-500/60 transition-all shadow-md group">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 w-fit mb-2 group-hover:scale-110 transition-transform">
              <Globe className="w-5 h-5" />
            </div>
            <div className="text-xs font-extrabold text-slate-100">พิกัด Globle 3D</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">คำนวณทิศ & ระยะทาง กม.</div>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-md border border-sky-900/60 p-3.5 rounded-2xl hover:border-sky-500/60 transition-all shadow-md group">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 w-fit mb-2 group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <div className="text-xs font-extrabold text-slate-100">เหรียญเกียรติยศ</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">สะสมปลดล็อกยศสำรวจ</div>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-md border border-sky-900/60 p-3.5 rounded-2xl hover:border-sky-500/60 transition-all shadow-md group">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 w-fit mb-2 group-hover:scale-110 transition-transform">
              <Database className="w-5 h-5" />
            </div>
            <div className="text-xs font-extrabold text-slate-100">Google Sheets Sync</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">ส่งคะแนนเข้าตารางครูอัตโนมัติ</div>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {/* Start Mission */}
          <button
            onClick={() => {
              soundFx.click();
              onStartGame();
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-600 to-sky-500 hover:from-sky-400 hover:to-indigo-500 text-white font-extrabold text-base shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2.5 border border-sky-300/40 active:scale-95 uppercase tracking-wider"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>เริ่มปล่อยยานและออกปฏิบัติการ</span>
          </button>

          {/* Rules */}
          <button
            onClick={() => {
              soundFx.click();
              onOpenHowToPlay();
            }}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800/80 text-slate-200 font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 border border-slate-700/80 uppercase tracking-wider backdrop-blur-md shadow-md"
          >
            <HelpCircle className="w-4 h-4 text-sky-400" />
            <span>วิธีเล่นและคำแนะนำ</span>
          </button>

          {/* Leaderboard */}
          <button
            onClick={() => {
              soundFx.click();
              onOpenLeaderboard();
            }}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800/80 text-slate-200 font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 border border-slate-700/80 uppercase tracking-wider backdrop-blur-md shadow-md"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>อันดับ & สถิติผู้เรียน</span>
          </button>
        </div>

        {/* Footer info & Google sheet connection hint */}
        <div className="pt-6 border-t border-slate-800/80 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
          <span className="uppercase tracking-widest text-[10px] text-slate-400">
            🌌 ระบบปฏิบัติการสำรวจพิกัดภูมิศาสตร์ Globle Explorer Station
          </span>
          <button
            onClick={() => {
              soundFx.click();
              onOpenSheetsGuide();
            }}
            className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5 cursor-pointer transition-colors bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60"
          >
            <Database className="w-3.5 h-3.5" />
            <span>เชื่อมต่อ Google Sheets</span>
          </button>
        </div>
      </div>
    </div>
  );
};
