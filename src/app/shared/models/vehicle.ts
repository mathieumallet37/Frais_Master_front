export type FuelType = 'ESSENCE' | 'DIESEL' | 'ELECTRIQUE' | 'HYBRIDE';
export type VehicleType = 'VOITURE' | 'MOTO' | 'CAMIONNETTE';

export interface Vehicle {
  id: number;
  userId: number;
  brand: string;
  model: string;
  registration: string;
  fiscalPower: number;
  firstRegistrationDate: string | null;
  usageStartDate: string;
  usageDateEnd: string | null;
  active: boolean;
  createdAt: string;
  vehicleType: VehicleType;
  fuelType: FuelType;
}

export interface CreateVehicleRequest {
  brand: string;
  model: string;
  registration: string;
  fiscalPower: number;
  firstRegistrationDate: string | null;
  usageStartDate: string;
  usageDateEnd: string | null;
  vehicleType: VehicleType;
  fuelType: FuelType;
}
