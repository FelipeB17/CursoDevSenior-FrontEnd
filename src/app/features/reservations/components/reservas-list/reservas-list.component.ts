import { Component, inject, OnInit, signal } from '@angular/core';
import { ReservaService } from '../../services/reserva.service';
import type { ReservationResponse } from '../../models/reserva.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reservas-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reservas-list.component.html',
  styleUrl: './reservas-list.component.css',
})
export class ReservasListComponent implements OnInit {
  private readonly reservaService = inject(ReservaService);

  reservas = signal<ReservationResponse[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  cancelingId = signal<number | null>(null);

  ngOnInit(): void {
    this.loadReservas();
  }

  loadReservas(): void {
    this.loading.set(true);
    this.error.set(null);
    this.reservaService.getReservations().subscribe({
      next: (data) => {
        this.reservas.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Error al cargar las reservas');
        this.loading.set(false);
      },
    });
  }

  cancelReserva(reserva: ReservationResponse): void {
    if (reserva.status === 'CANCELADA') return;
    this.cancelingId.set(reserva.id);
    this.reservaService.cancelReservation(reserva.id).subscribe({
      next: () => {
        this.reservas.update((list) =>
          list.map((r) =>
            r.id === reserva.id ? { ...r, status: 'CANCELADA' as const } : r
          )
        );
        this.cancelingId.set(null);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Error al cancelar la reserva');
        this.cancelingId.set(null);
      },
    });
  }

  canCancel(reserva: ReservationResponse): boolean {
    return reserva.status === 'ACTIVA';
  }
}
