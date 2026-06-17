import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-separator',
  standalone: true,
  imports: [CommonModule],
  template: `<div [class]="orientation === 'vertical' ? 'w-px h-full bg-border' : 'h-px w-full bg-border'" [attr.aria-orientation]="orientation" role="separator"></div>`,
})
export class SeparatorComponent {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
}
