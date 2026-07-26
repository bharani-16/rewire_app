import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Store } from './core/store.service';
import { AuthComponent } from './auth/auth.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { JourneyComponent } from './features/journey/journey.component';
import { DayViewComponent } from './features/day-view/day-view.component';
import { BadgesComponent } from './features/badges/badges.component';
import { JournalComponent } from './features/journal/journal.component';
import { GraduationComponent } from './features/graduation/graduation.component';
import { PaymentComponent } from './features/payment/payment.component';
import { NavComponent } from './shared/nav.component';
import { ToastComponent } from './shared/toast.component';
import { AppState } from './core/models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    AuthComponent,
    DashboardComponent,
    JourneyComponent,
    DayViewComponent,
    BadgesComponent,
    JournalComponent,
    GraduationComponent,
    PaymentComponent,
    NavComponent,
    ToastComponent,
  ],
  template: `
    <div class="app-root" *ngIf="state">
      <app-auth *ngIf="state.currentView === 'auth'"></app-auth>
      <app-payment *ngIf="state.currentView === 'paywall'"></app-payment>

      <div class="main-app" *ngIf="state.currentView !== 'auth' && state.currentView !== 'paywall'">
        <div class="content-area">
          <app-dashboard *ngIf="state.currentView === 'dashboard'"></app-dashboard>
          <app-journey *ngIf="state.currentView === 'journey'"></app-journey>
          <app-day-view *ngIf="state.currentView === 'dayView'"></app-day-view>
          <app-badges *ngIf="state.currentView === 'badges'"></app-badges>
          <app-journal *ngIf="state.currentView === 'journal'"></app-journal>
          <app-graduation *ngIf="state.currentView === 'graduation'"></app-graduation>
        </div>
        <app-nav></app-nav>
      </div>

      <app-toast></app-toast>
    </div>
  `,
  styles: [`
    .app-root {
      min-height: 100vh;
      background: #0a0a0f;
    }
    .main-app {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .content-area {
      flex: 1;
      padding-bottom: 70px;
    }
  `]
})
export class AppComponent implements OnInit, OnDestroy {
  state!: AppState;
  private sub!: Subscription;

  constructor(private store: Store) {}

  ngOnInit() {
    this.sub = this.store.state$.subscribe(s => this.state = s);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
