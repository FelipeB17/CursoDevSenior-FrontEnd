export type ReservationStatus = 'ACTIVA' | 'CANCELADA';

export interface ReservationResponse {
  id: number;
  clientName: string;
  date: string; // ISO date: "YYYY-MM-DD"
  time: string; // ISO time: "HH:mm" (ej. "14:30")
  service: string;
  status: ReservationStatus;
}

export interface CreateReservationRequest {
  clientName: string; // no vacío
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:mm"
  service: string; // no vacío
}
