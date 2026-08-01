import React, { useState } from 'react';
import { Search, Compass, Target, HelpCircle, CheckCircle, Sparkles, Send, Globe, ArrowRight } from 'lucide-react';
import { WORLD_COUNTRIES, CountryData } from '../data/countries';
import { calculateDistanceKm, calculateBearingDirection, getGlobleFeedback, getCountryByCode } from '../utils/geo';
import { Question, GlobleGuess, DifficultyLevel } from '../types';
import { soundFx } from '../utils/audio';
import { Globe3DCanvas, GuessedCountryMarker } from './Globe3DCanvas';

interface GlobleDistanceQuizProps {
  question: Question;
  difficulty: DifficultyLevel;
  onAnswerCorrect: (pointsEarned: number, totalAttempts: number) => void;
  onAnswerWrong: () => void;
  onNext?: () => void;
  onUseHint?: () => void;
  hintsUsedCount: number;
}

export const GlobleDistanceQuiz: React.FC<GlobleDistanceQuizProps> = ({
  question,
  difficulty,
  onAnswerCorrect,
  onAnswerWrong,
  onNext,
  onUseHint,
  hintsUsedCount
}) => {
  const targetCountry = getCountryByCode(question.targetCountryCode || 'TH') || WORLD_COUNTRIES[0];
  
  const [searchTerm, setSearchTerm] = useState('');
  const [guesses, setGuesses] = useState<GlobleGuess[]>([]);
  const [globeMarkers, setGlobeMarkers] = useState<GuessedCountryMarker[]>([]);
  const [selectedMarker, setSelectedMarker] = useState<GuessedCountryMarker | null>(null);
  
  const [isSolved, setIsSolved] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [hintLevel, setHintLevel] = useState(0); // 0 = no hint, 1 = continent, 2 = capital, 3 = landmarks

  // Filter country search results
  const filteredCountries = WORLD_COUNTRIES.filter((c) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return false;
    return (
      c.nameTh.toLowerCase().includes(term) ||
      c.nameEn.toLowerCase().includes(term) ||
      c.capitalTh.toLowerCase().includes(term)
    );
  });

  const handleSelectCountry = (country: CountryData) => {
    setSearchTerm('');
    
    // Check if already guessed
    if (guesses.some((g) => g.countryCode === country.code)) {
      return;
    }

    const distKm = calculateDistanceKm(country.lat, country.lng, targetCountry.lat, targetCountry.lng);
    const direction = calculateBearingDirection(country.lat, country.lng, targetCountry.lat, targetCountry.lng);
    const feedback = getGlobleFeedback(distKm);

    const isMatch = distKm === 0;

    const newGuess: GlobleGuess = {
      countryCode: country.code,
      countryName: `${country.flag} ${country.nameTh}`,
      distanceKm: distKm,
      direction: direction,
      temperatureColor: feedback.colorBg,
      percentageClose: feedback.percentageClose
    };

    const newMarker: GuessedCountryMarker = {
      country: country,
      distanceKm: distKm,
      bearingDegree: 0,
      directionArrow: direction,
      isCorrect: isMatch,
      order: globeMarkers.length + 1
    };

    const updatedGuesses = [newGuess, ...guesses];
    const updatedMarkers = [...globeMarkers, newMarker];

    setGuesses(updatedGuesses);
    setGlobeMarkers(updatedMarkers);
    setSelectedMarker(newMarker);

    if (isMatch) {
      soundFx.correct();
      setIsSolved(true);
      setShowExplanation(true);
      const basePoints = question.points;
      const attemptPenalty = Math.min(50, (updatedGuesses.length - 1) * 5);
      const earned = Math.max(50, basePoints - attemptPenalty);
      onAnswerCorrect(earned, updatedGuesses.length);
    } else {
      soundFx.click();
    }
  };

  // Handle direct Enter key submit on first matched country
  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredCountries.length > 0) {
      handleSelectCountry(filteredCountries[0]);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-sky-800/60 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-6 text-slate-100">
      {/* Globle Header Bar */}
      <div className="space-y-2 text-center border-b border-sky-900/60 pb-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-950/80 border border-sky-600/60 text-sky-300 font-extrabold text-sm tracking-wider uppercase">
          <Globe className="w-4 h-4 text-sky-400 animate-spin-slow" />
          <span>GLOBLE DAILY PUZZLE</span>
        </div>
        <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight">
          ค้นหาประเทศปริศนาประจําวัน
        </h3>
        <p className="text-xs sm:text-sm text-sky-200/80 max-w-lg mx-auto">
          ทายประเทศได้ไม่จำกัดจำนวนครั้ง ยิ่งทายใกล้ ประเทศบนลูกโลก 3D จะยิ่งแสดงสีเข้มสะท้อนระดับอุณหภูมิความใกล้เคียง!
        </p>
      </div>

      {/* Hero Interactive 3D Globe View */}
      <div className="space-y-3">
        <Globe3DCanvas
          guesses={globeMarkers}
          targetCountry={isSolved ? targetCountry : null}
          selectedGuess={selectedMarker}
          onSelectMarker={(m) => setSelectedMarker(m)}
          autoSpinDefault={!isSolved && globeMarkers.length === 0}
        />
      </div>

      {/* Visual Clues for Easy Mode */}
      {difficulty === 'easy' && question.visualClues && (
        <div className="p-4 bg-slate-950/80 rounded-2xl border border-sky-900/60 space-y-2.5">
          <div className="text-xs font-bold text-sky-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> ภาพสัญลักษณ์ประจำชาติ (เบาะแสพิเศษ)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {question.visualClues.slice(0, 3).map((clue, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <div className="text-2xl mb-1">{clue.urlOrText}</div>
                <div className="text-[11px] text-slate-300 font-medium">{clue.caption}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hints Toggle */}
      {!isSolved && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 p-3.5 rounded-2xl border border-sky-900/60">
          <div className="text-xs text-sky-200/90 font-medium">
            ต้องการคำใบ้ช่วยทาย? ({hintLevel}/3 คำใบ้เปิดแล้ว)
          </div>
          <button
            onClick={() => {
              if (hintLevel < 3) {
                soundFx.click();
                setHintLevel(hintLevel + 1);
                if (onUseHint) onUseHint();
              }
            }}
            disabled={hintLevel >= 3}
            className="px-4 py-2 rounded-xl bg-sky-900/60 hover:bg-sky-800/80 text-sky-200 text-xs font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer border border-sky-700/80 uppercase tracking-wider shadow-md"
          >
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>เปิดคำใบ้เพิ่ม</span>
          </button>
        </div>
      )}

      {/* Active Text Hints */}
      {hintLevel > 0 && (
        <div className="p-4 bg-amber-950/40 border border-amber-500/40 rounded-2xl space-y-1.5 text-xs text-amber-200 shadow-inner">
          {hintLevel >= 1 && (
            <div>📍 <b>คำใบ้ 1 (ทวีป):</b> {targetCountry.continentTh}</div>
          )}
          {hintLevel >= 2 && (
            <div>🏛️ <b>คำใบ้ 2 (เมืองหลวง):</b> {targetCountry.capitalTh}</div>
          )}
          {hintLevel >= 3 && (
            <div>🌟 <b>คำใบ้ 3 (จุดเด่นประจำชาติ):</b> {targetCountry.landmarks.join(', ')}</div>
          )}
        </div>
      )}

      {/* Search & Country Guess Input */}
      {!isSolved && (
        <form onSubmit={handleSubmitForm} className="relative space-y-2 z-20">
          <label className="block text-xs font-bold text-sky-300 uppercase tracking-wider">
            พิมพ์ชื่อประเทศเพื่อทายและแสดงทรงประเทศบนลูกโลก 3D:
          </label>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="พิมพ์ชื่อประเทศ เช่น ไทย, ญี่ปุ่น, ฝรั่งเศส, สหรัฐอเมริกา..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-950 border-2 border-sky-700/80 rounded-2xl pl-11 pr-4 py-3.5 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30 transition-all shadow-inner font-medium"
              />
              <Search className="w-5 h-5 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <button
              type="submit"
              disabled={filteredCountries.length === 0}
              className="px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white font-extrabold text-sm shadow-lg shadow-sky-600/30 transition-all cursor-pointer flex items-center gap-2 shrink-0 border border-sky-400/50"
            >
              <span>ทายประเทศ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Search Suggestions Dropdown */}
          {filteredCountries.length > 0 && (
            <div className="absolute z-30 left-0 right-0 mt-1 bg-slate-950 border-2 border-sky-700/80 rounded-2xl max-h-60 overflow-y-auto shadow-2xl divide-y divide-slate-800/80">
              {filteredCountries.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleSelectCountry(c)}
                  className="w-full px-4 py-3 text-left text-sm hover:bg-sky-900/60 text-slate-100 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{c.flag}</span>
                    <span className="font-bold text-white text-base">{c.nameTh}</span>
                    <span className="text-xs text-sky-300 font-mono">({c.nameEn})</span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-medium">
                    {c.continentTh}
                  </span>
                </button>
              ))}
            </div>
          )}
        </form>
      )}

      {/* Guesses History List */}
      {guesses.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-bold text-sky-300 uppercase tracking-wider flex items-center justify-between">
            <span>ประวัติการทายระยะทางบนลูกโลก ({guesses.length} ครั้ง):</span>
            <span className="text-[11px] text-slate-400 font-normal">ทายได้ไม่จำกัดจำนวนครั้ง</span>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {guesses.map((g, idx) => {
              const fb = getGlobleFeedback(g.distanceKm);
              return (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-xs sm:text-sm font-bold transition-all shadow-md ${fb.colorBg} ${fb.colorText}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base sm:text-lg">{g.countryName}</span>
                  </div>

                  <div className="flex items-center gap-3 font-mono">
                    <div className="text-right">
                      <div className="font-black text-sm">{g.distanceKm === 0 ? '🎯 ถูกต้อง!' : `${g.distanceKm.toLocaleString()} กม.`}</div>
                      <div className="text-[10px] opacity-90">{g.direction}</div>
                    </div>

                    <div className="w-16 bg-black/30 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/20">
                      <div
                        className="bg-white h-full rounded-full transition-all"
                        style={{ width: `${g.percentageClose}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Solution Explanation Box */}
      {isSolved && (
        <div className="p-6 rounded-3xl bg-emerald-950/90 border-2 border-emerald-500/80 space-y-4 animate-fade-in shadow-2xl">
          <div className="flex items-center gap-3 text-emerald-300 font-black text-lg sm:text-xl">
            <CheckCircle className="w-7 h-7 text-emerald-400 shrink-0 animate-bounce" />
            <span>ภารกิจสำเร็จ! ประเทศปริศนาคือ {targetCountry.flag} {targetCountry.nameTh} ({targetCountry.nameEn})</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">{question.explanation}</p>
          {question.learningTip && (
            <div className="text-xs bg-slate-900/80 p-4 rounded-2xl border border-emerald-800/80 text-emerald-200">
              💡 <b>เกร็ดความรู้ทางภูมิศาสตร์:</b> {question.learningTip}
            </div>
          )}

          {onNext && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => {
                  soundFx.click();
                  onNext();
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-emerald-500/30 transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wide border border-emerald-300"
              >
                <span>เล่นภารกิจถัดไป</span>
                <Send className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
