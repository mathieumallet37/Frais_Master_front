export interface ProfessionalSituation {
  id: number;
  userId: number;
  vehicleId: number;
  homeAddressId: number;
  employerId: number;
  startDate: string;
  endDate: string | null;
  distanceKm: number;
  remoteWork: boolean;
  remoteDayPerWeek: number | null;
  comment: string | null;
  createdAt: string;
}

export interface CreateProfessionalSituationRequest {
  vehicleId: number;
  homeAddressId: number;
  employerId: number;
  startDate: string;
  endDate: string | null;
  distanceKm: number;
  remoteWork: boolean;
  remoteDayPerWeek: number | null;
  comment: string | null;
}
