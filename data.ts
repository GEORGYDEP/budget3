import { BudgetCategory, BudgetItem, BudgetSource, QuizQuestion } from './types';

export const SOURCES: BudgetSource[] = [
  {
    id: 'scenario',
    name: 'Scénario & Situation',
    description: 'Informations générales sur la famille Dewez, leurs salaires et leurs charges fixes.',
    icon: 'BookOpen',
    content_image_url: 'https://picsum.photos/id/1/800/400' // Placeholder, represents the text intro
  },
  {
    id: 'bank_statement',
    name: 'Extrait de Compte',
    description: 'Mouvements bancaires du compte à vue et épargne.',
    icon: 'Landmark',
    content_image_url: 'https://picsum.photos/id/20/800/600'
  },
  {
    id: 'visa_statement',
    name: 'Relevé VISA',
    description: 'Dépenses effectuées avec la carte de crédit.',
    icon: 'CreditCard',
    content_image_url: 'https://picsum.photos/id/160/800/600'
  },
  {
    id: 'receipts',
    name: 'Factures & Tickets',
    description: 'Tickets de caisse divers, assurances et abonnements.',
    icon: 'Receipt',
    content_image_url: 'https://picsum.photos/id/42/800/600'
  }
];

export const BUDGET_ITEMS: BudgetItem[] = [
  // From Scenario
  { id: 'inc_karl', sourceId: 'scenario', label: 'Salaire Karl', amount: 1610.00, correctCategory: BudgetCategory.INCOME, description: 'Salaire net mensuel de Karl chez Fortis.' },
  { id: 'inc_corinne', sourceId: 'scenario', label: 'Salaire Corinne', amount: 1250.00, correctCategory: BudgetCategory.INCOME, description: 'Salaire net mensuel de Corinne.' },
  { id: 'exp_house', sourceId: 'scenario', label: 'Crédit Maison', amount: 825.00, correctCategory: BudgetCategory.EXPENSE, description: 'Remboursement mensuel de la fermette.' },
  { id: 'exp_savings', sourceId: 'scenario', label: 'Épargne', amount: 200.00, correctCategory: BudgetCategory.EXPENSE, description: 'Virement vers le compte épargne pour la résidence secondaire.' },
  
  // From Bank Statement
  { id: 'inc_alloc', sourceId: 'bank_statement', label: 'Allocations Familiales', amount: 224.02, correctCategory: BudgetCategory.INCOME, description: 'Reçu de Partena.' },
  { id: 'exp_elec', sourceId: 'bank_statement', label: 'Électricité', amount: 65.00, correctCategory: BudgetCategory.EXPENSE, description: 'Facture mensuelle énergie.' },
  { id: 'exp_proximus', sourceId: 'bank_statement', label: 'Proximus (Télécom)', amount: 85.00, correctCategory: BudgetCategory.EXPENSE, description: 'Internet et téléphone.' },
  { id: 'exp_aldi', sourceId: 'bank_statement', label: 'Aldi (Alimentation)', amount: 370.00, correctCategory: BudgetCategory.EXPENSE, description: 'Courses alimentaires hard-discount.' },
  { id: 'exp_delhaize', sourceId: 'bank_statement', label: 'Delhaize (Alimentation)', amount: 425.00, correctCategory: BudgetCategory.EXPENSE, description: 'Courses alimentaires supermarché.' },
  
  // From Receipts / Misc Documents
  { id: 'exp_rabain', sourceId: 'receipts', label: 'Charcuterie Rabain', amount: 17.93, correctCategory: BudgetCategory.EXPENSE, description: 'Ticket de caisse boucherie.' },
  { id: 'exp_stib', sourceId: 'receipts', label: 'Abonnement STIB', amount: 200.00, correctCategory: BudgetCategory.EXPENSE, description: 'Abonnement annuel Guillaume (compté en dépense du mois).' },
  { id: 'exp_assur_astra', sourceId: 'receipts', label: 'Assurance Opel Astra', amount: 62.76, correctCategory: BudgetCategory.EXPENSE, description: 'Total mensuel (RC + Providis).' },
  { id: 'exp_assur_micra', sourceId: 'receipts', label: 'Assurance Nissan Micra', amount: 33.76, correctCategory: BudgetCategory.EXPENSE, description: 'Total mensuel (RC + Providis).' },
  // Note: The PDF summary lumps loisirs together. Based on texts: 
  // Ticket Roi Soleil: 35€/place. 4 tickets = 140€. But Page 9 summary says "Loisir 35+9+56". 
  // This implies maybe only one ticket was bought or accounted for? OR maybe 35 is something else.
  // HOWEVER, the summary table explicitly lists "loisir: 35+9+56". Let's stick to the numbers in the summary table to match the final result of -258.93.
  // Wait, looking at page 4: "PALAIS DES SPORTS... 35.00€ la place". 
  // Let's implement the items exactly as they appear in the final calculation to avoid confusion for the student.
  { id: 'exp_loisir_1', sourceId: 'receipts', label: 'Loisir (Ticket?)', amount: 35.00, correctCategory: BudgetCategory.EXPENSE, description: 'Dépense loisir diverse.' },
  { id: 'exp_loisir_2', sourceId: 'receipts', label: 'Loisir (Danse?)', amount: 9.00, correctCategory: BudgetCategory.EXPENSE, description: 'Petit frais loisir.' },
  { id: 'exp_loisir_3', sourceId: 'receipts', label: 'Loisir (Équitation?)', amount: 56.00, correctCategory: BudgetCategory.EXPENSE, description: 'Frais loisir régulier.' },

  // From Visa
  { id: 'exp_fuel', sourceId: 'visa_statement', label: 'Carburants (Total)', amount: 200.50, correctCategory: BudgetCategory.EXPENSE, description: 'Total des pleins Esso (49.50 + 45 + 52 + 54).' },
  { id: 'exp_clothes', sourceId: 'visa_statement', label: 'Vêtements/Chaussures', amount: 383.00, correctCategory: BudgetCategory.EXPENSE, description: 'Boutique Francine (225) + Collard (158).' },
  { id: 'exp_resto', sourceId: 'visa_statement', label: 'Restaurants', amount: 263.00, correctCategory: BudgetCategory.EXPENSE, description: 'Le Rosignol (155) + Autre resto (108).' },
  { id: 'exp_cosmetic', sourceId: 'visa_statement', label: 'Cosmétiques', amount: 112.00, correctCategory: BudgetCategory.EXPENSE, description: 'Paris XL.' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Dans quelle situation financière se trouve ce ménage ?",
    options: [
      "Le budget est en équilibre parfait.",
      "Le budget est excédentaire (il reste de l'argent).",
      "Le budget est déficitaire (les sorties sont supérieures aux entrées).",
      "Ils sont riches car ils ont une résidence secondaire."
    ],
    correctOptionIndex: 2,
    explanation: "La différence est de -258,93 €. Ils dépensent plus qu'ils ne gagnent ce mois-ci."
  },
  {
    id: 2,
    question: "Comment est-il matériellement possible de dépenser plus que ce que l'on gagne ?",
    options: [
      "C'est impossible, la banque bloque la carte.",
      "Ils impriment de l'argent.",
      "Ils utilisent une ligne de crédit (le compte passe en négatif).",
      "Ils n'ont pas payé les factures."
    ],
    correctOptionIndex: 2,
    explanation: "Les banques autorisent souvent un 'négatif' (ligne de crédit), mais cela coûte cher en intérêts."
  },
  {
    id: 3,
    question: "Quelle est la conséquence principale de ce déficit ?",
    options: [
      "La banque leur offre des cadeaux.",
      "Ils doivent rembourser le montant et payer des intérêts débiteurs.",
      "Aucune conséquence, c'est un service gratuit.",
      "Leur salaire va augmenter le mois prochain."
    ],
    correctOptionIndex: 1,
    explanation: "Le 'passer en négatif' est un emprunt qui génère des intérêts (agios) souvent élevés."
  },
  {
    id: 4,
    question: "Quel conseil donneriez-vous à la famille pour l'avenir ?",
    options: [
      "Arrêter de manger.",
      "Ne plus payer l'électricité.",
      "Réduire les dépenses variables (loisirs, restaurants, vêtements) et éviter d'épargner quand le compte est négatif.",
      "Acheter une nouvelle voiture."
    ],
    correctOptionIndex: 2,
    explanation: "Il faut réduire le train de vie sur les postes non-essentiels et éviter de mettre de l'argent sur l'épargne si cela creuse le déficit du compte courant (car les intérêts débiteurs coûtent plus cher que ce que l'épargne rapporte)."
  }
];