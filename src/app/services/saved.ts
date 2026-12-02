import { Injectable, signal, effect, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SavedService {
  private snackBar = inject(MatSnackBar);

  private readonly storageKey = 'recordCollection.saved';
  private saved = signal<number[]>(this.load());
  readonly savedIds = this.saved.asReadonly();

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.saved()));
      } catch {
        console.warn('Unable to save record IDs to localStorage.');
      }
    });
  }

  private load(): number[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]');
    } catch {
      return [];
    }
  }

  toggle(id: number): void {
    this.saved.update(ids =>
      ids.includes(id)
        ? ids.filter(savedId => savedId !== id)
        : [...ids, id]
    );

    if (this.isSaved(id)) {
      this.snackBar.open('Record saved', 'OK', { duration: 2000 });
    } else {
      this.snackBar.open('Record unsaved', 'OK', { duration: 2000 });
    }
  }

  isSaved(id: number): boolean {
    return this.saved().includes(id);
  }
}
