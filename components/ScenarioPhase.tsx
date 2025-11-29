import React from 'react';
import { Users, Home, Euro, ArrowRight } from 'lucide-react';

interface ScenarioPhaseProps {
  onComplete: () => void;
}

const ScenarioPhase: React.FC<ScenarioPhaseProps> = ({ onComplete }) => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-800 mb-6 text-center border-b pb-4">
        Situation : La Famille Dewez
      </h1>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
            <Users className="w-8 h-8 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg text-blue-900">La Famille</h3>
              <p className="text-slate-700">
                Monsieur et Madame Dewez ont deux enfants : <strong>Eve</strong> (7 ans) et <strong>Guillaume</strong> (13 ans).
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
            <Home className="w-8 h-8 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg text-green-900">Le Logement</h3>
              <p className="text-slate-700">
                Ils vivent à Heusy dans une fermette achetée il y a 14 ans.
                <br />
                Remboursement mensuel : <strong>825,00 €</strong>.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-indigo-50 rounded-lg">
            <Euro className="w-8 h-8 text-indigo-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg text-indigo-900">Revenus & Épargne</h3>
              <ul className="list-disc list-inside text-slate-700">
                <li>Karl (Employé Fortis) : <strong>1 610,00 €</strong> net/mois.</li>
                <li>Corinne (Secrétaire médicale) : <strong>1 250,00 €</strong> net/mois.</li>
                <li>Épargne mensuelle (projet Italie) : <strong>200,00 €</strong>.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4 text-slate-700">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-2">Transport & Véhicules</h3>
            <p className="mb-2"><strong>Corinne :</strong> Nissan Micra (pour aller à l'hôpital Citadelle et déposer Eve).</p>
            <p className="mb-2"><strong>Karl :</strong> Opel Astra.</p>
            <p><strong>Guillaume :</strong> Bus pour l'école.</p>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
            <h3 className="font-semibold text-orange-900 mb-2">Loisirs & Surprise</h3>
            <p className="mb-2"><strong>Eve :</strong> Danse classique (2x/semaine).</p>
            <p className="mb-2"><strong>Guillaume :</strong> Équitation (1h/semaine).</p>
            <p className="italic text-orange-800">
              Note : Le 23 novembre, Karl a réservé une surprise (Comédie musicale "Roi Soleil" à Paris).
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onComplete}
          className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg"
        >
          Commencer l'exercice <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ScenarioPhase;