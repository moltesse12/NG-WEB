import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SidebarService {
  private readonly collapsedSignal = signal(false);
  readonly collapsed = this.collapsedSignal.asReadonly();

  toggle(): void {
    this.collapsedSignal.update(v => !v);
  }

  setCollapsed(value: boolean): void {
    this.collapsedSignal.set(value);
  }
}
