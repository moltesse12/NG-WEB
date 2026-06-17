import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBarChart2, lucideTrendingUp, lucideTrendingDown } from '@ng-icons/lucide';

@Component({
  selector: 'ui-stats-card',
  standalone: true,
  imports: [CommonModule, NgIcon],
  viewProviders: [provideIcons({ lucideBarChart2, lucideTrendingUp, lucideTrendingDown })],
  template: `
    <div class="rounded-lg border bg-card p-6 shadow-sm">
      <div class="flex items-center justify-between">
        <div class="space-y-1">
          <p class="text-sm text-muted-foreground">{{ label }}</p>
          <p class="text-3xl font-bold tracking-tight">{{ value }}</p>
          @if (trend) {
            <div class="flex items-center gap-1" [class.text-emerald-600]="trendUp" [class.text-red-600]="!trendUp">
              <ng-icon [name]="trendUp ? 'lucideTrendingUp' : 'lucideTrendingDown'" size="16" />
              <span class="text-sm font-medium">{{ trend }}</span>
            </div>
          }
        </div>
        <div class="flex h-12 w-12 items-center justify-center rounded-xl" [class]="iconBgClass || 'bg-primary/10'">
          <ng-icon [name]="icon || 'lucideBarChart2'" class="h-6 w-6" [class]="iconColorClass || 'text-primary'" />
        </div>
      </div>
    </div>
  `,
})
export class StatsCardComponent {
  @Input() label!: string;
  @Input() value!: number | string;
  @Input() icon?: string;
  @Input() iconBgClass?: string;
  @Input() iconColorClass?: string;
  @Input() trend?: string;
  @Input() trendUp = true;
}
