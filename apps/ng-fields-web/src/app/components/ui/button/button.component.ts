import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type ButtonVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
type ButtonSize = 'sm' | 'default' | 'lg' | 'icon';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  template: `<button [disabled]="disabled" [attr.type]="type" class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0" [ngClass]="allClasses()"><ng-content /></button>`,
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'default';
  @Input() size: ButtonSize = 'default';
  @Input() disabled: boolean = false;
  @Input() type: string = 'button';

  allClasses(): Record<string, boolean> {
    return {
      // Variant
      'bg-primary text-primary-foreground hover:bg-primary/90': this.variant === 'default' || this.variant === 'primary',
      'bg-secondary text-secondary-foreground hover:bg-secondary/80': this.variant === 'secondary',
      'border border-input bg-background hover:bg-accent hover:text-accent-foreground': this.variant === 'outline',
      'hover:bg-accent hover:text-accent-foreground': this.variant === 'ghost',
      'bg-destructive text-destructive-foreground hover:bg-destructive/90': this.variant === 'destructive',
      'text-primary underline-offset-4 hover:underline': this.variant === 'link',
      // Size
      'h-9 rounded-md px-3': this.size === 'sm',
      'h-10 px-4 py-2': this.size === 'default' || !this.size,
      'h-11 rounded-md px-8': this.size === 'lg',
      'h-10 w-10': this.size === 'icon',
    };
  }
}
