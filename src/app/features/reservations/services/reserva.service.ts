import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import type {
  ReservationResponse,
  CreateReservationRequest,
} from '../models/reserva.model';

@Injectable({
  providedIn: 'root',
})
export class ReservaService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/reservas`;

  /**
   * Lista todas las reservas.
   * GET /reservas → 200, array de ReservationResponse
   */
  getReservations(): Observable<ReservationResponse[]> {
    return this.http.get<ReservationResponse[]>(this.baseUrl);
  }

  /**
   * Crea una reserva.
   * POST /reservas → 201 Created, ReservationResponse
   */
  createReservation(
    request: CreateReservationRequest
  ): Observable<ReservationResponse> {
    return this.http.post<ReservationResponse>(this.baseUrl, request);
  }

  /**
   * Cancela una reserva por ID.
   * DELETE /reservas/{id} → 200 OK, ReservationResponse (status: "CANCELADA")
   */
  cancelReservation(id: number): Observable<ReservationResponse> {
    return this.http.delete<ReservationResponse>(`${this.baseUrl}/${id}`);
  }
}
