import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AppState } from './models';
import { PHASES, BADGES, DAYS } from './data';

const STORAGE_KEY = 'rewire_v2';

@Injectable({ providedIn: 'root' })
export class Store {
  private _state$ = new BehaviorSubject<AppState>(this.load());
  readonly state$ = this._state$.asObservable();

  get snap(): AppState {
    return this._state$.value;
  }

  private defaultState(): AppState {
    return {
      user: null,
      currentDay: 1,
      completedDays: [],
      journal: {},
      xp: 0,
      badgesEarned: [],
      isPaid: false,
      currentView: 'auth',
      selectedDay: null,
    };
  }

  private load(): AppState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...this.defaultState(), ...parsed, currentView: 'auth' };
      }
    } catch {}
    return this.defaultState();
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.snap));
    this._state$.next({ ...this.snap });
  }

  setUser(name: string, email: string, archetype: string): void {
    const avatars = ['👤', '🦊', '🐺', '🦁', '🦉', '🐸'];
    this.snap.user = {
      id: crypto.randomUUID(),
      name,
      email,
      archetype,
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
      joinedAt: Date.now(),
    };
    this.snap.currentView = 'paywall';
    this.persist();
  }

  login(email: string): boolean {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.user && parsed.user.email === email) {
        this._state$.next({ ...this.defaultState(), ...parsed, currentView: parsed.isPaid ? 'dashboard' : 'paywall' });
        return true;
      }
    }
    return false;
  }

  logout(): void {
    const user = this.snap.user;
    localStorage.removeItem(STORAGE_KEY);
    this._state$.next(this.defaultState());
  }

  navigate(view: string, day: number | null = null): void {
    this.snap.currentView = view;
    this.snap.selectedDay = day;
    this.persist();
  }

  phaseForDay(day: number) {
    return PHASES.find(p => day >= p.range[0] && day <= p.range[1]) || PHASES[0];
  }

  completeDay(day: number, journalText: string): { badge?: string; xp: number } {
    if (journalText?.trim()) {
      this.snap.journal[day] = journalText.trim();
    }

    let xp = 0;
    if (!this.snap.completedDays.includes(day)) {
      this.snap.completedDays.push(day);
      xp = [14, 35, 50, 59].includes(day) ? 60 : 15;
      this.snap.xp += xp;
    }

    if (this.snap.currentDay === day && day < 59) {
      this.snap.currentDay = day + 1;
    }

    const maxDone = Math.max(...this.snap.completedDays);
    const newBadges = BADGES.filter(b => b.day <= maxDone && !this.snap.badgesEarned.includes(b.day));
    newBadges.forEach(b => this.snap.badgesEarned.push(b.day));

    this.persist();

    return newBadges.length
      ? { badge: newBadges[newBadges.length - 1].name, xp }
      : { xp };
  }

  updateJournal(day: number, text: string): void {
    this.snap.journal[day] = text;
    this.persist();
  }

  unlockFullAccess(): void {
    this.snap.isPaid = true;
    this.snap.currentView = 'dashboard';
    this.persist();
  }

  skipPayment(): void {
    this.snap.currentView = 'dashboard';
    this.persist();
  }
}
