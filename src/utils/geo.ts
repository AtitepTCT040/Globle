import { WORLD_COUNTRIES, CountryData } from '../data/countries';

// Calculate Haversine distance in kilometers between two lat/lng points
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

// Calculate compass direction from point 1 to point 2
export function calculateBearingDirection(lat1: number, lon1: number, lat2: number, lon2: number): string {
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const y = Math.sin(dLon) * Math.cos((lat2 * Math.PI) / 180);
  const x =
    Math.cos((lat1 * Math.PI) / 180) * Math.sin((lat2 * Math.PI) / 180) -
    Math.sin((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.cos(dLon);
  let brng = (Math.atan2(y, x) * 180) / Math.PI;
  brng = (brng + 360) % 360;

  const directions = ['⬆️ เหนือ (N)', '↗️ ตะวันออกเฉียงเหนือ (NE)', '➡️ ตะวันออก (E)', 'Southeast ↘️ ตะวันออกเฉียงใต้ (SE)', '⬇️ ใต้ (S)', '↙️ ตะวันตกเฉียงใต้ (SW)', '⬅️ ตะวันตก (W)', '↖️ ตะวันตกเฉียงเหนือ (NW)'];
  const index = Math.round(brng / 45) % 8;
  return directions[index];
}

// Get Globle temperature color & feedback description based on distance in KM
export function getGlobleFeedback(distanceKm: number): {
  colorBg: string;
  colorText: string;
  borderHex: string;
  badgeTh: string;
  percentageClose: number;
} {
  // Max earth distance ~20,000 km
  const maxEarthDist = 15000;
  const closenessPercent = Math.max(0, Math.min(100, Math.round(((maxEarthDist - distanceKm) / maxEarthDist) * 100)));

  if (distanceKm === 0) {
    return {
      colorBg: 'bg-emerald-600',
      colorText: 'text-emerald-100',
      borderHex: '#059669',
      badgeTh: '🎯 ถูกต้องที่สุด! (0 กม.)',
      percentageClose: 100
    };
  } else if (distanceKm <= 1000) {
    return {
      colorBg: 'bg-emerald-500',
      colorText: 'text-emerald-50',
      borderHex: '#10b981',
      badgeTh: '🔥 ร้อนจัดมาก! ใกล้มากแล้ว (< 1,000 กม.)',
      percentageClose: Math.max(85, closenessPercent)
    };
  } else if (distanceKm <= 2500) {
    return {
      colorBg: 'bg-amber-500',
      colorText: 'text-amber-950',
      borderHex: '#f59e0b',
      badgeTh: '🟠 อุ่นมาก! อยู่ภูมิภาคใกล้เคียง (1,000 - 2,500 กม.)',
      percentageClose: Math.max(65, closenessPercent)
    };
  } else if (distanceKm <= 5000) {
    return {
      colorBg: 'bg-yellow-500',
      colorText: 'text-yellow-950',
      borderHex: '#eab308',
      badgeTh: '🟡 เริ่มใกล้แล้ว (2,500 - 5,000 กม.)',
      percentageClose: Math.max(45, closenessPercent)
    };
  } else if (distanceKm <= 9000) {
    return {
      colorBg: 'bg-blue-400',
      colorText: 'text-blue-950',
      borderHex: '#60a5fa',
      badgeTh: '🔵 เย็น (ค่อนข้างไกล 5,000 - 9,000 กม.)',
      percentageClose: Math.max(25, closenessPercent)
    };
  } else {
    return {
      colorBg: 'bg-slate-500',
      colorText: 'text-slate-100',
      borderHex: '#64748b',
      badgeTh: '❄️ หนาวจัด! ไกลมาก (> 9,000 กม.)',
      percentageClose: closenessPercent
    };
  }
}

export function getCountryByCode(code: string): CountryData | undefined {
  return WORLD_COUNTRIES.find((c) => c.code.toLowerCase() === code.toLowerCase());
}
