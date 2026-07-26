import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Store } from '../../core/store.service';
import { ToastService } from '../../core/toast.service';
import { PHASES, ARCHETYPES, DAYS } from '../../core/data';
import { AppState } from '../../core/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dash" *ngIf="state">
      <!-- Hero Section -->
      <div class="hero">
        <div class="hero-bg"></div>
        <div class="hero-content">
          <div class="user-row">
            <div class="avatar">{{ state.user?.avatar }}</div>
            <div>
              <div class="greeting">Hey, {{ state.user?.name }}</div>
              <div class="archetype-badge" [style.background]="getArchColor()">
                {{ getArchIcon() }} {{ getArchName() }}
              </div>
            </div>
            <div class="xp-pill">{{ state.xp }} XP</div>
          </div>

          <div class="day-display">
            <div class="day-num">{{ getDay() }}</div>
            <div class="day-label">/ 59 days</div>
          </div>

          <div class="phase-progress">
            <div class="phase-bar">
              <div
                *ngFor="let p of phases"
                class="phase-seg"
                [style.width.%]="getPhaseProgress(p.id)"
                [style.background]="p.gradient"
              ></div>
            </div>
            <div class="phase-labels">
              <span *ngFor="let p of phases" [class.active]="p.id === getCurrentPhase()?.id">{{ p.name }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-val">{{ state.completedDays.length }}</div>
          <div class="stat-lbl">Days Done</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">{{ state.xp }}</div>
          <div class="stat-lbl">Total XP</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">{{ state.badgesEarned.length }}/10</div>
          <div class="stat-lbl">Badges</div>
        </div>
      </div>

      <!-- Today's Task -->
      <div class="section">
        <div class="section-header">
          <h2>Today's Work</h2>
          <div class="phase-tag" [style.background]="getCurrentPhase()?.gradient">
            {{ getCurrentPhase()?.name }}
          </div>
        </div>

        <div class="task-card" *ngIf="dayData">
          <div class="task-day">Day {{ getDay() }}</div>
          <h3 class="task-title">{{ dayData.title }}</h3>
          <p class="task-focus">{{ dayData.focus }}</p>

          <div class="prompt-block">
            <div class="prompt-label">REFLECTION PROMPT</div>
            <p class="prompt-text">{{ dayData.prompt }}</p>
          </div>

          <div class="journal-area">
            <label>Your reflection</label>
            <textarea
              placeholder="Write freely..."
              [(ngModel)]="journalText"
              rows="5"
            ></textarea>
          </div>

          <button
            *ngIf="!isDone()"
            class="btn-complete"
            (click)="completeDay()"
          >
            <span class="check-icon">✓</span>
            Mark Day {{ getDay() }} Complete
          </button>
          <div *ngIf="isDone()" class="done-badge">
            <span>✓</span> Day {{ getDay() }} completed
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dash {
      min-height: 100vh;
      background: #0a0a0f;
    }
    .hero {
      position: relative;
      padding: 40px 24px 32px;
      overflow: hidden;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(108,92,231,0.15) 0%, transparent 100%);
    }
    .hero-content {
      position: relative;
      z-index: 1;
    }
    .user-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 28px;
    }
    .avatar {
      width: 48px;
      height: 48px;
      background: rgba(255,255,255,0.08);
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }
    .greeting {
      font-size: 18px;
      font-weight: 700;
      color: white;
    }
    .archetype-badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
      color: white;
      margin-top: 4px;
    }
    .xp-pill {
      margin-left: auto;
      background: rgba(201,168,76,0.15);
      color: #C9A84C;
      padding: 8px 16px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 14px;
      border: 1px solid rgba(201,168,76,0.2);
    }
    .day-display {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 24px;
    }
    .day-num {
      font-size: 64px;
      font-weight: 800;
      background: linear-gradient(135deg, #C9A84C, #E8D9B0);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      line-height: 1;
    }
    .day-label {
      font-size: 16px;
      color: rgba(255,255,255,0.3);
    }
    .phase-progress {
      margin-top: 8px;
    }
    .phase-bar {
      display: flex;
      gap: 4px;
      height: 6px;
      border-radius: 3px;
      overflow: hidden;
      background: rgba(255,255,255,0.06);
    }
    .phase-seg {
      border-radius: 3px;
      transition: width 0.5s ease;
    }
    .phase-labels {
      display: flex;
      justify-content: space-between;
      margin-top: 8px;
    }
    .phase-labels span {
      font-size: 10px;
      color: rgba(255,255,255,0.25);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .phase-labels span.active {
      color: rgba(255,255,255,0.7);
      font-weight: 600;
    }
    .stats-row {
      display: flex;
      gap: 12px;
      padding: 0 24px;
      margin-bottom: 32px;
    }
    .stat-card {
      flex: 1;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px;
      padding: 18px 14px;
      text-align: center;
    }
    .stat-val {
      font-size: 22px;
      font-weight: 800;
      color: white;
      margin-bottom: 4px;
    }
    .stat-lbl {
      font-size: 11px;
      color: rgba(255,255,255,0.35);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .section {
      padding: 0 24px 40px;
    }
    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;
    }
    .section-header h2 {
      font-size: 20px;
      font-weight: 700;
      color: white;
    }
    .phase-tag {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 700;
      color: white;
    }
    .task-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 20px;
      padding: 28px 24px;
    }
    .task-day {
      font-size: 12px;
      font-weight: 700;
      color: #C9A84C;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 8px;
    }
    .task-title {
      font-size: 22px;
      font-weight: 700;
      color: white;
      margin-bottom: 12px;
      line-height: 1.3;
    }
    .task-focus {
      font-size: 15px;
      color: rgba(255,255,255,0.5);
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .prompt-block {
      background: rgba(201,168,76,0.08);
      border-left: 3px solid #C9A84C;
      border-radius: 0 12px 12px 0;
      padding: 16px 20px;
      margin-bottom: 24px;
    }
    .prompt-label {
      font-size: 10px;
      font-weight: 700;
      color: #C9A84C;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 6px;
    }
    .prompt-text {
      font-size: 14px;
      color: rgba(255,255,255,0.6);
      font-style: italic;
      line-height: 1.6;
    }
    .journal-area {
      margin-bottom: 20px;
    }
    .journal-area label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: rgba(255,255,255,0.5);
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .journal-area textarea {
      width: 100%;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 14px;
      padding: 16px;
      color: white;
      font-size: 15px;
      font-family: inherit;
      resize: vertical;
      min-height: 120px;
      transition: border-color 0.2s;
    }
    .journal-area textarea:focus {
      outline: none;
      border-color: #6C5CE7;
    }
    .journal-area textarea::placeholder {
      color: rgba(255,255,255,0.2);
    }
    .btn-complete {
      width: 100%;
      padding: 16px;
      background: linear-gradient(135deg, #00B894, #55EFC4);
      color: #0a0a0f;
      border: none;
      border-radius: 14px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: transform 0.15s, opacity 0.15s;
    }
    .btn-complete:hover {
      transform: translateY(-1px);
    }
    .check-icon {
      width: 22px;
      height: 22px;
      background: rgba(0,0,0,0.15);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
    }
    .done-badge {
      width: 100%;
      padding: 16px;
      background: rgba(0,184,148,0.1);
      border: 1px solid rgba(0,184,148,0.2);
      color: #55EFC4;
      border-radius: 14px;
      font-size: 14px;
      font-weight: 600;
      text-align: center;
    }
    .done-badge span {
      margin-right: 6px;
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  state!: AppState;
  journalText = '';
  dayData: any;
  phases = PHASES;
  private sub!: Subscription;

  constructor(private store: Store, private toast: ToastService) {}

  ngOnInit() {
    this.sub = this.store.state$.subscribe(s => {
      this.state = s;
      this.dayData = DAYS[this.getDay() - 1];
      this.journalText = s.journal[this.getDay()] || '';
    });
  }

  ngOnDestroy() { this.sub.unsubscribe(); }

  getDay() { return Math.min(this.state.currentDay, 59); }
  getArchIcon() { return ARCHETYPES.find(a => a.id === this.state.user?.archetype)?.icon || ''; }
  getArchName() { return ARCHETYPES.find(a => a.id === this.state.user?.archetype)?.name || ''; }
  getArchColor() { return ARCHETYPES.find(a => a.id === this.state.user?.archetype)?.color || '#6C5CE7'; }
  getCurrentPhase() { return this.store.phaseForDay(this.getDay()); }
  isDone() { return this.state.completedDays.includes(this.getDay()); }

  getPhaseProgress(id: number): number {
    const p = PHASES.find(x => x.id === id);
    if (!p) return 0;
    const total = p.range[1] - p.range[0] + 1;
    const done = this.state.completedDays.filter(d => d >= p.range[0] && d <= p.range[1]).length;
    return Math.round((done / total) * 100);
  }

  completeDay() {
    const result = this.store.completeDay(this.getDay(), this.journalText);
    if (result.badge) {
      this.toast.show('Badge: ' + result.badge, '🏅');
    } else if (result.xp) {
      this.toast.show('+' + result.xp + ' XP earned', '⚡');
    }
    if (this.getDay() === 59) {
      setTimeout(() => this.store.navigate('graduation'), 800);
    }
  }
}
