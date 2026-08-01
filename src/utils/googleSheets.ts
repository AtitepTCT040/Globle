import { GameRecord, DashboardStats } from '../types';

const LOCAL_STORAGE_KEY = 'globle_explorer_records_v1';
const GOOGLE_SHEET_WEBAPP_URL_KEY = 'globle_explorer_apps_script_url';

export const DEFAULT_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1K4L4wxheXs_z0jCKd04bLcRqszBMWCigDqd_yiB3J4w/edit?gid=0#gid=0';

// Save WebApp URL
export function saveWebappUrl(url: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(GOOGLE_SHEET_WEBAPP_URL_KEY, url.trim());
  }
}

export function getWebappUrl(): string {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(GOOGLE_SHEET_WEBAPP_URL_KEY) || '';
  }
  return '';
}

// Check if URL looks like a valid Apps Script Web App execution endpoint
export function validateSheetUrl(url: string): { isValidScriptUrl: boolean; isSheetDocumentUrl: boolean; errorMsg?: string } {
  const cleanUrl = url.trim();
  if (!cleanUrl) {
    return { isValidScriptUrl: false, isSheetDocumentUrl: false, errorMsg: 'ยังไม่ได้ใส่ URL' };
  }
  if (cleanUrl.includes('docs.google.com/spreadsheets')) {
    return {
      isValidScriptUrl: false,
      isSheetDocumentUrl: true,
      errorMsg: 'คุณกำลังวางลิงก์หน้าตาราง Google Sheets! กรุณานำ URL นี้ไปเปิดใน Apps Script แล้วคัดลอก "URL เว็บแอป" (https://script.google.com/macros/s/.../exec) มาวางแทน'
    };
  }
  if (cleanUrl.includes('script.google.com/macros/s/')) {
    return { isValidScriptUrl: true, isSheetDocumentUrl: false };
  }
  return { isValidScriptUrl: true, isSheetDocumentUrl: false };
}

// Get stored records from LocalStorage
export function getLocalRecords(): GameRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load local game records', e);
    return [];
  }
}

// Save record locally and attempt Google Sheet Web App Sync
export async function saveGameRecord(record: GameRecord): Promise<{ success: boolean; sheetSynced: boolean; message: string }> {
  // 1. Save to LocalStorage
  const records = getLocalRecords();
  records.unshift(record); // newest first
  if (typeof window !== 'undefined') {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
  }

  // 2. Try Google Apps Script WebApp sync if URL exists
  const webAppUrl = getWebappUrl();
  let sheetSynced = false;
  let syncMsg = 'บันทึกข้อมูลคะแนนในเครื่องเรียบร้อยแล้ว';

  if (webAppUrl && webAppUrl.startsWith('http')) {
    const urlCheck = validateSheetUrl(webAppUrl);
    if (urlCheck.isSheetDocumentUrl) {
      return {
        success: true,
        sheetSynced: false,
        message: '⚠️ บันทึกในเครื่องแล้ว แต่วาง URL ผิดประเภท (วางลิงก์ตารางแทนที่จะเป็น Web App URL จาก Apps Script)'
      };
    }

    try {
      // Send webhook via text/plain JSON payload for Google Apps Script compatibility
      await fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors', // standard Apps Script webhook mode
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(record)
      });
      sheetSynced = true;
      syncMsg = '✅ ส่งข้อมูลคะแนนไป Google Sheets และบันทึกสำเร็จ!';
    } catch (err) {
      console.warn('Google Sheet sync error (falling back to local storage):', err);
      syncMsg = 'บันทึกในเครื่องเรียบร้อยแล้ว (การเชื่อมต่อ Google Sheets ติดขัด)';
    }
  } else {
    syncMsg = 'บันทึกในเครื่องแล้ว (ยังไม่ได้ตั้งค่า Web App URL ของ Google Sheets)';
  }

  return { success: true, sheetSynced, message: syncMsg };
}

