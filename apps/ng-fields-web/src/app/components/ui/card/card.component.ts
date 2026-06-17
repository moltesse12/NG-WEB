import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'ui-card', standalone: true, imports: [CommonModule], template: `<div class="rounded-lg border bg-card text-card-foreground shadow-sm"><ng-content /></div>` })
export class CardComponent {}

@Component({ selector: 'ui-card-header', standalone: true, imports: [CommonModule], template: `<div class="flex flex-col space-y-1.5 p-6"><ng-content /></div>` })
export class CardHeaderComponent {}

@Component({ selector: 'ui-card-title', standalone: true, imports: [CommonModule], template: `<h3 class="text-2xl font-semibold leading-none tracking-tight"><ng-content /></h3>` })
export class CardTitleComponent {}

@Component({ selector: 'ui-card-description', standalone: true, imports: [CommonModule], template: `<p class="text-sm text-muted-foreground"><ng-content /></p>` })
export class CardDescriptionComponent {}

@Component({ selector: 'ui-card-content', standalone: true, imports: [CommonModule], template: `<div class="p-6 pt-0" [class.p-0]="noPadding"><ng-content /></div>` })
export class CardContentComponent {
  @Input() noPadding = false;
}

@Component({ selector: 'ui-card-footer', standalone: true, imports: [CommonModule], template: `<div class="flex items-center p-6 pt-0"><ng-content /></div>` })
export class CardFooterComponent {}
