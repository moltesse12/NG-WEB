import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="animate-pulse rounded-md bg-muted" [style.height]="height" [style.width]="width"><ng-content /></div>`,
})
export class SkeletonComponent {
  @Input() height?: string;
  @Input() width?: string;
}
