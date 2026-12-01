import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PreferencesService {
  private readonly storageKey = 'recordCollection.darkMode';
  private readonly dark = signal<boolean>(this.load());
  readonly darkMode = this.dark.asReadonly();

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.dark()));
      } catch {
        console.warn('Unable to save theme preference.');
      }
    });
  }

  private load(): boolean {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? 'false') === true;
    } catch {
      return false;
    }
  }

  toggleDarkMode(): void {
    this.dark.update(value => !value);
  }
}
