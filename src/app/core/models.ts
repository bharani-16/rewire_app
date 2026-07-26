export interface Phase {
  id: number;
  name: string;
  range: [number, number];
  color: string;
  gradient: string;
}

export interface Archetype {
  id: string;
  icon: string;
  name: string;
  desc: string;
  color: string;
}

export interface Badge {
  day: number;
  name: string;
  desc: string;
  icon: string;
}

export interface DayContent {
  day: number;
  title: string;
  focus: string;
  prompt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  archetype: string;
  avatar: string;
  joinedAt: number;
}

export interface AppState {
  user: User | null;
  currentDay: number;
  completedDays: number[];
  journal: { [key: number]: string };
  xp: number;
  badgesEarned: number[];
  isPaid: boolean;
  currentView: string;
  selectedDay: number | null;
}
