import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface QuizPhaseProps {
  onRestart: () => void;
}

const QuizPhase: React.FC<QuizPhaseProps> = ({ onRestart }) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const question = QUIZ_QUESTIONS[currentQuestionIdx];

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === question.correctOptionIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowSummary(true);
    }
  };

  if (showSummary) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 text-center animate-fade-in">
        <h2 className="text-3xl font-bold text-slate-800 mb-6">Résultat du Quiz</h2>
        
        <div className="mb-8">
          <div className="text-6xl font-bold text-blue-600 mb-2">
            {score} / {QUIZ_QUESTIONS.length}
          </div>
          <p className="text-slate-600 text-lg">
            {score === QUIZ_QUESTIONS.length 
              ? "Excellent ! Vous avez tout compris." 
              : score > QUIZ_QUESTIONS.length / 2 
                ? "Bien joué ! Vous avez de bonnes bases."
                : "Continuez à vous exercer pour mieux gérer les budgets."}
          </p>
        </div>

        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-medium transition-colors"
        >
          <RotateCcw size={20} />
          Recommencer l'exercice
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Progress Bar */}
        <div className="h-2 bg-slate-100">
          <div 
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${((currentQuestionIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>

        <div className="p-8">
          <div className="mb-6">
            <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">
              Question {currentQuestionIdx + 1} / {QUIZ_QUESTIONS.length}
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-2">
              {question.question}
            </h2>
          </div>

          <div className="space-y-3">
            {question.options.map((option, idx) => {
              let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all ";
              if (isAnswered) {
                if (idx === question.correctOptionIndex) {
                  btnClass += "bg-green-50 border-green-500 text-green-800";
                } else if (idx === selectedOption) {
                  btnClass += "bg-red-50 border-red-500 text-red-800";
                } else {
                  btnClass += "bg-slate-50 border-slate-100 text-slate-400 opacity-50";
                }
              } else {
                btnClass += "bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswered}
                  className={btnClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {isAnswered && idx === question.correctOptionIndex && <CheckCircle2 className="text-green-600" />}
                    {isAnswered && idx === selectedOption && idx !== question.correctOptionIndex && <XCircle className="text-red-600" />}
                  </div>
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg animate-fade-in">
              <h4 className="font-bold text-blue-900 mb-1">Explication :</h4>
              <p className="text-blue-800 text-sm leading-relaxed">{question.explanation}</p>
              
              <div className="mt-4 flex justify-end">
                <button
                  onClick={handleNext}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                >
                  Suivant <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizPhase;