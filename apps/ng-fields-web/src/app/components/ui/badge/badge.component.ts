import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'outline';

@Component({
  selector: 'ui-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2" [ngClass]="variantClasses"><ng-content /></span>`,
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'default';

  get variantClasses(): Record<string, boolean> {
    return {
      'border-transparent bg-primary text-primary-foreground hover:bg-primary/80': this.variant === 'default',
      'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80': this.variant === 'secondary',
      'border-transparent bg-green-500/10 text-green-600 hover:bg-green-500/20': this.variant === 'success',
      'border-transparent bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20': this.variant === 'warning',
      'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80': this.variant === 'destructive',
      'text-foreground': this.variant === 'outline',
    };
  }
}
