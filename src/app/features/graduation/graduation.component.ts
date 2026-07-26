import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Store } from '../../core/store.service';
import { BADGES } from '../../core/data';
import { AppState } from '../../core/models';

@Component({
  selector: 'app-graduation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grad-page" *ngIf="state">
      <div class="grad-bg">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
      </div>
      <div class="grad-content">
        <div class="seal">
          <div class="seal-inner">
            <div class="seal-num">59</div>
            <div class="seal-label">DAYS</div>
          </div>
        </div>
        <h1>Congratulations, {{ state.user?.name }}</h1>
        <p class="subtitle">You rewired who you are.</p>
        <p class="quote">"You didn't become someone else. You remembered who you always were."</p>
        <div class="final-stats">
          <div class="fs-item">
            <div class="fs-val">{{ state.xp }}</div>
            <div class="fs-lbl">Total XP</div>
          </div>
          <div class="fs-item">
            <div class="fs-val">{{ state.badgesEarned.length }}/10</div>
            <div class="fs-lbl">Badges</div>
          </div>
          <div class="fs-item">
            <div class="fs-val">59</div>
            <div class="fs-lbl">Days</div>
          </div>
        </div>
        <button class="btn-primary" (click)="reviewJourney()">Review Your Journey</button>
      </div>
    </div>
  `,
  styles: [`
    .grad-page {
      min-height: 100vh;
      background: #0a0a0f;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      padding: 40px 24px;
    }
    .grad-bg {
      position: absolute;
      inset: 0;
    }
    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.3;
    }
    .orb-1 {
      width: 400px; height: 400px;
      background: #C9A84C;
      top: 20%; left: 30%;
      animation: pulse 6s ease-in-out infinite;
    }
    .orb-2 {
      width: 300px; height: 300px;
      background: #6C5CE7;
      bottom: 10%; right: 20%;
      animation: pulse 8s ease-in-out infinite reverse;
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 0.3; }
      50% { transform: scale(1.2); opacity: 0.5; }
    }
    .grad-content {
      position: relative;
      z-index: 2;
      text-align: center;
      max-width: 400px;
    }
    .seal {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      border: 3px solid #C9A84C;
      margin: 0 auto 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: sealIn 0.8s ease;
    }
    @keyframes sealIn {
      from { transform: scale(0) rotate(-180deg); opacity: 0; }
      to { transform: scale(1) rotate(0); opacity: 1; }
    }
    .seal-inner {
      text-align: center;
    }
    .seal-num {
      font-size: 32px;
      font-weight: 800;
      color: #C9A84C;
    }
    .seal-label {
      font-size: 10px;
      color: rgba(255,255,255,0.5);
      letter-spacing: 3px;
    }
    h1 {
      font-size: 28px;
      font-weight: 800;
      color: white;
      margin-bottom: 8px;
    }
    .subtitle {
      font-size: 16px;
      color: rgba(255,255,255,0.5);
      margin-bottom: 20px;
    }
    .quote {
      font-size: 14px;
      color: #C9A84C;
      font-style: italic;
      margin-bottom: 32px;
      line-height: 1.6;
    }
    .final-stats {
      display: flex;
      gap: 20px;
      justify-content: center;
      margin-bottom: 32px;
    }
    .fs-item {
      text-align: center;
    }
    .fs-val {
      font-size: 24px;
      font-weight: 800;
      color: white;
    }
    .fs-lbl {
      font-size: 11px;
      color: rgba(255,255,255,0.3);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .btn-primary {
      width: 100%;
      padding: 16px;
      background: linear-gradient(135deg, #C9A84C, #E8D9B0);
      color: #0a0a0f;
      border: none;
      border-radius: 14px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.15s;
    }
    .btn-primary:hover { transform: translateY(-1px); }
  `]
})
export class GraduationComponent implements OnInit, OnDestroy {
  state!: AppState;
  private sub!: Subscription;

  constructor(private store: Store) {}

  ngOnInit() { this.sub = this.store.state$.subscribe(s => this.state = s); }
  ngOnDestroy() { this.sub.unsubscribe(); }

  reviewJourney() { this.store.navigate('journey'); }
}
