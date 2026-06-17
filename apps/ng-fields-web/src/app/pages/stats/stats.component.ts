import { Component, signal, computed, inject, DestroyRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBarChart3, lucideTrendingUp, lucidePieChart } from '@ng-icons/lucide';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { InterventionService, InterventionStats } from '../../services/intervention.service';
import { statusLabel } from '../../utils/intervention-status';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent } from '../../components/ui/card/card.component';
import { StatsCardComponent } from '../../components/ui/stats-card/stats-card.component';

type PeriodKey = 'week' | 'month' | 'year';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, StatsCardComponent],
  viewProviders: [provideIcons({ lucideBarChart3, lucideTrendingUp, lucidePieChart })],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold tracking-tight">Statistiques</h1>
        <div class="flex gap-1 rounded-lg border bg-card p-1">
          @for (p of periods; track p.key) {
            <ui-button
              [variant]="period() === p.key ? 'default' : 'ghost'"
              size="sm"
              (click)="setPeriod(p.key)"
            >
              {{ p.label }}
            </ui-button>
          }
        </div>
      </div>

      @if (loading()) {
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          @for (s of [1,2,3,4]; track s) {
            <div class="rounded-lg border bg-card p-6 shadow-sm">
              <div class="animate-pulse rounded-md bg-muted h-4 w-24 mb-3"></div>
              <div class="animate-pulse rounded-md bg-muted h-8 w-16"></div>
            </div>
          }
        </div>
        <div class="animate-pulse rounded-md bg-muted h-64 w-full"></div>
      } @else {
        @let data = stats();

        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <ui-stats-card label="Total interventions" [value]="data.total" icon="lucideBarChart3" />
          <ui-stats-card label="Aujourd'hui" [value]="data.today" icon="lucideTrendingUp" />
          <ui-stats-card label="Mes interventions" [value]="data.byCurrentTechnician" icon="lucidePieChart" />
          <ui-stats-card label="Période" [value]="periodLabel()" icon="lucideBarChart3" />
        </div>

        @let statusKeys = objectKeys(data.byStatus);
        @if (statusKeys.length > 0) {
          <ui-card>
            <ui-card-header>
              <ui-card-title>Répartition par statut</ui-card-title>
              <ui-card-description>Nombre d'interventions par statut pour {{ periodLabel() }}</ui-card-description>
            </ui-card-header>
            <ui-card-content>
              <div class="space-y-4">
                @for (key of statusKeys; track key) {
                  @let count = data.byStatus[key];
                  @let pct = data.total > 0 ? (count / data.total * 100) : 0;
                  <div>
                    <div class="flex items-center justify-between mb-1.5">
                      <span class="text-sm font-medium">{{ statusLabel(key) }}</span>
                      <span class="text-sm text-muted-foreground">{{ count }} ({{ pct | number:'1.0-0' }}%)</span>
                    </div>
                    <div class="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        class="h-full rounded-full transition-all duration-500"
                        [style.width.%]="pct"
                        [class]="barColor(key)"
                      ></div>
                    </div>
                  </div>
                }
              </div>
            </ui-card-content>
          </ui-card>
        }
      }
    </div>
  `,
})
export class StatsComponent implements OnInit {
  private readonly interventionService = inject(InterventionService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly statusLabel = statusLabel;

  readonly loading = signal(true);
  readonly period = signal<PeriodKey>('month');
  readonly stats = signal<InterventionStats>({ total: 0, byStatus: {}, today: 0, byCurrentTechnician: 0 });

  readonly periodLabel = computed(() => {
    const map: Record<PeriodKey, string> = { week: 'cette semaine', month: 'ce mois', year: 'cette année' };
    return map[this.period()];
  });

  readonly periods: { key: PeriodKey; label: string }[] = [
    { key: 'week', label: 'Cette semaine' },
    { key: 'month', label: 'Ce mois' },
    { key: 'year', label: 'Cette année' },
  ];

  ngOnInit(): void {
    this.loadStats();
  }

  setPeriod(key: PeriodKey): void {
    this.period.set(key);
    this.loadStats();
  }

  private loadStats(): void {
    this.loading.set(true);
    this.interventionService.getStats().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
      this.stats.set(data);
      this.loading.set(false);
    });
  }

  objectKeys(obj: Record<string, number>): string[] {
    return Object.keys(obj);
  }

  barColor(key: string): string {
    const map: Record<string, string> = {
      COMPLETED: 'bg-green-500',
      IN_PROGRESS: 'bg-blue-500',
      PENDING: 'bg-yellow-500',
      CANCELLED: 'bg-red-500',
    };
    return map[key] ?? 'bg-primary';
  }
}
