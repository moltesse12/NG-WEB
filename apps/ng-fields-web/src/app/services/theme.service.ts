import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly modeSignal = signal<'light' | 'dark'>('light');
  readonly mode = this.modeSignal.asReadonly();

  constructor() {
    const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (stored) this.modeSignal.set(stored);
    this.applyTheme(this.modeSignal());
  }

  toggle(): void {
    const next = this.modeSignal() === 'light' ? 'dark' : 'light';
    this.modeSignal.set(next);
    localStorage.setItem('theme', next);
    this.applyTheme(next);
  }

  private applyTheme(mode: 'light' | 'dark'): void {
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }
}
