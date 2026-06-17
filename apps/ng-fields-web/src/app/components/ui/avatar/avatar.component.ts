import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'ui-avatar', standalone: true, imports: [CommonModule], template: `<div class="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full"><ng-content /></div>` })
export class AvatarComponent {}

@Component({ selector: 'ui-avatar-image', standalone: true, imports: [CommonModule], template: `<img [src]="src" [alt]="alt" class="aspect-square h-full w-full" />` })
export class AvatarImageComponent {
  @Input() src?: string;
  @Input() alt?: string;
}

@Component({ selector: 'ui-avatar-fallback', standalone: true, imports: [CommonModule], template: `<div class="flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium"><ng-content /></div>` })
export class AvatarFallbackComponent {}
