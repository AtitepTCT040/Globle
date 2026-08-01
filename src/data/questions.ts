import { Question } from '../types';

export const QUESTION_BANK: Question[] = [
  // --- ROUND 1: ASIAN EXPLORER ---
  {
    id: 'q1',
    stage: 1,
    type: 'globle_distance',
    title: 'ปริศนา Globle #1: ดินแดนแห่งซากุระและฟูจิ',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ประเทศเกาะในเอเชียตะวันออก มียอดเขาไฟฟูจิ ดอกซากุระ และเมืองหลวงชื่อ "โตเกียว"',
    category: 'เอเชียตะวันออก',
    difficulty: 'easy',
    points: 100,
    targetCountryCode: 'JP',
    explanation: 'ประเทศญี่ปุ่น (Japan) เป็นประเทศหมู่เกาะในเอเชียตะวันออก มีภูเขาไฟฟูจิเป็นจุดสูงสุดของประเทศ (3,776 เมตร)',
    learningTip: 'เกาะฮอนชูเป็นเกาะที่ใหญ่ที่สุดของญี่ปุ่น และโตเกียวเป็นเมืองหลวง',
    visualClues: [
      { type: 'landmark', urlOrText: '🗻 ภูเขาไฟฟูจิ และดอกซากุระ', caption: 'สัญลักษณ์ทางธรรมชาติประจำชาติ' },
      { type: 'flag', urlOrText: '🇯🇵 ธงชาติตะวันเจิดจ้า (Hinomaru)', caption: 'วงกลมสีแดงบนผืนผ้าสีขาว' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: โตเกียว (Tokyo)', caption: 'ศูนย์กลางนวัตกรรมและเทคโนโลยี' }
    ]
  },
  {
    id: 'q2',
    stage: 1,
    type: 'globle_distance',
    title: 'ปริศนา Globle #2: ดินแดนหอไอเฟลและศิลปะ',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ตั้งอยู่ในยุโรปตะวันตก มีสถาปัตยกรรมหอไอเฟล พิพิธภัณฑ์ลูฟฟร์ และเมืองหลวงชื่อ "ปารีส"',
    category: 'ยุโรปตะวันตก',
    difficulty: 'easy',
    points: 100,
    targetCountryCode: 'FR',
    explanation: 'ประเทศฝรั่งเศส (France) มีชื่อเสียงด้านศิลปะ แฟชั่น สถาปัตยกรรมระดับโลก และเป็นหนึ่งในมหาอำนาจยุโรป',
    learningTip: 'ฝรั่งเศสมีรูปทรงดินแดนคล้ายหกเหลี่ยม (L\'Hexagone)',
    visualClues: [
      { type: 'landmark', urlOrText: '🇫🇷 หอไอเฟล (Eiffel Tower)', caption: 'สร้างขึ้นในปี ค.ศ. 1889 กรุงปารีส' },
      { type: 'flag', urlOrText: '🇫🇷 ธงสามสี (Tricolore)', caption: 'น้ำเงิน-ขาว-แดง' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: ปารีส (Paris)', caption: 'มหานครแห่งความโรแมนติก' }
    ]
  },
  {
    id: 'q3',
    stage: 1,
    type: 'globle_distance',
    title: 'ปริศนา Globle #3: อารยธรรมลุ่มแม่น้ำไนล์',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ตั้งอยู่ในแอฟริกาเหนือ มีกลุ่มพีระมิดแห่งกีซา มหาสฟิงก์ และแม่น้ำไนล์',
    category: 'แอฟริกาเหนือ',
    difficulty: 'easy',
    points: 100,
    targetCountryCode: 'EG',
    explanation: 'ประเทศอียิปต์ (Egypt) เป็นอารยธรรมโบราณลุ่มแม่น้ำไนล์ มีเมืองหลวงคือไคโร',
    learningTip: 'แม่น้ำไนล์ไหลผ่านอียิปต์จากทิศใต้ขึ้นสู่ทิศเหนือลงสู่ทะเลเมดิเตอร์เรเนียน',
    visualClues: [
      { type: 'landmark', urlOrText: '🔺 พีระมิดแห่งกีซา', caption: 'สิ่งมหัศจรรย์ของโลกยุคโบราณ' },
      { type: 'flag', urlOrText: '🇪🇬 ธงชาติอียิปต์', caption: 'นกอินทรีแห่งศาลาฮุดดีน' },
      { type: 'text_hint', urlOrText: 'แม่น้ำสายหลัก: แม่น้ำไนล์', caption: 'แม่น้ำที่ยาวที่สุดในโลก' }
    ]
  },
  {
    id: 'q4',
    stage: 1,
    type: 'globle_distance',
    title: 'ปริศนา Globle #4: ดินแดนอเมซอนและลูกหนัง',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ประเทศใหญ่ที่สุดในอเมริกาใต้ มีรูปปั้นพระเยซูคริสต์ผู้ไถ่ (Christ the Redeemer) และป่าฝนอเมซอน',
    category: 'อเมริกาใต้',
    difficulty: 'easy',
    points: 100,
    targetCountryCode: 'BR',
    explanation: 'ประเทศบราซิล (Brazil) มีพื้นที่ใหญ่ที่สุดในอเมริกาใต้ ใช้ภาษาโปรตุเกสเป็นภาษาราชการ',
    learningTip: 'เมืองหลวงคือ บราซิเลีย (Brasilia) แต่เมืองใหญ่ชื่อ รีโอเดจาเนโร',
    visualClues: [
      { type: 'landmark', urlOrText: '✝️ รูปปั้น Christ the Redeemer', caption: 'ตั้งอยู่บนยอดเขาคอร์โควาโด' },
      { type: 'flag', urlOrText: '🇧🇷 ธงชาติสีเขียวเหลืองดวงดาว', caption: 'สัญลักษณ์ผืนป่าและแร่ธาตุ' },
      { type: 'text_hint', urlOrText: 'ภาษาทางการ: โปรตุเกส', caption: 'ประเทศเดียวในอเมริกาใต้ที่พูดภาษาโปรตุเกส' }
    ]
  },

  // --- STAGE 2: CONTINENTAL EXPLORATIONS ---
  {
    id: 'q5',
    stage: 2,
    type: 'globle_distance',
    title: 'ปริศนา Globle #5: ดินแดนจิงโจ้และซิดนีย์',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ประเทศที่เป็นทั้งทวีปในซีกโลกใต้ มีโรงละครซิดนีย์โอเปราเฮาส์ จิงโจ้ และโคอาลา',
    category: 'โอเชียเนีย',
    difficulty: 'medium',
    points: 150,
    targetCountryCode: 'AU',
    explanation: 'ออสเตรเลีย (Australia) ครอบคลุมผืนแผ่นดินทวีปโอเชียเนีย มีเมืองหลวงคือ แคนเบอร์รา',
    learningTip: 'ซิดนีย์เป็นเมืองใหญ่ที่สุด แต่แคนเบอร์ราเป็นเมืองหลวงทางการ',
    visualClues: [
      { type: 'landmark', urlOrText: '🦘 จิงโจ้ และ Sydney Opera House', caption: 'ริมอ่าวซิดนีย์ธรรมชาติ' },
      { type: 'flag', urlOrText: '🇦🇺 ธงชาติสีน้ำเงิน กลุ่มดาวกางเขนใต้', caption: 'Southern Cross Star' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: แคนเบอร์รา', caption: 'ทวีปขนาดเล็กที่สุดในโลก' }
    ]
  },
  {
    id: 'q6',
    stage: 2,
    type: 'globle_distance',
    title: 'ปริศนา Globle #6: ดินแดนทัชมาฮาลและแม่น้ำคงคา',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ตั้งอยู่ในเอเชียใต้ มีอนุสรณ์สถานความรักทัชมาฮาล แม่น้ำคงคา และมีประชากรมากที่สุดในโลก',
    category: 'เอเชียใต้',
    difficulty: 'medium',
    points: 150,
    targetCountryCode: 'IN',
    explanation: 'ประเทศอินเดีย (India) ตั้งอยู่ในเอเชียใต้ มีเมืองหลวงคือนิวเดลี เป็นแหล่งกำเนิดศาสนาและอารยธรรมโบราณ',
    learningTip: 'อินเดียมีภาษาและวัฒนธรรมหลากหลายมากกว่า 2,000 กลุ่มชนเผ่า',
    visualClues: [
      { type: 'landmark', urlOrText: '🕌 ทัชมาฮาล (Taj Mahal)', caption: 'สถาปัตยกรรมหินอ่อนขาวเมืองอัครา' },
      { type: 'flag', urlOrText: '🇮🇳 ธงชาติกงล้ออโศกจักร', caption: 'กงล้อสีน้ำเงิน 24 ซี่' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: นิวเดลี (New Delhi)', caption: 'ศูนย์กลางปกครองเอเชียใต้' }
    ]
  },
  {
    id: 'q7',
    stage: 2,
    type: 'globle_distance',
    title: 'ปริศนา Globle #7: มหาอำนาจเทพีเสรีภาพ',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ตั้งอยู่ในอเมริกาเหนือ มีอนุสาวรีย์เทพีเสรีภาพ แกรนด์แคนยอน และทำเนียบขาว',
    category: 'อเมริกาเหนือ',
    difficulty: 'medium',
    points: 150,
    targetCountryCode: 'US',
    explanation: 'สหรัฐอเมริกา (United States) มีเมืองหลวงคือ วอชิงตัน ดี.ซี. ประกอบด้วย 50 รัฐ',
    learningTip: 'รัฐฮาวายและอะแลสกาเป็นสองรัฐที่ตั้งแยกอยู่นอกแผ่นดินใหญ่',
    visualClues: [
      { type: 'landmark', urlOrText: '🗽 เทพีเสรีภาพ (Statue of Liberty)', caption: 'นครนิวยอร์ก' },
      { type: 'flag', urlOrText: '🇺🇸 ธงชาติดาวและแถบ', caption: 'ดาว 50 ดวงแทน 50 รัฐ' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: วอชิงตัน ดี.ซี.', caption: 'ทำเนียบขาว White House' }
    ]
  },
  {
    id: 'q8',
    stage: 2,
    type: 'globle_distance',
    title: 'ปริศนา Globle #8: ดินแดนโคลอสเซียมและปิซา',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: คาบสมุทรยุโรปใต้ มีสนามประลองโคลอสเซียม หอเอนเมืองปิซา และคลองเวนิส',
    category: 'ยุโรปใต้',
    difficulty: 'medium',
    points: 150,
    targetCountryCode: 'IT',
    explanation: 'ประเทศอิตาลี (Italy) มีรูปทรงคล้ายรองเท้าบูท มีเมืองหลวงคือกรุงโรม ศูนย์กลางอารยธรรมโรมัน',
    learningTip: 'นครวาติกันตั้งอยู่ภายในกรุงโรม เป็นประเทศอิสระที่เล็กที่สุดในโลก',
    visualClues: [
      { type: 'landmark', urlOrText: '🏛️ โคลอสเซียม (Colosseum)', caption: 'สนามประลองโรมันโบราณ' },
      { type: 'flag', urlOrText: '🇮🇹 ธงสามสี (เขียว-ขาว-แดง)', caption: 'Tricolore จากอิตาลี' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: โรม (Rome)', caption: 'เมืองแห่งอารยธรรมพันปี' }
    ]
  },

  // --- STAGE 3: ADVANCED GLOBAL MYSTERIES ---
  {
    id: 'q9',
    stage: 3,
    type: 'globle_distance',
    title: 'ปริศนา Globle #9: ดินแดนกว้างใหญ่ที่สุดในโลก',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ประเทศที่มีพื้นที่ขนาดใหญ่ที่สุดในโลก ครอบคลุมทั้งทวีปยุโรปและเอเชีย มีจัตุรัสแดงและมหาวิหารเซนต์บาซิล',
    category: 'ยูเรเชีย',
    difficulty: 'hard',
    points: 200,
    targetCountryCode: 'RU',
    explanation: 'ประเทศรัสเซีย (Russia) มีพื้นที่ 17.1 ล้าน ตร.กม. มีเมืองหลวงคือมอสโก',
    learningTip: 'ครอบคลุมถึง 11 เขตเวลา (Time Zones)',
    visualClues: [
      { type: 'landmark', urlOrText: '🏰 มหาวิหารเซนต์บาซิล', caption: 'โดมรูปหัวหอมหลากสีสันกรุงมอสโก' },
      { type: 'flag', urlOrText: '🇷🇺 ธงสามสี (ขาว-น้ำเงิน-แดง)', caption: 'ธงชาติสหพันธรัฐรัสเซีย' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: มอสโก (Moscow)', caption: 'ศูนย์กลางปกครองยูเรเชีย' }
    ]
  },
  {
    id: 'q10',
    stage: 3,
    type: 'globle_distance',
    title: 'ปริศนา Globle #10: ดินแดนกิมจิและซีรีส์ K-Pop',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ประเทศในคาบสมุทรเอเชียตะวันออก มีพระราชวังเคียงบกกุง หอคอย N Seoul Tower และเมืองหลวงชื่อ "โซล"',
    category: 'เอเชียตะวันออก',
    difficulty: 'hard',
    points: 200,
    targetCountryCode: 'KR',
    explanation: 'ประเทศเกาหลีใต้ (South Korea) มีเมืองหลวงคือกรุงโซล ตั้งอยู่ในคาบสมุทรเกาหลี',
    learningTip: 'เกาะเชจูเป็นเกาะท่องเที่ยวทางตอนใต้ที่มีสถาปัตยกรรมธรรมชาติภูเขาไฟ',
    visualClues: [
      { type: 'landmark', urlOrText: '🏯 พระราชวังเคียงบกกุง', caption: 'ประวัติศาสตร์ราชวงศ์โชซอน' },
      { type: 'flag', urlOrText: '🇰🇷 ธงแทกึกกี', caption: 'สัญลักษณ์หยินหยางและขวานฟ้า 4 ทิศ' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: โซล (Seoul)', caption: 'มหานครเทคโนโลยี K-Pop' }
    ]
  },
  {
    id: 'q11',
    stage: 3,
    type: 'globle_distance',
    title: 'ปริศนา Globle #11: ดินแดนใบเมเปิ้ลและไนแอการา',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ประเทศใหญ่อันดับสองของโลกในอเมริกาเหนือ มีน้ำตกไนแอการา และสัญลักษณ์ใบเมเปิ้ล',
    category: 'อเมริกาเหนือ',
    difficulty: 'hard',
    points: 200,
    targetCountryCode: 'CA',
    explanation: 'ประเทศแคนาดา (Canada) มีเมืองหลวงคือออตตาวา มีธรรมชาติป่าสน หิมะ และมิตรไมตรีจิต',
    learningTip: 'มีภาษาราชการสองภาษาคือ อังกฤษ และ ฝรั่งเศส (รัฐควิเบก)',
    visualClues: [
      { type: 'landmark', urlOrText: '🌊 น้ำตกไนแอการา (Niagara Falls)', caption: 'พรมแดนธรรมชาติแคนาดา-สหรัฐฯ' },
      { type: 'flag', urlOrText: '🇨🇦 ธงชาติใบเมเปิ้ลสีแดง', caption: 'Maple Leaf Flag' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: ออตตาวา (Ottawa)', caption: 'อันดับสองของโลกด้านพื้นที่' }
    ]
  },
  {
    id: 'q12',
    stage: 3,
    type: 'globle_distance',
    title: 'ปริศนา Globle #12: ดินแดนยิ้มสยามและวัดพระแก้ว',
    prompt: 'ค้นหาประเทศปริศนาบนลูกโลก 3D! เบาะแส: ประเทศในเอเชียตะวันออกเฉียงใต้ มีวัดพระแก้ว เกาะพีพี และเมืองหลวงชื่อ "กรุงเทพมหานคร"',
    category: 'อาเซียน / เอเชียตะวันออกเฉียงใต้',
    difficulty: 'hard',
    points: 200,
    targetCountryCode: 'TH',
    explanation: 'ประเทศไทย (Thailand) เป็นศูนย์กลางในเอเชียตะวันออกเฉียงใต้ เด่นด้านวัฒนธรรม ชายหาดสวยงาม และอาหารรสเลิศ',
    learningTip: 'ประเทศไทยมีเนื้อที่ประมาณ 5.13 แสน ตร.กม. ติดอันดับ 50 ของโลก',
    visualClues: [
      { type: 'landmark', urlOrText: '🇹🇭 วัดพระแก้ว และเสาชิงช้า', caption: 'เอกลักษณ์ทางวัฒนธรรมไทย' },
      { type: 'flag', urlOrText: '🇹🇭 ธงไตรรงค์ (แดง-ขาว-น้ำเงิน)', caption: 'สถาบันชาติ ศาสนา พระมหากษัตริย์' },
      { type: 'text_hint', urlOrText: 'เมืองหลวง: กรุงเทพมหานคร', caption: 'ศูนย์กลางเศรษฐกิจอาเซียน' }
    ]
  }
];
