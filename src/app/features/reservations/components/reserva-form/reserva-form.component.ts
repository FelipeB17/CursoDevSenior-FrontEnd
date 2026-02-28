import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ReservaService } from '../../services/reserva.service';
import { ToastService } from '../../../../shared/toast/toast.service';
import { CommonModule } from '@angular/common';

export const SERVICIOS_OPCIONES: readonly string[] = [
  'Corte de cabello',
  'Tinte / Coloración',
  'Manicura',
  'Pedicura',
  'Tratamiento facial',
  'Masaje relajante',
  'Depilación',
  'Peinado / Styling',
  'Barbería',
  'Lavado y secado',
];

@Component({
  selector: 'app-reserva-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './reserva-form.component.html',
  styleUrl: './reserva-form.component.css',
})
export class ReservaFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly reservaService = inject(ReservaService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly serviciosOpciones = SERVICIOS_OPCIONES;
  readonly submitting = signal(false);

  readonly form = this.fb.nonNullable.group({
    nombreCliente: ['', [Validators.required, Validators.minLength(2)]],
    fecha: ['', Validators.required],
    hora: ['', Validators.required],
    servicio: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const request = {
      clientName: value.nombreCliente.trim(),
      date: value.fecha,
      time: value.hora,
      service: value.servicio,
    };

    this.submitting.set(true);
    this.reservaService.createReservation(request).subscribe({
      next: () => {
        this.toast.showSuccess('Reserva creada correctamente.');
        this.router.navigate(['/reservas']);
      },
      error: (err: { error?: { message?: string }; message?: string }) => {
        this.submitting.set(false);
        const message =
          err?.error?.message ??
          err?.message ??
          'Error al guardar la reserva. Inténtalo de nuevo.';
        this.toast.showError(message);
      },
    });
  }

  hasError(controlName: string, errorCode: string): boolean {
    const c = this.form.get(controlName);
    return Boolean(c?.touched && c?.hasError(errorCode));
  }

  cancel(): void {
    this.router.navigate(['/reservas']);
  }
}
