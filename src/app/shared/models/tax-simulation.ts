export type SimulationStatus = 'DRAFT' | 'COMPUTED' | 'VALIDATED';

export interface SituationDetail {
  situationId: number;
  employerName: string;
  startDate: string;
  endDate: string;
  workedDays: number;
  remoteDays: number;
  absenceDays: number;
  totalKm: number;
  kmAmount: number;
  expensesAmount: number;
}

export interface TaxSimulation {
  id: number;
  fiscalYear: number;
  kmAmount: number;
  expensesAmount: number;
  totalAmount: number;
  flatRateAmount: number;
  netSalary: number;
  isActualCostsBetter: boolean;
  totalKm: number;
  simulationStatus: SimulationStatus;
  generatedAt: string;
  details: SituationDetail[];
}

export interface TaxSimulationRequest {
  fiscalYear: number;
  netSalary: number;
}
