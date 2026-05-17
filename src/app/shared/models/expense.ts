export type ExpenseType =
  | 'REPAS'
  | 'CARBURANT'
  | 'AUTOROUTE'
  | 'STATIONNEMENT'
  | 'DOUBLE_RESIDENCE'
  | 'FORMATION'
  | 'OUTILLAGE'
  | 'VETEMENTS_TRAVAIL'
  | 'DOCUMENTATION'
  | 'INFORMATIQUE'
  | 'DIVERS';

export interface Expense {
  id: number;
  professionalSituationId: number;
  amount: number;
  expenseDate: string;
  expenseType: ExpenseType;
  comment: string | null;
  createdAt: string;
  documents: import('./document').Document[];
}

export interface CreateExpenseRequest {
  professionalSituationId: number;
  amount: number;
  expenseDate: string;
  expenseType: ExpenseType;
  comment: string | null;
}
