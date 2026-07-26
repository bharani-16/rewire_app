import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '../core/store.service';
import { ToastService } from '../core/toast.service';
import { ARCHETYPES } from '../core/data';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-shell">
      <div class="auth-bg">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
      </div>

      <div class="auth-container">
        <div class="auth-header">
          <div class="logo">
            <div class="logo-icon">✦</div>
            <span class="logo-text">REWIRE</span>
          </div>
          <h1>{{ isLogin ? 'Welcome back' : 'Start your transformation' }}</h1>
          <p>{{ isLogin ? 'Continue your 59-day journey' : '59 days to rewrite who you are' }}</p>
        </div>

        <!-- Login Form -->
        <div class="auth-form" *ngIf="isLogin">
          <div class="field">
            <label>Email</label>
            <input type="email" placeholder="you@email.com" [(ngModel)]="loginEmail" (keyup.enter)="doLogin()" />
          </div>
          <div class="field">
            <label>Password</label>
            <input type="password" placeholder="••••••••" [(ngModel)]="loginPass" (keyup.enter)="doLogin()" />
          </div>
          <button class="btn-full" (click)="doLogin()" [disabled]="!loginEmail">
            <span>Sign In</span>
            <span class="arrow">→</span>
          </button>
          <p class="switch">No account? <a (click)="isLogin = false">Create one</a></p>
        </div>

        <!-- Signup Form -->
        <div class="auth-form" *ngIf="!isLogin && step === 1">
          <div class="field">
            <label>Your name</label>
            <input type="text" placeholder="First name" [(ngModel)]="signupName" />
          </div>
          <div class="field">
            <label>Email</label>
            <input type="email" placeholder="you@email.com" [(ngModel)]="signupEmail" />
          </div>
          <div class="field">
            <label>Password</label>
            <input type="password" placeholder="Min 6 characters" [(ngModel)]="signupPass" />
          </div>
          <button class="btn-full" (click)="step = 2" [disabled]="!signupName || !signupEmail || signupPass.length < 6">
            <span>Choose Archetype</span>
            <span class="arrow">→</span>
          </button>
          <p class="switch">Already have an account? <a (click)="isLogin = true">Sign in</a></p>
        </div>

        <!-- Archetype Selection -->
        <div class="auth-form" *ngIf="!isLogin && step === 2">
          <h2 class="step-title">Choose your archetype</h2>
          <div class="arch-grid">
            <div
              *ngFor="let a of archetypes"
              class="arch-card"
              [class.selected]="selectedArch === a.id"
              [style.--accent]="a.color"
              (click)="selectedArch = a.id"
            >
              <div class="arch-icon">{{ a.icon }}</div>
              <div class="arch-name">{{ a.name }}</div>
              <div class="arch-desc">{{ a.desc }}</div>
            </div>
          </div>
          <button class="btn-full" (click)="finishSignup()" [disabled]="!selectedArch">
            <span>Begin Day 1</span>
            <span class="arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-shell {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0a0a0f;
      position: relative;
      overflow: hidden;
      padding: 20px;
    }
    .auth-bg {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.4;
    }
    .orb-1 {
      width: 400px; height: 400px;
      background: #6C5CE7;
      top: -100px; right: -100px;
      animation: float 8s ease-in-out infinite;
    }
    .orb-2 {
      width: 300px; height: 300px;
      background: #00B894;
      bottom: -50px; left: -50px;
      animation: float 10s ease-in-out infinite reverse;
    }
    .orb-3 {
      width: 250px; height: 250px;
      background: #E17055;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      animation: float 12s ease-in-out infinite;
    }
    @keyframes float {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-30px) scale(1.05); }
    }
    .auth-container {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 440px;
    }
    .auth-header {
      text-align: center;
      margin-bottom: 36px;
    }
    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 24px;
    }
    .logo-icon {
      width: 44px; height: 44px;
      background: linear-gradient(135deg, #6C5CE7, #A29BFE);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      color: white;
    }
    .logo-text {
      font-size: 22px;
      font-weight: 800;
      color: white;
      letter-spacing: 4px;
    }
    .auth-header h1 {
      font-size: 28px;
      font-weight: 700;
      color: white;
      margin-bottom: 8px;
      font-family: 'Inter', system-ui, sans-serif;
    }
    .auth-header p {
      color: rgba(255,255,255,0.5);
      font-size: 15px;
    }
    .auth-form {
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 20px;
      padding: 32px;
    }
    .field {
      margin-bottom: 20px;
    }
    .field label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: rgba(255,255,255,0.6);
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .field input {
      width: 100%;
      padding: 14px 16px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px;
      color: white;
      font-size: 15px;
      transition: border-color 0.2s;
    }
    .field input:focus {
      outline: none;
      border-color: #6C5CE7;
    }
    .field input::placeholder {
      color: rgba(255,255,255,0.3);
    }
    .btn-full {
      width: 100%;
      padding: 16px;
      background: linear-gradient(135deg, #6C5CE7, #A29BFE);
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: transform 0.15s, opacity 0.15s;
    }
    .btn-full:hover:not(:disabled) {
      transform: translateY(-1px);
    }
    .btn-full:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    .arrow {
      font-size: 18px;
      transition: transform 0.2s;
    }
    .btn-full:hover:not(:disabled) .arrow {
      transform: translateX(4px);
    }
    .switch {
      text-align: center;
      margin-top: 20px;
      color: rgba(255,255,255,0.4);
      font-size: 14px;
    }
    .switch a {
      color: #A29BFE;
      cursor: pointer;
      text-decoration: none;
    }
    .switch a:hover {
      text-decoration: underline;
    }
    .step-title {
      color: white;
      font-size: 18px;
      margin-bottom: 20px;
      text-align: center;
      font-family: 'Inter', system-ui, sans-serif;
    }
    .arch-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 20px;
    }
    .arch-card {
      background: rgba(255,255,255,0.04);
      border: 1.5px solid rgba(255,255,255,0.08);
      border-radius: 14px;
      padding: 18px 14px;
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;
    }
    .arch-card:hover {
      border-color: var(--accent, #6C5CE7);
      background: rgba(108,92,231,0.1);
    }
    .arch-card.selected {
      border-color: var(--accent, #6C5CE7);
      background: rgba(108,92,231,0.15);
      box-shadow: 0 0 20px rgba(108,92,231,0.2);
    }
    .arch-icon {
      font-size: 28px;
      margin-bottom: 8px;
    }
    .arch-name {
      font-size: 14px;
      font-weight: 700;
      color: white;
      margin-bottom: 4px;
    }
    .arch-desc {
      font-size: 11px;
      color: rgba(255,255,255,0.4);
      line-height: 1.4;
    }
  `]
})
export class AuthComponent {
  isLogin = true;
  step = 1;
  loginEmail = '';
  loginPass = '';
  signupName = '';
  signupEmail = '';
  signupPass = '';
  selectedArch: string | null = null;
  archetypes = ARCHETYPES;

  constructor(private store: Store, private toast: ToastService) {}

  doLogin(): void {
    if (!this.loginEmail) return;
    const ok = this.store.login(this.loginEmail);
    if (ok) {
      this.toast.show('Welcome back!', '👋');
    } else {
      this.toast.show('No account found. Create one!', 'ℹ️', 'info');
      this.isLogin = false;
    }
  }

  finishSignup(): void {
    if (!this.signupName || !this.signupEmail || !this.selectedArch) return;
    this.store.setUser(this.signupName, this.signupEmail, this.selectedArch);
    this.toast.show('Account created!', '🎉');
  }
}
