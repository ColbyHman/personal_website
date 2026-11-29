import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'theme-preference';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal(this.getInitialTheme());

  constructor() {
    this.apply(this.isDark());
  }

  toggle(): void {
    this.isDark.set(!this.isDark());
    this.apply(this.isDark());
  }

  private getInitialTheme(): boolean {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return stored === 'dark';
      }
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  }

  private apply(isDark: boolean): void {
    if (typeof document === 'undefined') {
      return;
    }
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    }
  }
}
