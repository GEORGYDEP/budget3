export enum AppPhase {
  INTRO = 'INTRO',
  BUDGETING = 'BUDGETING',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS'
}

export enum BudgetCategory {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export interface BudgetSource {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name or image placeholder
  content_image_url?: string; // For the document screenshots
}

export interface BudgetItem {
  id: string;
  sourceId: string; // Links to BudgetSource
  label: string;
  amount: number;
  correctCategory: BudgetCategory;
  description: string; // Detail from the PDF
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface UserState {
  completedItemIds: string[];
  mistakeCount: number;
  currentScore: number;
  quizAnswers: Record<number, number>; // questionId -> selectedOptionIndex
}