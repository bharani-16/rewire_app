import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
  message: string;
  icon: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toast$ = new BehaviorSubject<Toast | null>(null);
  readonly toast$ = this._toast$.asObservable();
  private timer: any;

  show(message: string, icon = '✓', type: Toast['type'] = 'success'): void {
    this._toast$.next({ message, icon, type });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this._toast$.next(null), 3000);
  }
}