// Compute dashboard aggregate stats
export function calculateDashboardStats(records: GameRecord[]): DashboardStats {
  if (records.length === 0) {
    return {
      totalPlayers: 0,
      avgScore: 0,
      highestScore: 0,
      lowestScore: 0,
      avgTimeSeconds: 0,
      passRate: 0
    };
  }

  const totalPlayers = records.length;
  const totalScore = records.reduce((sum, r) => sum + r.totalScore, 0);
  const avgScore = Math.round(totalScore / totalPlayers);
  const highestScore = Math.max(...records.map((r) => r.totalScore));
  const lowestScore = Math.min(...records.map((r) => r.totalScore));
  const totalTime = records.reduce((sum, r) => sum + r.durationSeconds, 0);
  const avgTimeSeconds = Math.round(totalTime / totalPlayers);
  
  const passedCount = records.filter((r) => r.percentage >= 60).length;
  const passRate = Math.round((passedCount / totalPlayers) * 100);

  return {
    totalPlayers,
    avgScore,
    highestScore,
    lowestScore,
    avgTimeSeconds,
    passRate
  };
}

// Generate ready-to-paste Google Apps Script code for Google Sheet integration
export const GOOGLE_APPS_SCRIPT_CODE = `
/**
 * Google Apps Script for Globle Explorer Game Data Sync
 * Google Sheet Target: https://docs.google.com/spreadsheets/d/1K4L4wxheXs_z0jCKd04bLcRqszBMWCigDqd_yiB3J4w/edit
 * 
 * Instructions:
 * 1. Open your Google Sheet
 * 2. Click Extensions (ส่วนขยาย) > Apps Script
 * 3. Delete existing code, paste this code, and click Save (💾)
 * 4. Click Deploy (การตั้งค่าการใช้งาน) > New Deployment (การตั้งค่าการใช้งานใหม่)
 * 5. Select type: Web App (เว็บแอป)
 * 6. Execute as: Me (ฉัน)
 * 7. Who has access: Anyone (ทุกคน)
 * 8. Click Deploy, Authorize access, and COPY the Web App URL!
 * 9. Paste the Web App URL into the Globle Explorer game setting panel!
 */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Create Header Row if empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "วันเวลาลงบันทึก",
      "รหัสผู้เรียน (Student ID)",
      "ชื่อ-นามสกุล (Full Name)",
      "ชื่อเล่น (Nickname)",
      "ชั้น/กลุ่มเรียน (Class/Group)",
      "ระดับความยาก (Difficulty)",
      "คะแนนที่ได้ (Score)",
      "คะแนนเต็ม (Max Score)",
      "คิดเป็นร้อยละ (%)",
      "จำนวนข้อที่ตอบถูก",
      "จำนวนข้อที่ตอบผิด",
      "เวลาที่ใช้ (วินาที)",
      "ระดับผลการเล่น (Rank)",
      "เหรียญรางวัลที่ได้รับ",
      "สถานะเกม"
    ]);
  }
  
  try {
    var rawContent = e.postData.contents;
    var data = JSON.parse(rawContent);
    
    sheet.appendRow([
      new Date().toLocaleString("th-TH"),
      data.studentId || "-",
      data.fullName || "-",
      data.nickname || "-",
      data.classGroup || "-",
      data.difficulty === "easy" ? "ระดับ 1 (มีรูปเอกลักษณ์)" : "ระดับ 2 (ไม่มีรูป)",
      data.totalScore || 0,
      data.maxScore || 0,
      (data.percentage || 0) + "%",
      data.correctCount || 0,
      data.wrongCount || 0,
      data.durationSeconds || 0,
      data.performanceRank || "-",
      (data.unlockedBadges || []).join(", "),
      data.gameStatus === "completed" ? "จบเกมสมบูรณ์" : "จบเกม"
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ status: "active", message: "Globle Explorer WebApp Ready!" }))
    .setMimeType(ContentService.MimeType.JSON);
}
`;
