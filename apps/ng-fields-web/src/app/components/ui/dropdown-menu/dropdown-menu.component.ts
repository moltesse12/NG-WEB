import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-dropdown-menu',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="relative inline-block text-left"><ng-content /></div>`,
})
export class DropdownMenuComponent {
  @Input() open = false;
}

@Component({
  selector: 'ui-dropdown-trigger',
  standalone: true,
  imports: [CommonModule],
  template: `<button (click)="click.emit($event)" class="inline-flex items-center justify-center"><ng-content /></button>`,
})
export class DropdownTriggerComponent {
  @Output() click = new EventEmitter<Event>();
}

@Component({
  selector: 'ui-dropdown-content',
  standalone: true,
  imports: [CommonModule],
  template: `@if (open) {
    <div class="absolute right-0 z-50 mt-2 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 shadow-md">
      <ng-content />
    </div>
  }`,
})
export class DropdownContentComponent {
  @Input() open = false;
}

@Component({ selector: 'ui-dropdown-item', standalone: true, imports: [CommonModule], template: `<button (click)="click.emit($event)" class="relative flex w-full cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground"><ng-content /></button>` })
export class DropdownItemComponent {
  @Output() click = new EventEmitter<Event>();
}
