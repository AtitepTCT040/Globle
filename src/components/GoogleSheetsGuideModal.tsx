import React, { useState } from 'react';
import { Table, Copy, Check, ExternalLink, X, Save, AlertCircle, Sparkles, Send } from 'lucide-react';
import { DEFAULT_SHEET_URL, GOOGLE_APPS_SCRIPT_CODE, getWebappUrl, saveWebappUrl, validateSheetUrl, saveGameRecord } from '../utils/googleSheets';
import { soundFx } from '../utils/audio';

interface GoogleSheetsGuideModalProps {
  onClose: () => void;
}

export const GoogleSheetsGuideModal: React.FC<GoogleSheetsGuideModalProps> = ({ onClose }) => {
  const [webappUrl, setWebappUrl] = useState(getWebappUrl());
  const [copied, setCopied] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isTesting, setIsTesting] = useState(false);

  const handleCopyCode = () => {
    soundFx.click();
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg('');
    setErrorMsg('');

    const check = validateSheetUrl(webappUrl);
    if (check.isSheetDocumentUrl) {
      setErrorMsg(check.errorMsg || 'โปรดวาง Web App URL จาก Apps Script ไม่ใช่ลิงก์ตาราง Google Sheets');
      soundFx.wrong();
      return;
    }

    soundFx.correct();
    saveWebappUrl(webappUrl.trim());
    setSavedMsg('บันทึก Web App URL เรียบร้อยแล้ว! ระบบพร้อมบันทึกคะแนนเข้า Google Sheets อัตโนมัติ');
  };

  const handleTestSync = async () => {
    setIsTesting(true);
    setSavedMsg('');
    setErrorMsg('');

    const testUrl = webappUrl.trim();
    if (!testUrl) {
      setErrorMsg('กรุณาวาง Web App URL ก่อนกดทดสอบ');
      setIsTesting(false);
      soundFx.wrong();
      return;
    }

    const check = validateSheetUrl(testUrl);
    if (check.isSheetDocumentUrl) {
      setErrorMsg(check.errorMsg || 'โปรดวาง Web App URL จาก Apps Script');
      setIsTesting(false);
      soundFx.wrong();
      return;
    }

    saveWebappUrl(testUrl);

    // Send a test record
    const res = await saveGameRecord({
      id: 'TEST_' + Date.now().toString(36),
      playerId: 'P_TEST',
      fullName: 'ระบบทดสอบการบันทึก',
      studentId: 'TEST-001',
      classGroup: 'ทดสอบ',
      nickname: 'TestUser',
      avatarId: '🧪',
      difficulty: 'easy',
      startTime: new Date().toISOString(),
      endTime: new Date().toISOString(),
      totalScore: 100,
      maxScore: 100,
      percentage: 100,
      correctCount: 1,
      wrongCount: 0,
      durationSeconds: 10,
      clearedStages: [1],
      unlockedBadges: ['badge_test'],
      gameStatus: 'completed',
      timeSpentFormatted: '10 วินาที',
      performanceRank: '🧪 บัญชีทดสอบระบบ'
    });

    setIsTesting(false);
    if (res.sheetSynced) {
      soundFx.correct();
      setSavedMsg('🎉 ทดสอบส่งข้อมูลสำเร็จ! ตรวจสอบแถวใหม่ใน Google Sheets ของคุณได้เลย');
    } else {
      soundFx.wrong();
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0f172a]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-[#0f172a] border border-sky-800 text-slate-100 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl my-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer border border-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="p-3.5 rounded-2xl bg-sky-950 text-sky-300 border border-sky-800 shadow-md">
            <Table className="w-7 h-7 text-sky-400" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
              การตั้งค่าและบันทึกคะแนนลง Google Sheets
            </h2>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <span>ไฟล์ Google Sheet ของระบบ:</span>
              <a
                href={DEFAULT_SHEET_URL}
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 underline font-mono inline-flex items-center gap-1 font-semibold hover:text-sky-300"
              >
                <span>เปิดดูตาราง (Click)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>
        </div>

        {/* Notifications */}
        {savedMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-950/90 border border-emerald-700 text-emerald-200 text-xs flex items-center gap-2 shadow-lg">
            <Check className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{savedMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-rose-950/90 border border-rose-700 text-rose-200 text-xs flex items-center gap-2 shadow-lg">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="space-y-5 text-xs sm:text-sm text-slate-300">
          {/* Step 1: Apps Script Copy */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-sky-900/60 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-sky-300 flex items-center gap-1.5 text-sm uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-sky-400" /> ขั้นตอนที่ 1: คัดลอกโค้ด Google Apps Script
              </span>
              <button
                onClick={handleCopyCode}
                className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider shadow-lg shadow-sky-600/30 border border-sky-400/50"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'คัดลอกสำเร็จ!' : 'คัดลอกโค้ด'}</span>
              </button>
            </div>

            <ol className="list-decimal list-inside text-xs text-slate-300 space-y-2 leading-relaxed">
              <li>เปิดตาราง Google Sheet ของคุณ (<a href={DEFAULT_SHEET_URL} target="_blank" rel="noreferrer" className="text-sky-400 underline font-mono">1K4L4wxheXs...</a>)</li>
              <li>คลิกเมนู <b>Extensions (ส่วนขยาย)</b> &gt; <b>Apps Script</b></li>
              <li>ลบโค้ดเก่าใน Apps Script ทั้งหมด แล้วนำโค้ดที่คัดลอกไปวาง (กด 💾 เพื่อบันทึก)</li>
              <li>คลิกปุ่ม <b>Deploy (การตั้งค่าการใช้งาน)</b> &gt; <b>New Deployment (การตั้งค่าการใช้งานใหม่)</b></li>
              <li>เลือกประเภท <b>Web App (เว็บแอป)</b> | Execute as: <b>Me</b> | Who has access: <b>Anyone</b></li>
              <li>กด Deploy ให้สิทธิ์การใช้งาน แล้วคัดลอก <b>Web App URL</b> (ขึ้นต้นด้วย <code className="text-sky-300 font-mono">https://script.google.com/macros/s/.../exec</code>) มาวางในช่องขั้นตอนที่ 2</li>
            </ol>
          </div>

          {/* Step 2: WebApp URL Input */}
          <form onSubmit={handleSaveUrl} className="p-4 rounded-2xl bg-slate-900/90 border border-sky-900/60 space-y-3">
            <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider">
              ขั้นตอนที่ 2: วาง Web App URL จาก Google Apps Script (ไม่ใช่ลิงก์หน้าตาราง)
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
                value={webappUrl}
                onChange={(e) => setWebappUrl(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider shadow"
                >
                  <Save className="w-4 h-4" />
                  <span>บันทึก</span>
                </button>
                <button
                  type="button"
                  onClick={handleTestSync}
                  disabled={isTesting}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider shadow border border-emerald-400/50 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isTesting ? 'กำลังทดสอบ...' : 'ทดสอบส่ง'}</span>
                </button>
              </div>
            </div>
            <p className="text-[11px] text-slate-400">
              💡 หลังบันทึก Web App URL สำเร็จ เมื่อผู้เรียนเล่นเกมจบแต่ละด่าน หรือลงทะเบียน ระบบจะส่งคะแนนและสถิติเข้า Google Sheets ให้อัตโนมัติทันที
            </p>
          </form>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer border border-slate-700"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
