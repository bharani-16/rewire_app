import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ToastService } from '../core/toast.service';
import { Toast } from '../core/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast" [class.show]="!!toast" [class.error]="toast?.type === 'error'">
      <span class="toast-icon" *ngIf="toast">{{ toast.icon }}</span>
      <span *ngIf="toast">{{ toast.message }}</span>
    </div>
  `,
  styles: [`
    .toast {
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.1);
      color: white;
      padding: 14px 24px;
      border-radius: 14px;
      font-size: 14px;
      font-weight: 600;
      z-index: 200;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
      white-space: nowrap;
      max-width: 90vw;
    }
    .toast.show {
      transform: translateX(-50%) translateY(0);
    }
    .toast.error {
      border-color: rgba(225,112,85,0.3);
      background: rgba(225,112,85,0.15);
    }
    .toast-icon { font-size: 18px; }
  `]
})
export class ToastComponent implements OnInit, OnDestroy {
  toast: Toast | null = null;
  private sub!: Subscription;

  constructor(private toastService: ToastService) {}

  ngOnInit() { this.sub = this.toastService.toast$.subscribe(t => this.toast = t); }
  ngOnDestroy() { this.sub.unsubscribe(); }
}
