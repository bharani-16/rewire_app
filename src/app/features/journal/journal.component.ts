import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Store } from '../../core/store.service';
import { DAYS } from '../../core/data';
import { AppState } from '../../core/models';

@Component({
  selector: 'app-journal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page" *ngIf="state">
      <div class="page-header">
        <h1>Journal</h1>
        <p>{{ entries.length }} {{ entries.length === 1 ? 'entry' : 'entries' }}</p>
      </div>

      <div *ngIf="entries.length === 0" class="empty">
        <div class="empty-icon">📝</div>
        <p>No entries yet. Complete a day to start writing.</p>
      </div>

      <div *ngFor="let d of entries" class="entry-card">
        <div class="entry-head">
          <span class="entry-day">DAY {{ d }}</span>
          <span class="entry-title">{{ getTitle(d) }}</span>
        </div>
        <div class="entry-text">{{ state.journal[d] }}</div>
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
    .empty {
      text-align: center;
      padding: 60px 20px;
      color: rgba(255,255,255,0.3);
    }
    .empty-icon {
      font-size: 40px;
      margin-bottom: 16px;
    }
    .entry-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.06);
      border-left: 3px solid #C9A84C;
      border-radius: 14px;
      padding: 20px;
      margin-bottom: 12px;
    }
    .entry-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    .entry-day {
      font-size: 11px;
      font-weight: 700;
      color: #C9A84C;
      text-transform: uppercase;
      letter-spacing: 1.5px;
    }
    .entry-title {
      font-size: 13px;
      font-weight: 600;
      color: rgba(255,255,255,0.6);
    }
    .entry-text {
      font-size: 14px;
      color: rgba(255,255,255,0.5);
      line-height: 1.7;
      white-space: pre-wrap;
    }
  `]
})
export class JournalComponent implements OnInit, OnDestroy {
  state!: AppState;
  entries: number[] = [];
  private sub!: Subscription;

  constructor(private store: Store) {}

  ngOnInit() {
    this.sub = this.store.state$.subscribe(s => {
      this.state = s;
      this.entries = Object.keys(s.journal)
        .map(Number)
        .sort((a, b) => b - a)
        .filter(d => s.journal[d]?.trim());
    });
  }

  ngOnDestroy() { this.sub.unsubscribe(); }

  getTitle(day: number) { return DAYS[day - 1]?.title || ''; }
}
