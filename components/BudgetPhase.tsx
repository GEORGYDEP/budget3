import React, { useState, useEffect } from 'react';
import { SOURCES, BUDGET_ITEMS } from '../data';
import { BudgetItem, BudgetCategory } from '../types';
import { ChevronRight, DollarSign, Wallet, AlertCircle, CheckCircle2, FileText, Search, ArrowDown } from 'lucide-react';

interface BudgetPhaseProps {
  onComplete: () => void;
}

const BudgetPhase: React.FC<BudgetPhaseProps> = ({ onComplete }) => {
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [placedItems, setPlacedItems] = useState<Set<string>>(new Set());
  const [activeItem, setActiveItem] = useState<BudgetItem | null>(null);
  const [errorCount, setErrorCount] = useState<number>(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Derived totals
  const totalIncome = BUDGET_ITEMS
    .filter(item => placedItems.has(item.id) && item.correctCategory === BudgetCategory.INCOME)
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = BUDGET_ITEMS
    .filter(item => placedItems.has(item.id) && item.correctCategory === BudgetCategory.EXPENSE)
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;
  const isComplete = placedItems.size === BUDGET_ITEMS.length;

  useEffect(() => {
    if (errorCount >= 3 && activeItem) {
      setShowHint(true);
    } else {
      setShowHint(false);
    }
  }, [errorCount, activeItem]);

  const handleSourceSelect = (id: string) => {
    setSelectedSourceId(id);
    setActiveItem(null);
    setFeedback(null);
    setErrorCount(0);
  };

  const handleItemClick = (item: BudgetItem) => {
    if (placedItems.has(item.id)) return;
    setActiveItem(item);
    setFeedback({ type: 'info', message: `Où placer : ${item.label} (${item.amount} €) ?` });
    setErrorCount(0);
  };

  const handleZoneClick = (category: BudgetCategory) => {
    if (!activeItem) return;

    if (activeItem.correctCategory === category) {
      // Success
      const newPlaced = new Set(placedItems);
      newPlaced.add(activeItem.id);
      setPlacedItems(newPlaced);
      setFeedback({ type: 'success', message: 'Correct ! Élément ajouté au budget.' });
      setActiveItem(null);
      setErrorCount(0);
    } else {
      // Error
      const newCount = errorCount + 1;
      setErrorCount(newCount);
      setFeedback({ 
        type: 'error', 
        message: newCount >= 3 
          ? `Non. C'est une ${activeItem.correctCategory === BudgetCategory.INCOME ? 'Entrée' : 'Sortie'} d'argent.` 
          : 'Incorrect. Essayez encore.' 
      });
    }
  };

  const getSourceItems = (sourceId: string) => {
    return BUDGET_ITEMS.filter(item => item.sourceId === sourceId);
  };

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
        <h2 className="text-xl font-bold text-slate-800">Étape 2 : Construction du Budget</h2>
        <p className="text-slate-600">
          Consultez les documents à gauche. Identifiez les montants et placez-les dans la colonne "Entrées" ou "Sorties" du tableau de droite.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: SOURCES & DOCUMENTS */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-slate-100 p-3 border-b border-slate-200 font-semibold text-slate-700 flex items-center gap-2">
              <Search size={18} />
              Documents Sources
            </div>
            
            <div className="p-4">
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {SOURCES.map(source => (
                  <button
                    key={source.id}
                    onClick={() => handleSourceSelect(source.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-lg min-w-[80px] transition-colors border ${
                      selectedSourceId === source.id 
                        ? 'bg-blue-100 border-blue-500 text-blue-800' 
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <FileText size={24} className="mb-1" />
                    <span className="text-xs text-center font-medium leading-tight">{source.name}</span>
                  </button>
                ))}
              </div>

              {selectedSourceId ? (
                <div className="animate-fade-in">
                  <h3 className="font-bold text-lg mb-2 text-slate-800">
                    {SOURCES.find(s => s.id === selectedSourceId)?.name}
                  </h3>
                  <p className="text-sm text-slate-500 mb-4 italic">
                     {SOURCES.find(s => s.id === selectedSourceId)?.description}
                  </p>
                  
                  <div className="space-y-2">
                    {getSourceItems(selectedSourceId).map(item => {
                      const isPlaced = placedItems.has(item.id);
                      const isActive = activeItem?.id === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleItemClick(item)}
                          disabled={isPlaced}
                          className={`w-full text-left p-3 rounded-lg border transition-all flex justify-between items-center ${
                            isPlaced 
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60 cursor-default'
                              : isActive
                                ? 'bg-blue-600 border-blue-700 text-white shadow-md transform scale-[1.02]'
                                : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50'
                          }`}
                        >
                          <div>
                            <span className="font-medium">{item.label}</span>
                            <div className="text-xs opacity-90">{item.description}</div>
                          </div>
                          <div className="font-bold whitespace-nowrap">
                            {item.amount.toFixed(2)} €
                            {isPlaced && <CheckCircle2 size={16} className="inline ml-2" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 text-slate-400">
                  <ArrowDown className="mx-auto mb-2 opacity-50" />
                  Sélectionnez un document ci-dessus pour voir les détails.
                </div>
              )}
            </div>
          </div>

          {/* Feedback Area */}
          <div className={`p-4 rounded-lg border transition-all ${
            feedback?.type === 'error' ? 'bg-red-50 border-red-200 text-red-800' :
            feedback?.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
            feedback?.type === 'info' ? 'bg-blue-50 border-blue-200 text-blue-800' :
            'bg-gray-50 border-gray-200 text-gray-500'
          }`}>
            <div className="flex items-center gap-3">
               {feedback?.type === 'error' && <AlertCircle />}
               {feedback?.type === 'success' && <CheckCircle2 />}
               {feedback?.type === 'info' && <DollarSign />}
               <p className="font-medium">{feedback?.message || "En attente d'une action..."}</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: BUDGET TABLE */}
        <div className="lg:col-span-7 bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col h-full min-h-[600px]">
          <div className="p-4 bg-slate-800 text-white rounded-t-xl flex justify-between items-center">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Wallet size={20} />
              Budget du mois de NOVEMBRE
            </h3>
            <div className="text-sm bg-slate-700 px-3 py-1 rounded-full">
              {placedItems.size} / {BUDGET_ITEMS.length} éléments
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 divide-x divide-slate-200">
            
            {/* INCOMES COLUMN */}
            <div 
              onClick={() => handleZoneClick(BudgetCategory.INCOME)}
              className={`p-4 transition-colors relative flex flex-col ${
                activeItem && !showHint ? 'hover:bg-green-50 cursor-pointer' : ''
              } ${showHint && activeItem?.correctCategory === BudgetCategory.INCOME ? 'bg-green-100 ring-4 ring-inset ring-green-400' : ''}`}
            >
              <h4 className="text-center font-bold text-green-700 border-b-2 border-green-100 pb-2 mb-4 uppercase tracking-wider">
                Entrées (+)
              </h4>
              
              <div className="space-y-2 flex-1">
                {BUDGET_ITEMS.filter(item => placedItems.has(item.id) && item.correctCategory === BudgetCategory.INCOME).map(item => (
                  <div key={item.id} className="flex justify-between text-sm p-2 bg-green-50 rounded border border-green-100 animate-slide-in-right">
                    <span>{item.label}</span>
                    <span className="font-bold text-green-800">{item.amount.toFixed(2)} €</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex justify-between font-bold text-lg text-slate-800">
                  <span>Total Entrées</span>
                  <span>{totalIncome.toFixed(2)} €</span>
                </div>
              </div>
              
              {activeItem && !showHint && (
                <div className="absolute inset-0 bg-green-500/5 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
                   <span className="bg-white px-3 py-1 rounded-full shadow text-green-700 font-bold">Cliquer pour ajouter ici</span>
                </div>
              )}
            </div>

            {/* EXPENSES COLUMN */}
            <div 
              onClick={() => handleZoneClick(BudgetCategory.EXPENSE)}
              className={`p-4 transition-colors relative flex flex-col ${
                activeItem && !showHint ? 'hover:bg-red-50 cursor-pointer' : ''
              } ${showHint && activeItem?.correctCategory === BudgetCategory.EXPENSE ? 'bg-red-100 ring-4 ring-inset ring-red-400' : ''}`}
            >
              <h4 className="text-center font-bold text-red-700 border-b-2 border-red-100 pb-2 mb-4 uppercase tracking-wider">
                Sorties (-)
              </h4>

              <div className="space-y-2 flex-1">
                {BUDGET_ITEMS.filter(item => placedItems.has(item.id) && item.correctCategory === BudgetCategory.EXPENSE).map(item => (
                  <div key={item.id} className="flex justify-between text-sm p-2 bg-red-50 rounded border border-red-100 animate-slide-in-left">
                    <span>{item.label}</span>
                    <span className="font-bold text-red-800">{item.amount.toFixed(2)} €</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex justify-between font-bold text-lg text-slate-800">
                  <span>Total Sorties</span>
                  <span>{totalExpense.toFixed(2)} €</span>
                </div>
              </div>

              {activeItem && !showHint && (
                <div className="absolute inset-0 bg-red-500/5 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
                   <span className="bg-white px-3 py-1 rounded-full shadow text-red-700 font-bold">Cliquer pour ajouter ici</span>
                </div>
              )}
            </div>
          </div>

          <div className={`p-4 text-center text-xl font-bold border-t ${
            balance >= 0 ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-900'
          }`}>
            Différence : {balance > 0 ? '+' : ''}{balance.toFixed(2)} €
          </div>
        </div>
      </div>

      {isComplete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md text-center">
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Budget Complété !</h2>
            <p className="text-slate-600 mb-6">
              Vous avez correctement classé tous les éléments. Analysons maintenant les résultats.
            </p>
            <div className="bg-slate-100 p-4 rounded-lg mb-6">
               <div className="flex justify-between mb-2">
                 <span>Entrées :</span>
                 <span className="font-bold text-green-600">{totalIncome.toFixed(2)} €</span>
               </div>
               <div className="flex justify-between mb-2">
                 <span>Sorties :</span>
                 <span className="font-bold text-red-600">{totalExpense.toFixed(2)} €</span>
               </div>
               <div className="border-t border-slate-300 pt-2 flex justify-between font-bold text-lg">
                 <span>Solde :</span>
                 <span className={balance >= 0 ? 'text-green-700' : 'text-red-700'}>
                   {balance.toFixed(2)} €
                 </span>
               </div>
            </div>
            <button
              onClick={onComplete}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              Passer au Quiz <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetPhase;