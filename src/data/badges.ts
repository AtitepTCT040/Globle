import { Badge } from '../types';

export const GAME_BADGES: Badge[] = [
  {
    id: 'badge_beginner',
    name: 'เหรียญผู้เริ่มต้น (Beginner Badge)',
    description: 'ปลดล็อกเมื่อเริ่มภารกิจและผ่านด่านที่ 1 (การจดจำ)',
    icon: '🌱',
    color: 'from-emerald-400 to-teal-600',
    condition: 'ผ่านด่านที่ 1 การจดจำเอกลักษณ์ประเทศ'
  },
  {
    id: 'badge_problem_solver',
    name: 'เหรียญนักแก้ปัญหา (Problem Solver Badge)',
    description: 'ปลดล็อกเมื่อตอบถูกต่อเนื่อง 3 ข้อขึ้นไป หรือผ่านด่านที่ 2 (การทำความเข้าใจ)',
    icon: '🧭',
    color: 'from-blue-400 to-indigo-600',
    condition: 'ตอบถูกต่อเนื่อง หรือผ่านด่านที่ 2 การทำความเข้าใจภูมิศาสตร์'
  },
  {
    id: 'badge_expert',
    name: 'เหรียญผู้เชี่ยวชาญ (Expert Badge)',
    description: 'ปลดล็อกเมื่อทำคะแนนได้มากกว่า 80% หรือผ่านครบทั้ง 3 ด่าน',
    icon: '🏆',
    color: 'from-amber-400 to-yellow-600',
    condition: 'ได้คะแนนรวม 80% ขึ้นไป หรือผ่านครบทั้ง 3 ด่าน'
  },
  {
    id: 'badge_speed_explorer',
    name: 'เหรียญนักสำรวจความเร็ว (Speed Explorer)',
    description: 'ปลดล็อกเมื่อจบเกมในเวลาน้อยกว่า 3 นาที พร้อมคะแนนมากกว่า 70%',
    icon: '⚡',
    color: 'from-purple-400 to-fuchsia-600',
    condition: 'ใช้เวลาไม่เกิน 3 นาที และคะแนนผ่านเกณฑ์ 70%'
  },
  {
    id: 'badge_master_globle',
    name: 'เหรียญมาสเตอร์ Globle (Master Explorer)',
    description: 'ปลดล็อกเมื่อไขปริศนาระยะทางประเทศ Globle ถูกต้องในระดับท้าทาย (Hard Mode)',
    icon: '🌍',
    color: 'from-rose-400 to-red-600',
    condition: 'ทายประเทศปริศนาสำเร็จในระดับความยาก Hard'
  }
];
