import React, { useState, useEffect } from 'react';
import { Trophy, Users, Award, Clock, Search, Download, Table, ArrowLeft, RefreshCw, Sparkles, Filter } from 'lucide-react';
import { GameRecord, DashboardStats } from '../types';
import { getLocalRecords, calculateDashboardStats } from '../utils/googleSheets';
import { soundFx } from '../utils/audio';

interface DashboardScreenProps {
  onBackToHome: () => void;
  onOpenSheetsGuide: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onBackToHome,
  onOpenSheetsGuide
}) => {
  const [records, setRecords] = useState<GameRecord[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalPlayers: 0,
    avgScore: 0,
    highestScore: 0,
    lowestScore: 0,
    avgTimeSeconds: 0,
    passRate: 0
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClassGroup, setSelectedClassGroup] = useState<string>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const data = getLocalRecords();
    setRecords(data);
    setStats(calculateDashboardStats(data));
  };

  // Get unique class groups
  const classGroups = Array.from(new Set(records.map((r) => r.classGroup))).filter(Boolean);

  // Filter records
  const filteredRecords = records.filter((r) => {
    const matchSearch =
      r.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.nickname.toLowerCase().includes(searchTerm.toLowerCase());
    const matchClass = selectedClassGroup === 'all' || r.classGroup === selectedClassGroup;
    return matchSearch && matchClass;
  });

  // Export to CSV
  const handleExportCSV = () => {
    soundFx.click();
    if (records.length === 0) return;

    const headers = [
      'Player ID',
      'Student ID',
      'Full Name',
      'Nickname',
      'Class Group',
      'Difficulty',
      'Total Score',
      'Max Score',
      'Percentage',
      'Correct Count',
      'Wrong Count',
      'Duration (s)',
      'Performance Rank',
      'Badges',
      'Status'
    ];

    const csvRows = [
      headers.join(','),
      ...records.map((r) =>
        [
          `"${r.playerId}"`,
          `"${r.studentId}"`,
          `"${r.fullName}"`,
          `"${r.nickname}"`,
          `"${r.classGroup}"`,
          `"${r.difficulty}"`,
          r.totalScore,
          r.maxScore,
          `"${r.percentage}%"`,
          r.correctCount,
          r.wrongCount,
          r.durationSeconds,
          `"${r.performanceRank}"`,
          `"${r.unlockedBadges.join('; ')}"`,
          `"${r.gameStatus}"`
        ].join(',')
      )
    ];

    const blob = new Blob(['\uFEFF' + csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `globle_explorer_dashboard_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6 text-slate-100 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundFx.click();
              onBackToHome();
            }}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-100 flex items-center gap-2 tracking-tight">
              <Trophy className="w-6 h-6 text-amber-400" /> แดชบอร์ด & อันดับผู้เรียน (Dashboard)
            </h1>
            <p className="text-xs text-slate-400">ระบบบันทึกคะแนนและวิเคราะห์ผลสัมฤทธิ์การเรียนรู้ภูมิศาสตร์โลก</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              soundFx.click();
              onOpenSheetsGuide();
            }}
            className="px-3.5 py-2 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 text-indigo-300 text-xs font-bold border border-indigo-800 transition-colors flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
          >
            <Table className="w-4 h-4 text-indigo-400" />
            <span>เชื่อมต่อ Google Sheets</span>
          </button>

          <button
            onClick={handleExportCSV}
            disabled={records.length === 0}
            className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-colors disabled:opacity-40 cursor-pointer flex items-center gap-1.5 uppercase tracking-wider"
          >
            <Download className="w-4 h-4 text-indigo-400" />
            <span>ดาวน์โหลด CSV</span>
          </button>
        </div>
      </div>

      {/* Aggregate Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {/* Total Players */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl space-y-1">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-indigo-400" /> ผู้เล่นทั้งหมด
          </div>
          <div className="text-2xl font-mono font-bold text-slate-100">{stats.totalPlayers} คน</div>
        </div>

        {/* Avg Score */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl space-y-1">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-400" /> คะแนนเฉลี่ย
          </div>
          <div className="text-2xl font-mono font-bold text-amber-400">{stats.avgScore} pts</div>
        </div>

        {/* High & Low Score */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl space-y-1">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-indigo-400" /> คะแนนสูงสุด / ต่ำสุด
          </div>
          <div className="text-lg font-mono font-bold text-emerald-400">
            {stats.highestScore} <span className="text-xs text-slate-400 font-sans">/ {stats.lowestScore}</span>
          </div>
        </div>

        {/* Avg Time */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl space-y-1">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-indigo-400" /> เวลาเฉลี่ยที่ใช้
          </div>
          <div className="text-2xl font-mono font-bold text-indigo-300">{stats.avgTimeSeconds}s</div>
        </div>

        {/* Pass Rate */}
        <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-2xl space-y-1 col-span-2 sm:col-span-1">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> อัตราการผ่านภารกิจ
          </div>
          <div className="text-2xl font-mono font-bold text-indigo-300">{stats.passRate}%</div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <input
              type="text"
              placeholder="ค้นหาชื่อ, รหัสนักเรียน, ชื่อเล่น..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0f172a] border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>

          {classGroups.length > 0 && (
            <div className="flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-slate-400 hidden sm:block" />
              <select
                value={selectedClassGroup}
                onChange={(e) => setSelectedClassGroup(e.target.value)}
                className="bg-[#0f172a] border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">ทุกชั้น/กลุ่มเรียน</option>
                {classGroups.map((cg) => (
                  <option key={cg} value={cg}>
                    {cg}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <button
          onClick={() => {
            soundFx.click();
            loadData();
          }}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> รีเฟรชข้อมูล
        </button>
      </div>

      {/* Leaderboard Records Table */}
      <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#0f172a] border-b border-slate-700 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-3 text-center">อันดับ</th>
                <th className="p-3">ผู้เล่น</th>
                <th className="p-3">รหัสนักเรียน</th>
                <th className="p-3">ชั้น/กลุ่ม</th>
                <th className="p-3">ระดับ</th>
                <th className="p-3 text-right">คะแนน</th>
                <th className="p-3 text-center">%</th>
                <th className="p-3 text-right">เวลาที่ใช้</th>
                <th className="p-3">เหรียญรางวัล</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((r, idx) => (
                  <tr key={r.id || idx} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 text-center font-bold font-mono">
                      {idx === 0 ? '🥇 1' : idx === 1 ? '🥈 2' : idx === 2 ? '🥉 3' : idx + 1}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{r.avatarId || '🧭'}</span>
                        <div>
                          <div className="font-bold text-slate-100">{r.fullName}</div>
                          <div className="text-[10px] text-indigo-400 font-mono">{r.nickname}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-slate-300 font-mono">{r.studentId}</td>
                    <td className="p-3 text-slate-300">{r.classGroup}</td>
                    <td className="p-3 text-slate-400">
                      {r.difficulty === 'easy' ? 'ระดับ 1 (ง่าย)' : 'ระดับ 2 (ยาก)'}
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-amber-400">{r.totalScore}</td>
                    <td className="p-3 text-center font-mono font-bold text-emerald-400">{r.percentage}%</td>
                    <td className="p-3 text-right font-mono text-indigo-300">{r.timeSpentFormatted}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-1">
                        {r.unlockedBadges.slice(0, 3).map((bId) => (
                          <span key={bId} className="text-base" title={bId}>
                            {bId.includes('beginner')
                              ? '🌱'
                              : bId.includes('solver')
                              ? '🧭'
                              : bId.includes('expert')
                              ? '🏆'
                              : '⚡'}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-slate-500">
                    ยังไม่มีข้อมูลผลการเล่นในขณะนี้ เมื่อผู้เรียนเล่นจบเกม ข้อมูลจะปรากฏขึ้นที่นี่โดยอัตโนมัติ
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
