import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

let dialogCounter = 0;

@Component({
  selector: 'ui-dialog',
  standalone: true,
  imports: [CommonModule],
  host: { '[id]': 'dialogId' },
  template: `@if (open) {
    <div class="fixed inset-0 z-50 flex items-center justify-center" role="dialog" [attr.aria-modal]="open" [attr.aria-labelledby]="dialogId + '-title'">
      <div class="fixed inset-0 bg-black/50" (click)="close.emit()"></div>
      <div class="relative z-50 w-full max-w-lg rounded-lg border bg-background p-6 shadow-lg">
        <ng-content />
      </div>
    </div>
  }`,
})
export class DialogComponent {
  @Input() open = false;
  @Output() close = new EventEmitter<void>();
  @Input() dialogId = `ui-dialog-${++dialogCounter}`;

  @HostListener('keydown.escape')
  onEscape(): void {
    if (this.open) this.close.emit();
  }
}

@Component({ selector: 'ui-dialog-header', standalone: true, imports: [CommonModule], template: `<div class="flex flex-col space-y-1.5 text-center sm:text-left mb-4"><ng-content /></div>` })
export class DialogHeaderComponent {}

@Component({ selector: 'ui-dialog-footer', standalone: true, imports: [CommonModule], template: `<div class="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-4"><ng-content /></div>` })
export class DialogFooterComponent {}

@Component({ selector: 'ui-dialog-title', standalone: true, imports: [CommonModule], template: `<h2 class="text-lg font-semibold leading-none tracking-tight"><ng-content /></h2>` })
export class DialogTitleComponent {}

@Component({ selector: 'ui-dialog-description', standalone: true, imports: [CommonModule], template: `<p class="text-sm text-muted-foreground"><ng-content /></p>` })
export class DialogDescriptionComponent {}
