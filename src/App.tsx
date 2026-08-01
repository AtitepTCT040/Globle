import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StartScreen } from './components/StartScreen';
import { RegistrationModal } from './components/RegistrationModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { StageMap } from './components/StageMap';
import { QuestionCard } from './components/QuestionCard';
import { GlobleDistanceQuiz } from './components/GlobleDistanceQuiz';
import { GameHUD } from './components/GameHUD';
import { SummaryScreen } from './components/SummaryScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { GoogleSheetsGuideModal } from './components/GoogleSheetsGuideModal';

import { PlayerInfo, Question, GameRecord } from './types';
import { QUESTION_BANK } from './data/questions';
import { soundFx } from './utils/audio';
import { saveGameRecord } from './utils/googleSheets';

export default function App() {
  // Page view state
  const [currentView, setCurrentView] = useState<'start' | 'gameplay' | 'summary' | 'dashboard'>('start');
  
  // Modals state
  const [showRegistration, setShowRegistration] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showSheetsGuide, setShowSheetsGuide] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Active Player Info
  const [player, setPlayer] = useState<PlayerInfo | null>(null);

  // Gameplay session state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [currentStage, setCurrentStage] = useState<1 | 2 | 3>(1);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [maxHearts] = useState(3);
  const [clearedStages, setClearedStages] = useState<number[]>([]);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  
  // Time tracking
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);

  // Final Summary Record
  const [gameRecord, setGameRecord] = useState<GameRecord | null>(null);
  const [sheetSyncStatus, setSheetSyncStatus] = useState<string>('');

  // Sound toggle
  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    soundFx.enabled = !soundEnabled;
  };

  // Load initial saved player from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('globle_current_player');
      if (stored) {
        const parsed: PlayerInfo = JSON.parse(stored);
        if (parsed && parsed.studentId) {
          setPlayer(parsed);
        }
      }
    } catch (err) {
      console.error('Failed to load stored player', err);
    }
  }, []);

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isTimerRunning) {
      timer = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTimerRunning]);

  // Start new match flow
  const initNewMatch = (selectedPlayer: PlayerInfo) => {
    // Randomly draw 10 questions from QUESTION_BANK
    const shuffled = [...QUESTION_BANK].sort(() => Math.random() - 0.5).slice(0, 10);
    
    // Sort questions slightly by stage to maintain gentle learning progression
    shuffled.sort((a, b) => a.stage - b.stage);

    setQuestions(shuffled);
    setCurrentQuestionIdx(0);
    setCurrentStage(shuffled[0]?.stage || 1);
    setScore(0);
    setHearts(3);
    setClearedStages([]);
    setUnlockedBadges([]);
    setCorrectCount(0);
    setWrongCount(0);
    setElapsedSeconds(0);
    setStartTime(Date.now());
    setIsTimerRunning(true);

    setCurrentView('gameplay');
  };

  // Handle player registration submission
  const handleRegisterPlayer = (regPlayer: PlayerInfo) => {
    setPlayer(regPlayer);
    setShowRegistration(false);
    initNewMatch(regPlayer);
  };

  // Calculate badges condition
  const checkBadgeUnlocks = (newScore: number, newClearedStages: number[], isHardMode: boolean) => {
    const badges = [...unlockedBadges];

    // Beginner Badge: cleared stage 1
    if (newClearedStages.includes(1) && !badges.includes('badge_beginner')) {
      badges.push('badge_beginner');
      soundFx.badgeUnlock();
    }

    // Problem Solver Badge: cleared stage 2 or score > 300
    if ((newClearedStages.includes(2) || newScore >= 300) && !badges.includes('badge_problem_solver')) {
      badges.push('badge_problem_solver');
      soundFx.badgeUnlock();
    }

    // Expert Badge: cleared all 3 stages or score > 80% (approx 1200 points)
    if ((newClearedStages.length >= 3 || newScore >= 1000) && !badges.includes('badge_expert')) {
      badges.push('badge_expert');
      soundFx.badgeUnlock();
    }

    // Hard Globle Master
    if (isHardMode && newClearedStages.includes(3) && !badges.includes('badge_master_globle')) {
      badges.push('badge_master_globle');
      soundFx.badgeUnlock();
    }

    setUnlockedBadges(badges);
  };

  // Handle Question Answer
  const handleAnswerQuestion = (isCorrect: boolean, pointsEarned: number) => {
    let newScore = score;
    let newCorrect = correctCount;
    let newWrong = wrongCount;
    let newHearts = hearts;

    if (isCorrect) {
      newScore += pointsEarned;
      newCorrect += 1;
    } else {
      newWrong += 1;
      newHearts = Math.max(0, hearts - 1);
    }

    setScore(newScore);
    setCorrectCount(newCorrect);
    setWrongCount(newWrong);
    setHearts(newHearts);

    const currentQ = questions[currentQuestionIdx];
    const newCleared = [...clearedStages];
    if (currentQ && !newCleared.includes(currentQ.stage)) {
      newCleared.push(currentQ.stage);
      setClearedStages(newCleared);
    }

    checkBadgeUnlocks(newScore, newCleared, player?.difficulty === 'hard');

    // If hearts run out -> end match early
    if (newHearts === 0) {
      finishMatch(newScore, newCorrect, newWrong, newCleared);
    }
  };

  // Move to next question or complete game
  const handleNextQuestion = () => {
    if (currentQuestionIdx + 1 < questions.length) {
      const nextIdx = currentQuestionIdx + 1;
      setCurrentQuestionIdx(nextIdx);
      setCurrentStage(questions[nextIdx].stage);
    } else {
      finishMatch(score, correctCount, wrongCount, clearedStages);
    }
  };

  // Finish match and compile results
  const finishMatch = async (
    finalScore: number,
    finalCorrect: number,
    finalWrong: number,
    finalClearedStages: number[]
  ) => {
    setIsTimerRunning(false);
    const endTime = Date.now();
    const durationSecs = elapsedSeconds;

    const maxScore = questions.reduce((sum, q) => sum + q.points, 0) || 1000;
    const percentage = Math.min(100, Math.round((finalScore / maxScore) * 100));

    // Performance Rank Text
    let rank = '🌱 ผู้เริ่มต้นเรียนรู้ (Apprentice Explorer)';
    if (percentage >= 90) rank = '🏆 ผู้เชี่ยวชาญภูมิศาสตร์ขั้นสูง (Master Explorer)';
    else if (percentage >= 75) rank = '🌟 นักสำรวจมืออาชีพ (Senior Explorer)';
    else if (percentage >= 60) rank = '🧭 นักแก้ปัญหาภูมิศาสตร์ (Geo Pathfinder)';

    // Speed Explorer Badge
    const finalBadges = [...unlockedBadges];
    if (durationSecs <= 180 && percentage >= 70 && !finalBadges.includes('badge_speed_explorer')) {
      finalBadges.push('badge_speed_explorer');
    }

    const formatMinsSecs = `${Math.floor(durationSecs / 60)} นาที ${durationSecs % 60} วินาที`;

    const record: GameRecord = {
      id: 'REC_' + Date.now().toString(36),
      playerId: player?.id || 'P_GUEST',
      fullName: player?.fullName || 'ผู้เรียนทดสอบ',
      studentId: player?.studentId || 'N/A',
      classGroup: player?.classGroup || 'ทั่วไป',
      nickname: player?.nickname || 'Explorer',
      avatarId: player?.avatarId || '🧭',
      difficulty: player?.difficulty || 'easy',
      startTime: startTime ? new Date(startTime).toISOString() : new Date().toISOString(),
      endTime: new Date(endTime).toISOString(),
      totalScore: finalScore,
      maxScore: maxScore,
      percentage: percentage,
      correctCount: finalCorrect,
      wrongCount: finalWrong,
      durationSeconds: durationSecs,
      clearedStages: finalClearedStages,
      unlockedBadges: finalBadges,
      gameStatus: percentage >= 60 ? 'completed' : 'failed',
      timeSpentFormatted: formatMinsSecs,
      performanceRank: rank
    };

    setGameRecord(record);

    // Save record locally and sync with Google Sheets if configured
    const syncRes = await saveGameRecord(record);
    setSheetSyncStatus(syncRes.message);

    setCurrentView('summary');
  };

  const currentQ = questions[currentQuestionIdx];

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950">
      {/* Header Bar */}
      <Navbar
        player={player}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenHowToPlay={() => setShowHowToPlay(true)}
        onOpenLeaderboard={() => setCurrentView('dashboard')}
        onOpenSheetsGuide={() => setShowSheetsGuide(true)}
        onOpenAuth={() => setShowRegistration(true)}
        onGoHome={() => setCurrentView('start')}
        currentScore={score}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
        {/* VIEW 1: START SCREEN */}
        {currentView === 'start' && (
          <StartScreen
            onStartGame={() => {
              if (player) {
                initNewMatch(player);
              } else {
                setShowRegistration(true);
              }
            }}
            onOpenHowToPlay={() => setShowHowToPlay(true)}
            onOpenLeaderboard={() => setCurrentView('dashboard')}
            onOpenSheetsGuide={() => setShowSheetsGuide(true)}
          />
        )}

        {/* VIEW 2: GAMEPLAY */}
        {currentView === 'gameplay' && currentQ && (
          <div className="max-w-4xl mx-auto space-y-5">
            {/* Mission Stage Map Progression */}
            <StageMap
              currentStage={currentStage}
              clearedStages={clearedStages}
              onSelectStage={(st) => setCurrentStage(st)}
              totalScore={score}
            />

            {/* Game Live HUD */}
            <GameHUD
              currentStage={currentStage}
              questionIndex={currentQuestionIdx}
              totalQuestions={questions.length}
              score={score}
              hearts={hearts}
              maxHearts={maxHearts}
              elapsedSeconds={elapsedSeconds}
              onRestart={() => player && initNewMatch(player)}
              onGoHome={() => setCurrentView('start')}
            />

            {/* Render Question: Globle Distance Quiz */}
            <GlobleDistanceQuiz
              question={currentQ}
              difficulty={player?.difficulty || 'easy'}
              onAnswerCorrect={(points, attempts) => {
                handleAnswerQuestion(true, points);
              }}
              onAnswerWrong={() => {
                handleAnswerQuestion(false, 0);
              }}
              onNext={handleNextQuestion}
              hintsUsedCount={0}
            />
          </div>
        )}

        {/* VIEW 3: SUMMARY */}
        {currentView === 'summary' && gameRecord && (
          <SummaryScreen
            record={gameRecord}
            onPlayAgain={() => player && initNewMatch(player)}
            onOpenDashboard={() => setCurrentView('dashboard')}
            sheetSyncStatus={sheetSyncStatus}
          />
        )}

        {/* VIEW 4: STUDENT DASHBOARD & LEADERBOARD */}
        {currentView === 'dashboard' && (
          <DashboardScreen
            onBackToHome={() => setCurrentView('start')}
            onOpenSheetsGuide={() => setShowSheetsGuide(true)}
          />
        )}
      </main>

      {/* MODALS */}
      {showRegistration && (
        <RegistrationModal
          onRegister={handleRegisterPlayer}
          onClose={() => setShowRegistration(false)}
          existingPlayer={player}
        />
      )}

      {showHowToPlay && (
        <HowToPlayModal
          onClose={() => setShowHowToPlay(false)}
          onStartNow={() => {
            if (player) {
              initNewMatch(player);
            } else {
              setShowRegistration(true);
            }
          }}
        />
      )}

      {showSheetsGuide && (
        <GoogleSheetsGuideModal onClose={() => setShowSheetsGuide(false)} />
      )}
    </div>
  );
}
