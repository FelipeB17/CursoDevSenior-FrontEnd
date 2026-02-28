import { Routes } from '@angular/router';
import { ReservasListComponent } from './features/reservations/components/reservas-list/reservas-list.component';
import { ReservaFormComponent } from './features/reservations/components/reserva-form/reserva-form.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'reservas' },
  { path: 'reservas', component: ReservasListComponent },
  { path: 'reservas/nueva', component: ReservaFormComponent },
];
