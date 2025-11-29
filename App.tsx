import React, { useState } from 'react';
import { AppPhase } from './types';
import ScenarioPhase from './components/ScenarioPhase';
import BudgetPhase from './components/BudgetPhase';
import QuizPhase from './components/QuizPhase';
import { GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [phase, setPhase] = useState<AppPhase>(AppPhase.INTRO);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Budget du Ménage</h1>
              <p className="text-xs text-slate-500">Exercice Économie & Gestion</p>
            </div>
          </div>
          
          <nav className="hidden md:flex gap-1 text-sm font-medium">
            <span className={`px-3 py-1 rounded-full ${phase === AppPhase.INTRO ? 'bg-blue-100 text-blue-800' : 'text-slate-400'}`}>
              1. Situation
            </span>
            <span className="text-slate-300">→</span>
            <span className={`px-3 py-1 rounded-full ${phase === AppPhase.BUDGETING ? 'bg-blue-100 text-blue-800' : 'text-slate-400'}`}>
              2. Budget
            </span>
            <span className="text-slate-300">→</span>
            <span className={`px-3 py-1 rounded-full ${phase === AppPhase.QUIZ ? 'bg-blue-100 text-blue-800' : 'text-slate-400'}`}>
              3. Analyse
            </span>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full">
        {phase === AppPhase.INTRO && (
          <ScenarioPhase onComplete={() => setPhase(AppPhase.BUDGETING)} />
        )}

        {phase === AppPhase.BUDGETING && (
          <BudgetPhase onComplete={() => setPhase(AppPhase.QUIZ)} />
        )}

        {phase === AppPhase.QUIZ && (
          <QuizPhase onRestart={() => setPhase(AppPhase.INTRO)} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-6 text-center text-sm">
        <p>© 2024 Module Éducatif - Basé sur les documents "Économie de l'entreprise - G.Depret"</p>
      </footer>
    </div>
  );
};

export default App;