import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Store } from '../../core/store.service';
import { PHASES, DAYS } from '../../core/data';
import { AppState } from '../../core/models';

@Component({
  selector: 'app-journey',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page" *ngIf="state">
      <div class="page-header">
        <h1>Your Journey</h1>
        <p>Tap any unlocked day to revisit</p>
      </div>

      <div class="journey-grid">
        <div
          *ngFor="let d of days"
          class="day-cell"
          [class.locked]="isLocked(d.day)"
          [class.done]="isDone(d.day)"
          [class.current]="isCurrent(d.day)"
          [style.--phase-color]="getPhaseColor(d.day)"
          (click)="openDay(d.day)"
        >
          <div class="cell-inner">
            <span *ngIf="isDone(d.day)" class="done-check">✓</span>
            <span *ngIf="!isDone(d.day)">{{ d.day }}</span>
          </div>
        </div>
      </div>

      <div class="legend">
        <div class="legend-item" *ngFor="let p of phases">
          <div class="legend-dot" [style.background]="p.gradient"></div>
          <span>{{ p.name }}</span>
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
    .journey-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 6px;
      margin-bottom: 24px;
    }
    .day-cell {
      aspect-ratio: 1;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.15s;
      position: relative;
      overflow: hidden;
    }
    .day-cell:not(.locked):hover {
      transform: scale(1.15);
      z-index: 5;
    }
    .cell-inner {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
    }
    .day-cell.locked {
      background: rgba(255,255,255,0.03);
      color: rgba(255,255,255,0.15);
      cursor: default;
    }
    .day-cell.locked:hover {
      transform: none;
    }
    .day-cell.done {
      background: var(--phase-color, #6C5CE7);
      color: white;
    }
    .day-cell.current {
      background: rgba(255,255,255,0.08);
      border: 2px solid #C9A84C;
      color: #C9A84C;
    }
    .done-check {
      font-size: 12px;
    }
    .legend {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: rgba(255,255,255,0.4);
    }
    .legend-dot {
      width: 14px;
      height: 14px;
      border-radius: 4px;
    }
    @media (max-width: 480px) {
      .journey-grid {
        grid-template-columns: repeat(8, 1fr);
      }
    }
  `]
})
export class JourneyComponent implements OnInit, OnDestroy {
  state!: AppState;
  phases = PHASES;
  days = DAYS;
  private sub!: Subscription;

  constructor(private store: Store) {}

  ngOnInit() { this.sub = this.store.state$.subscribe(s => this.state = s); }
  ngOnDestroy() { this.sub.unsubscribe(); }

  isLocked(day: number) { return day > this.state.currentDay; }
  isDone(day: number) { return this.state.completedDays.includes(day); }
  isCurrent(day: number) { return day === this.state.currentDay && !this.state.completedDays.includes(day); }
  getPhaseColor(day: number) { return this.store.phaseForDay(day).color; }

  openDay(day: number) {
    if (!this.isLocked(day)) {
      this.store.navigate('dayView', day);
    }
  }
}
