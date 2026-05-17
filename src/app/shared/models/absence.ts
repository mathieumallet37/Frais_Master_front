export type AbsenceType =
  | 'CONGES_PAYES'
  | 'MALADIE'
  | 'RTT'
  | 'TELETRAVAIL'
  | 'CHOMAGE_PARTIEL'
  | 'AUTRE';

export interface Absence {
  id: number;
  professionalSituationId: number;
  startDate: string;
  endDate: string;
  absenceType: AbsenceType;
  daysCount: number;
  comment: string | null;
}

export interface CreateAbsenceRequest {
  professionalSituationId: number;
  startDate: string;
  endDate: string;
  absenceType: AbsenceType;
  comment: string | null;
}
