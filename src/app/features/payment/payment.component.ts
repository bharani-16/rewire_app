import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '../../core/store.service';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="pay-page">
      <div class="pay-bg">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
      </div>
      <div class="pay-container">
        <div class="pay-card">
          <div class="pay-header">
            <div class="pay-icon">✦</div>
            <h1>Unlock Full Access</h1>
            <p>Everything you need for your 59-day transformation</p>
          </div>

          <div class="pricing-block">
            <div class="price">
              <span class="currency">$</span>
              <span class="amount">49</span>
            </div>
            <div class="price-note">One-time payment · Lifetime access</div>
            <div class="price-old">$99 <span>launch discount</span></div>
          </div>

          <div class="features-list">
            <div class="feature"><span>✓</span> All 59 days of guided work</div>
            <div class="feature"><span>✓</span> Progress tracking & badges</div>
            <div class="feature"><span>✓</span> Personal journal system</div>
            <div class="feature"><span>✓</span> 4 transformation phases</div>
            <div class="feature"><span>✓</span> Future self visualization</div>
          </div>

          <div class="card-form">
            <div class="field">
              <label>Cardholder Name</label>
              <input type="text" placeholder="Jane Doe" [(ngModel)]="name" />
            </div>
            <div class="field">
              <label>Card Number</label>
              <input type="text" placeholder="4242 4242 4242 4242" [(ngModel)]="number" maxlength="19" (input)="fmtNumber()" />
            </div>
            <div class="row">
              <div class="field">
                <label>Expiry</label>
                <input type="text" placeholder="MM/YY" [(ngModel)]="expiry" maxlength="5" (input)="fmtExpiry()" />
              </div>
              <div class="field">
                <label>CVC</label>
                <input type="text" placeholder="123" [(ngModel)]="cvc" maxlength="4" />
              </div>
            </div>
          </div>

          <button class="btn-pay" [disabled]="!valid() || processing" (click)="pay()">
            {{ processing ? 'Processing...' : 'Pay $49 — Unlock Now' }}
          </button>

          <div class="secure">
            <span>🔒</span> Encrypted by Stripe · 30-day guarantee
          </div>

          <button class="skip-btn" (click)="skip()">Continue free →</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pay-page {
      min-height: 100vh;
      background: #0a0a0f;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      padding: 20px;
    }
    .pay-bg {
      position: absolute;
      inset: 0;
    }
    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.25;
    }
    .orb-1 {
      width: 400px; height: 400px;
      background: #6C5CE7;
      top: -100px; right: -100px;
    }
    .orb-2 {
      width: 300px; height: 300px;
      background: #00B894;
      bottom: -80px; left: -80px;
    }
    .pay-container {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 420px;
    }
    .pay-card {
      background: rgba(255,255,255,0.04);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 24px;
      padding: 36px 28px;
    }
    .pay-header {
      text-align: center;
      margin-bottom: 24px;
    }
    .pay-icon {
      width: 52px; height: 52px;
      background: linear-gradient(135deg, #6C5CE7, #A29BFE);
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      color: white;
      margin: 0 auto 16px;
    }
    .pay-header h1 {
      font-size: 22px;
      font-weight: 700;
      color: white;
      margin-bottom: 6px;
    }
    .pay-header p {
      font-size: 14px;
      color: rgba(255,255,255,0.4);
    }
    .pricing-block {
      text-align: center;
      background: rgba(201,168,76,0.08);
      border: 1px solid rgba(201,168,76,0.15);
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 24px;
    }
    .price {
      display: flex;
      align-items: flex-start;
      justify-content: center;
      gap: 2px;
    }
    .currency {
      font-size: 20px;
      font-weight: 700;
      color: #C9A84C;
      margin-top: 6px;
    }
    .amount {
      font-size: 48px;
      font-weight: 800;
      color: white;
      line-height: 1;
    }
    .price-note {
      font-size: 13px;
      color: rgba(255,255,255,0.4);
      margin-top: 4px;
    }
    .price-old {
      font-size: 14px;
      color: rgba(255,255,255,0.3);
      text-decoration: line-through;
      margin-top: 6px;
    }
    .price-old span {
      text-decoration: none;
      color: #C9A84C;
      font-weight: 600;
      font-size: 12px;
    }
    .features-list {
      margin-bottom: 24px;
    }
    .feature {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 0;
      font-size: 14px;
      color: rgba(255,255,255,0.6);
    }
    .feature span {
      color: #00B894;
      font-weight: 700;
    }
    .card-form {
      margin-bottom: 20px;
    }
    .field {
      margin-bottom: 16px;
    }
    .field label {
      display: block;
      font-size: 11px;
      font-weight: 600;
      color: rgba(255,255,255,0.5);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 6px;
    }
    .field input {
      width: 100%;
      padding: 12px 14px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px;
      color: white;
      font-size: 15px;
    }
    .field input:focus {
      outline: none;
      border-color: #6C5CE7;
    }
    .field input::placeholder {
      color: rgba(255,255,255,0.2);
    }
    .row {
      display: flex;
      gap: 12px;
    }
    .row > div { flex: 1; }
    .btn-pay {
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
    .btn-pay:hover:not(:disabled) { transform: translateY(-1px); }
    .btn-pay:disabled { opacity: 0.4; cursor: not-allowed; }
    .secure {
      text-align: center;
      margin-top: 14px;
      font-size: 12px;
      color: rgba(255,255,255,0.3);
    }
    .secure span { margin-right: 4px; }
    .skip-btn {
      display: block;
      width: 100%;
      margin-top: 12px;
      padding: 12px;
      background: none;
      border: none;
      color: rgba(255,255,255,0.3);
      font-size: 13px;
      cursor: pointer;
    }
    .skip-btn:hover { color: rgba(255,255,255,0.6); }
  `]
})
export class PaymentComponent {
  name = '';
  number = '';
  expiry = '';
  cvc = '';
  processing = false;

  constructor(private store: Store, private toast: ToastService) {}

  fmtNumber() {
    this.number = this.number.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
  }

  fmtExpiry() {
    let v = this.expiry.replace(/\D/g, '');
    if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2);
    this.expiry = v;
  }

  valid() {
    return this.name.trim() && this.number.replace(/\s/g, '').length >= 16 && this.expiry.length === 5 && this.cvc.length >= 3;
  }

  pay() {
    this.processing = true;
    setTimeout(() => {
      this.store.unlockFullAccess();
      this.processing = false;
      this.toast.show('Full access unlocked!', '🎉');
    }, 1500);
  }

  skip() {
    this.store.skipPayment();
  }
}
