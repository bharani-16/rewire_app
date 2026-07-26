import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Store } from '../../core/store.service';
import { BADGES } from '../../core/data';
import { AppState } from '../../core/models';

@Component({
  selector: 'app-badges',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page" *ngIf="state">
      <div class="page-header">
        <h1>Badges</h1>
        <p>{{ state.badgesEarned.length }} of {{ badges.length }} unlocked</p>
      </div>

      <div class="badge-grid">
        <div
          *ngFor="let b of badges"
          class="badge-card"
          [class.unlocked]="isUnlocked(b.day)"
        >
          <div class="badge-icon">{{ b.icon }}</div>
          <div class="badge-name">{{ isUnlocked(b.day) ? b.name : '???' }}</div>
          <div class="badge-desc">{{ isUnlocked(b.day) ? b.desc : 'Day ' + b.day }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
      background: #0a0a0f;
      padding: 40px 24px;
    }
    .page-header {
      margin-bottom: 32px;
    }
    .page-header h1 {
      font-size: 28px;
      font-weight: 800;
      color: white;
      margin-bottom: 4px;
    }
    .page-header p {
      color: rgba(255,255,255,0.4);
      font-size: 14px;
    }
    .badge-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .badge-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px;
      padding: 24px 16px;
      text-align: center;
      transition: all 0.2s;
    }
    .badge-card.unlocked {
      background: rgba(108,92,231,0.1);
      border-color: rgba(108,92,231,0.3);
    }
    .badge-card:not(.unlocked) {
      opacity: 0.4;
    }
    .badge-icon {
      font-size: 32px;
      margin-bottom: 10px;
    }
    .badge-name {
      font-size: 13px;
      font-weight: 700;
      color: white;
      margin-bottom: 4px;
    }
    .badge-card:not(.unlocked) .badge-name {
      color: rgba(255,255,255,0.3);
    }
    .badge-desc {
      font-size: 11px;
      color: rgba(255,255,255,0.3);
    }
  `]
})
export class BadgesComponent implements OnInit, OnDestroy {
  state!: AppState;
  badges = BADGES;
  private sub!: Subscription;

  constructor(private store: Store) {}

  ngOnInit() { this.sub = this.store.state$.subscribe(s => this.state = s); }
  ngOnDestroy() { this.sub.unsubscribe(); }

  isUnlocked(day: number) { return this.state.badgesEarned.includes(day); }
}
