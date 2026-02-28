import { Injectable, signal, computed } from '@angular/core';

export type ToastType = 'error' | 'success' | 'info';

export interface ToastState {
  message: string;
  type: ToastType;
  visible: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly _state = signal<ToastState>({
    message: '',
    type: 'info',
    visible: false,
  });

  readonly state = computed(() => this._state());

  showError(message: string): void {
    this._state.set({ message, type: 'error', visible: true });
    this.autoHide();
  }

  showSuccess(message: string): void {
    this._state.set({ message, type: 'success', visible: true });
    this.autoHide();
  }

  showInfo(message: string): void {
    this._state.set({ message, type: 'info', visible: true });
    this.autoHide();
  }

  dismiss(): void {
    this._state.update((s) => ({ ...s, visible: false }));
  }

  private autoHide(): void {
    setTimeout(() => this.dismiss(), 5000);
  }
}
