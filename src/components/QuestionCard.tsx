import React, { useState } from 'react';
import { Question, DifficultyLevel } from '../types';
import { CheckCircle2, XCircle, Sparkles, HelpCircle, ArrowRight, ArrowUp, ArrowDown } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface QuestionCardProps {
  question: Question;
  difficulty: DifficultyLevel;
  onAnswer: (isCorrect: boolean, pointsEarned: number) => void;
  onNext: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  difficulty,
  onAnswer,
  onNext
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [reorderedItems, setReorderedItems] = useState(question.options || []);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Handle choice / true_false / scenario submit
  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
    const correct = optionId === question.correctAnswer;
    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      soundFx.correct();
      onAnswer(true, question.points);
    } else {
      soundFx.wrong();
      onAnswer(false, 0);
    }
  };

  // Handle reorder move up/down
  const handleMoveReorder = (index: number, direction: 'up' | 'down') => {
    if (isAnswered) return;
    soundFx.click();
    const newItems = [...reorderedItems];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newItems.length) return;

    const temp = newItems[index];
    newItems[index] = newItems[targetIdx];
    newItems[targetIdx] = temp;
    setReorderedItems(newItems);
  };

  const handleCheckReorderSubmit = () => {
    if (isAnswered) return;
    const currentOrderIds = reorderedItems.map((item) => item.id);
    const correctOrderIds = question.correctAnswer as string[];
    const correct = JSON.stringify(currentOrderIds) === JSON.stringify(correctOrderIds);

    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      soundFx.correct();
      onAnswer(true, question.points);
    } else {
      soundFx.wrong();
      onAnswer(false, 0);
    }
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-5 text-slate-100">
      {/* Category Badge & Points */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/80">
          หมวดหมู่: {question.category}
        </span>
        <span className="text-xs font-mono font-bold text-amber-400">
          +{question.points} pts
        </span>
      </div>

      {/* Question Title & Prompt */}
      <div className="space-y-2">
        <h3 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">{question.title}</h3>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">{question.prompt}</p>
      </div>

      {/* Visual Clues for Level 1 (Easy Mode - 3 clues) */}
      {difficulty === 'easy' && question.visualClues && (
        <div className="p-4 bg-[#0f172a]/90 rounded-2xl border border-slate-700 space-y-2.5">
          <div className="text-xs font-bold text-indigo-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> ภาพเอกลักษณ์ประจำประเทศ (3 คำใบ้)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {question.visualClues.slice(0, 3).map((clue, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-800/60 border border-slate-700 text-center">
                <div className="text-2xl mb-1">{clue.urlOrText}</div>
                <div className="text-[11px] text-slate-300 font-medium">{clue.caption}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hard Mode Banner */}
      {difficulty === 'hard' && (
        <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-800/60 text-indigo-300 text-xs">
          ⚡ โหมดท้าทาย (Hard Mode): ไม่มีรูปสัญลักษณ์คำใบ้ ใช้ความรู้เกี่ยวกับข้อความเท่านั้น
        </div>
      )}

      {/* Options Render according to question type */}
      {question.type !== 'reorder' ? (
        <div className="grid grid-cols-1 gap-3">
          {question.options?.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const isTargetCorrect = opt.id === question.correctAnswer;

            let btnStyle = 'bg-[#0f172a]/60 border-slate-700 hover:border-indigo-500/80 text-slate-200';
            if (isAnswered) {
              if (isTargetCorrect) {
                btnStyle = 'bg-emerald-950/90 border-emerald-500 text-emerald-200 font-bold';
              } else if (isSelected && !isCorrect) {
                btnStyle = 'bg-rose-950/90 border-rose-500 text-rose-200';
              } else {
                btnStyle = 'bg-slate-900/60 border-slate-800 text-slate-500 opacity-50';
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                disabled={isAnswered}
                className={`p-4 rounded-xl border text-left text-sm transition-all cursor-pointer flex items-center justify-between gap-3 ${btnStyle}`}
              >
                <span>{opt.text}</span>
                {isAnswered && isTargetCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      ) : (
        /* Reorder format controls */
        <div className="space-y-3">
          <div className="text-xs text-slate-400">ใช้ปุ่มลูกศรขึ้น/ลง เพื่อจัดเรียงลำดับรายการให้ถูกต้อง:</div>
          <div className="space-y-2">
            {reorderedItems.map((item, idx) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700 flex items-center justify-between text-xs sm:text-sm"
              >
                <span className="font-semibold text-slate-200">{item.text}</span>
                {!isAnswered && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleMoveReorder(idx, 'up')}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleMoveReorder(idx, 'down')}
                      disabled={idx === reorderedItems.length - 1}
                      className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {!isAnswered && (
            <button
              onClick={handleCheckReorderSubmit}
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm cursor-pointer shadow-lg transition-all"
            >
              ยืนยันการจัดเรียงลำดับ
            </button>
          )}
        </div>
      )}

      {/* Immediate Constructive Feedback */}
      {isAnswered && (
        <div
          className={`p-4 rounded-2xl border space-y-2 animate-fade-in ${
            isCorrect
              ? 'bg-emerald-950/90 border-emerald-500 text-emerald-100'
              : 'bg-rose-950/90 border-rose-500 text-rose-100'
          }`}
        >
          <div className="flex items-center gap-2 font-extrabold text-base">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>ถูกต้องยอดเยี่ยม! (+{question.points} คะแนน)</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-400" />
                <span>คำตอบยังไม่ถูกต้อง ลองมาทบทวนเนื้อหากันนะ!</span>
              </>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{question.explanation}</p>

          {question.learningTip && (
            <div className="text-xs bg-[#0f172a]/80 p-3 rounded-xl border border-slate-700 text-indigo-200">
              💡 <b>คำแนะนำเพิ่มเติม:</b> {question.learningTip}
            </div>
          )}

          {/* Next Question Button */}
          <div className="pt-2">
            <button
              onClick={() => {
                soundFx.click();
                onNext();
              }}
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wide"
            >
              <span>ข้อถัดไป</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
