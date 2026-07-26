import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Store } from '../../core/store.service';
import { ToastService } from '../../core/toast.service';
import { DAYS } from '../../core/data';
import { AppState } from '../../core/models';

@Component({
  selector: 'app-day-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page" *ngIf="state && dayData">
      <div class="page-header">
        <button class="back-btn" (click)="goBack()">← Back to Journey</button>
      </div>

      <div class="task-card">
        <div class="task-phase" [style.background]="getPhase().gradient">
          Phase {{ getPhase().id }} · {{ getPhase().name }}
        </div>
        <div class="task-day">Day {{ viewDay }}</div>
        <h2 class="task-title">{{ dayData.title }}</h2>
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
        >Mark Day {{ viewDay }} Complete</button>

        <button
          *ngIf="isDone()"
          class="btn-update"
          (click)="updateJournal()"
        >Update Journal Entry</button>
      </div>
    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
      background: #0a0a0f;
      padding: 40px 24px;
    }
    .back-btn {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      color: rgba(255,255,255,0.6);
      padding: 10px 20px;
      border-radius: 12px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.15s;
      margin-bottom: 24px;
    }
    .back-btn:hover {
      background: rgba(255,255,255,0.1);
      color: white;
    }
    .task-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 20px;
      padding: 28px 24px;
    }
    .task-phase {
      display: inline-block;
      padding: 4px 14px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 700;
      color: white;
      margin-bottom: 12px;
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
      font-size: 24px;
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
      transition: transform 0.15s;
    }
    .btn-complete:hover { transform: translateY(-1px); }
    .btn-update {
      width: 100%;
      padding: 16px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      color: white;
      border-radius: 14px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s;
    }
    .btn-update:hover {
      background: rgba(255,255,255,0.1);
      border-color: #6C5CE7;
    }
  `]
})
export class DayViewComponent implements OnInit, OnDestroy {
  state!: AppState;
  viewDay = 1;
  dayData: any;
  journalText = '';
  private sub!: Subscription;

  constructor(private store: Store, private toast: ToastService) {}

  ngOnInit() {
    this.sub = this.store.state$.subscribe(s => {
      this.state = s;
      this.viewDay = s.selectedDay || s.currentDay;
      this.dayData = DAYS[this.viewDay - 1];
      this.journalText = s.journal[this.viewDay] || '';
    });
  }

  ngOnDestroy() { this.sub.unsubscribe(); }

  getPhase() { return this.store.phaseForDay(this.viewDay); }
  isDone() { return this.state.completedDays.includes(this.viewDay); }

  goBack() { this.store.navigate('journey'); }

  completeDay() {
    const result = this.store.completeDay(this.viewDay, this.journalText);
    if (result.badge) {
      this.toast.show('Badge: ' + result.badge, '🏅');
    } else {
      this.toast.show('+' + result.xp + ' XP', '⚡');
    }
    this.store.navigate('journey');
  }

  updateJournal() {
    this.store.updateJournal(this.viewDay, this.journalText);
    this.toast.show('Journal updated', '✓');
  }
}
