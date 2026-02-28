import { Component, inject } from '@angular/core';
import { ToastService } from './toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (toast.state().visible) {
      <div
        class="toast"
        [class.toast--error]="toast.state().type === 'error'"
        [class.toast--success]="toast.state().type === 'success'"
        [class.toast--info]="toast.state().type === 'info'"
        role="alert"
      >
        <span class="toast__message">{{ toast.state().message }}</span>
        <button
          type="button"
          class="toast__close"
          aria-label="Cerrar"
          (click)="toast.dismiss()"
        >
          ×
        </button>
      </div>
    }
  `,
  styleUrl: './toast.component.css',
})
export class ToastComponent {
  readonly toast = inject(ToastService);
}
