import React, { useState, useEffect } from 'react';
import { User, BadgeCheck, GraduationCap, Smile, Sparkles, Check, ArrowRight, X, LogIn, UserPlus, ShieldCheck, Lock, Eye, EyeOff, KeyRound } from 'lucide-react';
import { PlayerInfo, DifficultyLevel } from '../types';
import { soundFx } from '../utils/audio';

interface RegistrationModalProps {
  onRegister: (player: PlayerInfo) => void;
  onClose: () => void;
  existingPlayer?: PlayerInfo | null;
}

const AVATARS = [
  { id: '🧭', name: 'นักสำรวจเข็มทิศ' },
  { id: '🌍', name: 'มาสเตอร์ลูกโลก' },
  { id: '🕵️‍♂️', name: 'สายลับนักภูมิศาสตร์' },
  { id: '✈️', name: 'นักเดินทางรอบโลก' },
  { id: '🚀', name: 'นักสำรวจอวกาศโลก' },
  { id: '🎓', name: 'ด็อกเตอร์วิชาการ' }
];

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  onRegister,
  onClose,
  existingPlayer
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Saved Players list from LocalStorage
  const [savedPlayers, setSavedPlayers] = useState<PlayerInfo[]>([]);

  // Login Form Fields
  const [loginStudentId, setLoginStudentId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Register Form Fields
  const [fullName, setFullName] = useState(existingPlayer?.fullName || '');
  const [studentId, setStudentId] = useState(existingPlayer?.studentId || '');
  const [classGroup, setClassGroup] = useState(existingPlayer?.classGroup || '');
  const [nickname, setNickname] = useState(existingPlayer?.nickname || '');
  const [registerPassword, setRegisterPassword] = useState(existingPlayer?.password || '');
  const [confirmPassword, setConfirmPassword] = useState(existingPlayer?.password || '');
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  const [avatarId, setAvatarId] = useState(existingPlayer?.avatarId || '🧭');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(existingPlayer?.difficulty || 'easy');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Load saved players on modal mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('globle_registered_players');
      if (raw) {
        const parsed: PlayerInfo[] = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSavedPlayers(parsed);
          if (!existingPlayer) {
            setActiveTab('login');
          } else {
            setActiveTab('register');
          }
          return;
        }
      }
    } catch (err) {
      console.error('Failed to load saved players', err);
    }
    setActiveTab('register');
  }, [existingPlayer]);

  // Save or update player in localStorage
  const savePlayerToStorage = (playerToSave: PlayerInfo) => {
    try {
      const raw = localStorage.getItem('globle_registered_players');
      let players: PlayerInfo[] = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(players)) players = [];

      const existingIndex = players.findIndex(
        (p) => p.studentId.trim().toLowerCase() === playerToSave.studentId.trim().toLowerCase()
      );

      if (existingIndex >= 0) {
        players[existingIndex] = playerToSave;
      } else {
        players.unshift(playerToSave);
      }

      localStorage.setItem('globle_registered_players', JSON.stringify(players));
      localStorage.setItem('globle_current_player', JSON.stringify(playerToSave));
    } catch (err) {
      console.error('Error saving player to storage', err);
    }
  };

  // Handle Login with Student ID + Password
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmedStudentId = loginStudentId.trim();
    const trimmedPassword = loginPassword.trim();

    if (!trimmedStudentId) {
      setErrorMsg('กรุณากรอกรหัสนักเรียน/นักศึกษา');
      soundFx.wrong();
      return;
    }

    if (!trimmedPassword) {
      setErrorMsg('กรุณากรอกรหัสผ่าน');
      soundFx.wrong();
      return;
    }

    const foundPlayer = savedPlayers.find(
      (p) => p.studentId.trim().toLowerCase() === trimmedStudentId.toLowerCase()
    );

    if (!foundPlayer) {
      soundFx.wrong();
      setErrorMsg('ไม่พบบัญชีรหัสนักศึกษานี้ในระบบ กรุณาตรวจสอบรหัส หรือกดสมัครสมาชิกใหม่');
      return;
    }

    // Check Password
    if (foundPlayer.password && foundPlayer.password !== trimmedPassword) {
      soundFx.wrong();
      setErrorMsg('รหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบรหัสผ่านอีกครั้ง');
      return;
    }

    soundFx.correct();
    setSuccessMsg(`เข้าสู่ระบบสำเร็จ! ยินดีต้อนรับกลับ คุณ${foundPlayer.nickname} (${foundPlayer.fullName})`);
    localStorage.setItem('globle_current_player', JSON.stringify(foundPlayer));
    
    setTimeout(() => {
      onRegister(foundPlayer);
    }, 450);
  };

  // Handle Registration Submit with Password
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!studentId.trim()) {
      setErrorMsg('กรุณากรอกรหัสนักเรียน/นักศึกษา');
      soundFx.wrong();
      return;
    }
    if (!fullName.trim()) {
      setErrorMsg('กรุณากรอกชื่อ-นามสกุล');
      soundFx.wrong();
      return;
    }
    if (!classGroup.trim()) {
      setErrorMsg('กรุณากรอกชั้นเรียนหรือกลุ่มเรียน');
      soundFx.wrong();
      return;
    }
    if (!nickname.trim()) {
      setErrorMsg('กรุณากรอกชื่อเล่น/ชื่อ Avatar');
      soundFx.wrong();
      return;
    }
    if (!registerPassword.trim()) {
      setErrorMsg('กรุณาตั้งรหัสผ่านสำหรับเข้าสู่ระบบ');
      soundFx.wrong();
      return;
    }
    if (registerPassword.trim().length < 4) {
      setErrorMsg('รหัสผ่านต้องมีความยาวอย่างน้อย 4 ตัวอักษร');
      soundFx.wrong();
      return;
    }
    if (registerPassword.trim() !== confirmPassword.trim()) {
      setErrorMsg('รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน');
      soundFx.wrong();
      return;
    }

    // Check if studentId already exists in registered list
    const existingIndex = savedPlayers.findIndex(
      (p) => p.studentId.trim().toLowerCase() === studentId.trim().toLowerCase()
    );

    const player: PlayerInfo = {
      id: existingIndex >= 0 ? savedPlayers[existingIndex].id : 'P_' + Date.now().toString(36),
      studentId: studentId.trim(),
      fullName: fullName.trim(),
      classGroup: classGroup.trim(),
      nickname: nickname.trim(),
      password: registerPassword.trim(),
      avatarId,
      difficulty,
      registeredAt: new Date().toISOString()
    };

    savePlayerToStorage(player);
    soundFx.correct();
    setSuccessMsg('ลงทะเบียนสร้างบัญชีผู้เล่นเรียบร้อยแล้ว!');

    setTimeout(() => {
      onRegister(player);
    }, 450);
  };

  // Quick Select Saved Player to autofill Login Form
  const handleSelectSavedAccount = (p: PlayerInfo) => {
    soundFx.click();
    setLoginStudentId(p.studentId);
    setErrorMsg('');
    setSuccessMsg(`เลือกรหัสนักศึกษา: ${p.studentId} (${p.nickname}) - กรุณากรอกรหัสผ่านเพื่อเข้าสู่ระบบ`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070b14]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      {/* Outer Space Card */}
      <div className="bg-[#0f172a] border border-sky-500/40 text-slate-100 rounded-3xl w-full max-w-xl p-6 sm:p-8 shadow-[0_0_50px_rgba(14,165,233,0.15)] my-8 relative">
        {/* Glow corner */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer border border-slate-700 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-950/80 text-sky-300 text-xs font-bold uppercase tracking-wider border border-sky-700/80 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-pulse" /> ระบบเข้าสู่ระบบ & ลงทะเบียนผู้เรียน
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-indigo-200 to-emerald-300 tracking-tight">
            {activeTab === 'login' ? 'เข้าสู่ระบบบัญชีผู้เรียน' : 'สมัครสมาชิกผู้เรียนใหม่'}
          </h2>
          <p className="text-xs text-slate-400">
            {activeTab === 'login'
              ? 'กรอกรหัสนักเรียน/นักศึกษา และ รหัสผ่าน เพื่อเข้าใช้งานและบันทึกคะแนน'
              : 'กรอกข้อมูลส่วนตัว ตั้งรหัสผ่าน และเลือกระดับความยากเพื่อสร้างบัญชี'}
          </p>
        </div>

        {/* Login vs Register Tab Selector */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-900/90 rounded-2xl border border-slate-800 mb-6">
          <button
            type="button"
            onClick={() => {
              soundFx.click();
              setActiveTab('login');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'login'
                ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-lg shadow-sky-600/30 border border-sky-400/50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>เข้าสู่ระบบ (Login)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundFx.click();
              setActiveTab('register');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'register'
                ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-lg shadow-sky-600/30 border border-sky-400/50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>สมัครสมาชิกใหม่ (Register)</span>
          </button>
        </div>

        {/* Notifications */}
        {errorMsg && (
          <div className="mb-5 p-3.5 rounded-2xl bg-rose-950/90 border border-rose-700 text-rose-200 text-xs flex items-center gap-2.5 shadow-lg">
            <span className="text-base">⚠️</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-5 p-3.5 rounded-2xl bg-emerald-950/90 border border-emerald-700 text-emerald-200 text-xs flex items-center gap-2.5 shadow-lg">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* ==================== TAB 1: LOGIN MODE (Student ID + Password) ==================== */}
        {activeTab === 'login' && (
          <div className="space-y-6">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Student ID Input */}
              <div>
                <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <BadgeCheck className="w-4 h-4 text-sky-400" />
                  <span>รหัสนักเรียน / นักศึกษา *</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="เช่น 6802041510040"
                    value={loginStudentId}
                    onChange={(e) => setLoginStudentId(e.target.value)}
                    className="w-full bg-slate-950/90 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-sky-400" />
                  <span>รหัสผ่าน (Password) *</span>
                </label>
                <div className="relative">
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    placeholder="กรอกรหัสผ่านของคุณ"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-slate-950/90 border border-slate-700 rounded-xl pl-4 pr-11 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 p-1"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Login Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-600 via-indigo-600 to-sky-600 hover:from-sky-500 hover:to-indigo-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-sky-600/30 transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider border border-sky-400/50 mt-2"
              >
                <LogIn className="w-5 h-5" />
                <span>เข้าสู่ระบบ (Login)</span>
              </button>
            </form>

            {/* Registered Accounts on this device for quick tap */}
            {savedPlayers.length > 0 && (
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  หรือคลิกเลือกรหัสนักศึกษาที่มีในเครื่องเพื่อกรอกรหัสผ่านง่ายขึ้น:
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {savedPlayers.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleSelectSavedAccount(p)}
                      className={`p-3 rounded-xl bg-slate-950 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        loginStudentId === p.studentId
                          ? 'border-sky-500 bg-sky-950/40 ring-1 ring-sky-500/50'
                          : 'border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-sky-950 border border-sky-800 flex items-center justify-center text-lg shrink-0">
                          {p.avatarId || '🧭'}
                        </div>
                        <div>
                          <div className="font-bold text-xs text-white">
                            {p.nickname} <span className="text-slate-400 font-normal">({p.fullName})</span>
                          </div>
                          <div className="text-[11px] text-sky-400 font-mono">
                            รหัส: {p.studentId} • {p.classGroup}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-1 rounded bg-slate-800 text-slate-300 font-bold">
                        เลือก
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 2: REGISTER MODE ==================== */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            {/* Avatar Selection */}
            <div>
              <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider mb-2">
                1. เลือก Avatar ประจำตัว
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {AVATARS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => {
                      soundFx.click();
                      setAvatarId(av.id);
                    }}
                    className={`p-2 rounded-2xl border text-center transition-all cursor-pointer ${
                      avatarId === av.id
                        ? 'bg-sky-600/30 border-sky-400 shadow-lg shadow-sky-500/20 scale-105'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-2xl mb-1">{av.id}</div>
                    <div className="text-[10px] text-slate-300 font-medium truncate">{av.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Student ID */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1 uppercase tracking-wider">
                  <BadgeCheck className="w-3.5 h-3.5 text-sky-400" /> รหัสนักเรียน/นักศึกษา *
                </label>
                <input
                  type="text"
                  placeholder="เช่น 6802041510040"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
                  required
                />
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1 uppercase tracking-wider">
                  <User className="w-3.5 h-3.5 text-sky-400" /> ชื่อ – นามสกุล *
                </label>
                <input
                  type="text"
                  placeholder="เช่น นายสมชาย ใจดี"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              {/* Class/Group */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1 uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5 text-sky-400" /> ชั้นเรียน/กลุ่มเรียน *
                </label>
                <input
                  type="text"
                  placeholder="เช่น ม.5/1 หรือ กลุ่มภูมิศาสตร์"
                  value={classGroup}
                  onChange={(e) => setClassGroup(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              {/* Nickname */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1 uppercase tracking-wider">
                  <Smile className="w-3.5 h-3.5 text-sky-400" /> ชื่อเล่น/ชื่อ Avatar *
                </label>
                <input
                  type="text"
                  placeholder="เช่น GeoMaster"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              {/* Register Password */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1 uppercase tracking-wider">
                  <KeyRound className="w-3.5 h-3.5 text-sky-400" /> ตั้งรหัสผ่าน (Password) *
                </label>
                <div className="relative">
                  <input
                    type={showRegisterPassword ? 'text' : 'password'}
                    placeholder="อย่างน้อย 4 ตัวอักษร"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-3.5 pr-10 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 p-1"
                  >
                    {showRegisterPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1 uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5 text-sky-400" /> ยืนยันรหัสผ่าน *
                </label>
                <input
                  type="password"
                  placeholder="พิมพ์รหัสผ่านอีกครั้ง"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
                  required
                />
              </div>
            </div>

            {/* Difficulty Selection */}
            <div>
              <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider mb-2">
                2. เลือกระดับความยากของเกม
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Level 1: Normal (Easy) */}
                <button
                  type="button"
                  onClick={() => {
                    soundFx.click();
                    setDifficulty('easy');
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer relative ${
                    difficulty === 'easy'
                      ? 'bg-sky-600/20 border-sky-400 ring-1 ring-sky-500/30'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-bold text-xs text-sky-300">ระดับ 1: ทั่วไป (Normal Mode)</span>
                    {difficulty === 'easy' && <Check className="w-4 h-4 text-sky-400" />}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    มีรูปภาพเอกลักษณ์ประจำประเทศ (ธงชาติ, สถานที่สำคัญ) ให้ดู 3 คำใบ้
                  </p>
                </button>

                {/* Level 2: Hard */}
                <button
                  type="button"
                  onClick={() => {
                    soundFx.click();
                    setDifficulty('hard');
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer relative ${
                    difficulty === 'hard'
                      ? 'bg-amber-500/10 border-amber-500 ring-1 ring-amber-500/30'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-bold text-xs text-amber-400">ระดับ 2: ท้าทาย (Hard Mode)</span>
                    {difficulty === 'hard' && <Check className="w-4 h-4 text-amber-400" />}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    ไม่มีรูปภาพ ใช้เฉพาะพิกัด ทวีป ระยะทาง กม. และทิศทางเท่านั้น
                  </p>
                </button>
              </div>
            </div>

            {/* Submit Register Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-600 via-indigo-600 to-sky-600 hover:from-sky-500 hover:to-indigo-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-sky-600/30 transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider border border-sky-400/50"
              >
                <span>ลงทะเบียนและสร้างบัญชี</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
