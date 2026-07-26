import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Store } from '../core/store.service';
import { AppState } from '../core/models';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="bottom-nav" *ngIf="state?.user && state?.currentView !== 'auth'">
      <button
        *ngFor="let tab of tabs"
        [class.active]="state?.currentView === tab.id"
        (click)="go(tab.id)"
      >
        <span class="tab-icon">{{ tab.icon }}</span>
        <span class="tab-label">{{ tab.label }}</span>
      </button>
    </nav>
  `,
  styles: [`
    .bottom-nav {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: rgba(10,10,15,0.95);
      backdrop-filter: blur(20px);
      border-top: 1px solid rgba(255,255,255,0.06);
      display: flex;
      z-index: 100;
      padding: 8px 0 env(safe-area-inset-bottom, 8px);
    }
    button {
      flex: 1;
      background: none;
      border: none;
      padding: 10px 4px 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      transition: color 0.15s;
      color: rgba(255,255,255,0.3);
    }
    button.active {
      color: #6C5CE7;
    }
    .tab-icon {
      font-size: 20px;
    }
    .tab-label {
      font-size: 10px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  `]
})
export class NavComponent implements OnInit, OnDestroy {
  state!: AppState;
  private sub!: Subscription;

  tabs = [
    { id: 'dashboard', icon: '🏠', label: 'Today' },
    { id: 'journey', icon: '🗺️', label: 'Journey' },
    { id: 'badges', icon: '🏆', label: 'Badges' },
    { id: 'journal', icon: '📓', label: 'Journal' },
  ];

  constructor(private store: Store) {}

  ngOnInit() { this.sub = this.store.state$.subscribe(s => this.state = s); }
  ngOnDestroy() { this.sub.unsubscribe(); }

  go(view: string) { this.store.navigate(view); }
}
