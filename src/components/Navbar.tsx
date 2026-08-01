import React from 'react';
import { Volume2, VolumeX, HelpCircle, Trophy, Home, Compass, Table, UserCheck, LogIn, Orbit } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { PlayerInfo } from '../types';

interface NavbarProps {
  player: PlayerInfo | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenHowToPlay: () => void;
  onOpenLeaderboard: () => void;
  onOpenSheetsGuide: () => void;
  onOpenAuth?: () => void;
  onGoHome: () => void;
  currentScore?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  player,
  soundEnabled,
  onToggleSound,
  onOpenHowToPlay,
  onOpenLeaderboard,
  onOpenSheetsGuide,
  onOpenAuth,
  onGoHome,
  currentScore = 0
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#070d19]/90 backdrop-blur-md border-b border-sky-900/50 text-slate-100 px-4 py-2.5 shadow-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Logo & Title */}
        <button
          onClick={() => {
            soundFx.click();
            onGoHome();
          }}
          className="flex items-center gap-3 group cursor-pointer text-left focus:outline-none"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-sky-600 via-indigo-600 to-sky-700 rounded-xl flex items-center justify-center shadow-lg shadow-sky-600/20 group-hover:scale-105 transition-transform border border-sky-400/40">
            <Compass className="w-6 h-6 text-white animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-lg tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-indigo-200 to-emerald-300 uppercase">
                Globle Explorer
              </span>
              <span className="text-[10px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded-full bg-sky-950 text-sky-300 border border-sky-700/80 shadow-inner">
                SPACE
              </span>
            </div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest leading-none hidden sm:block font-mono">
              Mission Control • Station
            </p>
          </div>
        </button>

        {/* Player Profile & Stats if active */}
        {player ? (
          <button
            onClick={() => {
              if (onOpenAuth) {
                soundFx.click();
                onOpenAuth();
              }
            }}
            title="กดเพื่อสลับบัญชีผู้เรียน / ดูข้อมูลโปรไฟล์"
            className="hidden md:flex items-center gap-3 bg-slate-900/80 hover:bg-slate-800 px-4 py-1.5 rounded-full border border-sky-800/80 shadow-lg cursor-pointer transition-all hover:border-sky-500/80"
          >
            <div className="w-7 h-7 rounded-full bg-sky-950 border border-sky-400 flex items-center justify-center text-sm font-bold">
              {player.avatarId || '🧭'}
            </div>
            <div className="text-xs text-left">
              <div className="font-extrabold text-slate-100 flex items-center gap-1">
                <span>{player.nickname}</span>
                <UserCheck className="w-3.5 h-3.5 text-sky-400" />
              </div>
              <div className="text-slate-400 text-[10px] font-mono">รหัส: {player.studentId}</div>
            </div>
            <div className="h-4 w-[1px] bg-slate-800" />
            <div className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1">
              <span>⭐</span>
              <span>{currentScore.toLocaleString()} pts</span>
            </div>
          </button>
        ) : (
          onOpenAuth && (
            <button
              onClick={() => {
                soundFx.click();
                onOpenAuth();
              }}
              className="hidden md:flex items-center gap-1.5 text-xs px-4 py-1.5 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-extrabold transition-all cursor-pointer shadow-lg shadow-sky-600/25 border border-sky-400/40"
            >
              <LogIn className="w-4 h-4 text-white" />
              <span>เข้าสู่ระบบ / สมัครสมาชิก</span>
            </button>
          )
        )}

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mobile Auth Button */}
          {onOpenAuth && (
            <button
              onClick={() => {
                soundFx.click();
                onOpenAuth();
              }}
              className="md:hidden p-2 rounded-xl bg-sky-950/80 text-sky-300 border border-sky-800 cursor-pointer"
              title="เข้าสู่ระบบ / สลับบัญชี"
            >
              <LogIn className="w-4 h-4 text-sky-400" />
            </button>
          )}

          {/* How to play */}
          <button
            onClick={() => {
              soundFx.click();
              onOpenHowToPlay();
            }}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 transition-colors border border-slate-800 cursor-pointer"
            title="วิธีเล่นและคำแนะนำ"
          >
            <HelpCircle className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline font-bold">วิธีเล่น</span>
          </button>

          {/* Leaderboard / Dashboard */}
          <button
            onClick={() => {
              soundFx.click();
              onOpenLeaderboard();
            }}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 transition-colors border border-slate-800 cursor-pointer"
            title="สถิติและอันดับผู้เรียน"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline font-bold">อันดับ</span>
          </button>

          {/* Google Sheets Sync Setup */}
          <button
            onClick={() => {
              soundFx.click();
              onOpenSheetsGuide();
            }}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 transition-colors border border-emerald-800/80 cursor-pointer"
            title="เชื่อมต่อ Google Sheets"
          >
            <Table className="w-4 h-4 text-emerald-400" />
            <span className="hidden md:inline font-bold">Sheets</span>
          </button>

          {/* Mute/Unmute */}
          <button
            onClick={() => {
              onToggleSound();
              soundFx.click();
            }}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800 cursor-pointer"
            title={soundEnabled ? 'ปิดเสียง' : 'เปิดเสียง'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-sky-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Home */}
          <button
            onClick={() => {
              soundFx.click();
              onGoHome();
            }}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 transition-colors border border-slate-800 cursor-pointer"
            title="หน้าเริ่มต้น"
          >
            <Home className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
