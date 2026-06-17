import { Component, signal, computed, inject, DestroyRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCalendar, lucideCalendarDays } from '@ng-icons/lucide';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { InterventionService, InterventionSummary } from '../../services/intervention.service';
import { BadgeComponent } from '../../components/ui/badge/badge.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../components/ui/card/card.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { badgeVariant, statusLabel } from '../../utils/intervention-status';

@Component({
  selector: 'app-planning',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NgIcon, BadgeComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, InputComponent, ButtonComponent],
  viewProviders: [provideIcons({ lucideCalendar, lucideCalendarDays })],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold tracking-tight">Planning des interventions</h1>
        <div class="flex items-center gap-2">
          <ng-icon name="lucideCalendarDays" class="h-5 w-5 text-muted-foreground" />
        </div>
      </div>

      <div class="flex flex-wrap items-end gap-4 rounded-lg border bg-card p-4 shadow-sm">
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Date début</label>
          <ui-input type="date" [ngModel]="startDate()" (ngModelChange)="startDate.set($event); loadInterventions()" />
        </div>
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Date fin</label>
          <ui-input type="date" [ngModel]="endDate()" (ngModelChange)="endDate.set($event); loadInterventions()" />
        </div>
        <ui-button variant="outline" size="sm" (click)="resetFilters()">
          <ng-icon name="lucideCalendar" class="h-4 w-4" />
          Réinitialiser
        </ui-button>
      </div>

      @if (loading()) {
        <div class="space-y-4">
          @for (s of [1,2,3]; track s) {
            <div class="rounded-lg border bg-card p-6 shadow-sm">
              <div class="animate-pulse rounded-md bg-muted h-5 w-32 mb-4"></div>
              <div class="space-y-3">
                <div class="animate-pulse rounded-md bg-muted h-16 w-full"></div>
                <div class="animate-pulse rounded-md bg-muted h-16 w-full"></div>
              </div>
            </div>
          }
        </div>
      } @else {
        @let groups = groupedInterventions();
        @if (groups.length === 0) {
          <div class="flex flex-col items-center justify-center py-16 text-center">
            <ng-icon name="lucideCalendarDays" class="h-16 w-16 text-muted-foreground/40 mb-4" />
            <p class="text-lg font-medium text-muted-foreground">Aucune intervention</p>
            <p class="text-sm text-muted-foreground/60 mt-1">Aucune intervention trouvée pour la période sélectionnée.</p>
          </div>
        } @else {
          <div class="space-y-6">
            @for (group of groups; track group[0]) {
              <ui-card>
                <ui-card-header>
                  <ui-card-title class="flex items-center gap-2 text-lg">
                    <ng-icon name="lucideCalendar" class="h-5 w-5 text-primary" />
                    {{ group[0] | date:'EEEE d MMMM yyyy' }}
                  </ui-card-title>
                </ui-card-header>
                <ui-card-content>
                  <div class="divide-y">
                    @for (intervention of group[1]; track intervention.id) {
                      <div class="flex flex-wrap items-center gap-4 py-3">
                        <div class="flex items-center gap-2 min-w-[80px]">
                          <span class="text-sm font-medium">{{ intervention.date | date:'HH:mm' }}</span>
                        </div>
                        <div class="flex-1 min-w-0">
                          <p class="text-sm font-medium truncate">{{ intervention.client }}</p>
                        </div>
                        <span class="text-sm text-muted-foreground">{{ intervention.type }}</span>
                        <ui-badge [variant]="badgeVariant(intervention.status)">{{ statusLabel(intervention.status) }}</ui-badge>
                        <span class="text-sm text-muted-foreground">{{ intervention.technician }}</span>
                      </div>
                    }
                  </div>
                </ui-card-content>
              </ui-card>
            }
          </div>
        }
      }
    </div>
  `,
})
export class PlanningComponent implements OnInit {
  private readonly interventionService = inject(InterventionService);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(true);
  readonly startDate = signal('');
  readonly endDate = signal('');
  readonly interventions = signal<InterventionSummary[]>([]);

  readonly groupedInterventions = computed(() => {
    const groups = new Map<string, InterventionSummary[]>();
    for (const inv of this.interventions()) {
      const dateKey = inv.date.split('T')[0] || inv.date;
      if (!groups.has(dateKey)) groups.set(dateKey, []);
      groups.get(dateKey)!.push(inv);
    }
    return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b));
  });

  ngOnInit(): void {
    this.setDefaultRange();
    this.loadInterventions();
  }

  private setDefaultRange(): void {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    this.startDate.set(this.toDateString(firstDay));
    this.endDate.set(this.toDateString(lastDay));
  }

  private toDateString(d: Date): string {
    return d.toISOString().split('T')[0];
  }

  loadInterventions(): void {
    this.loading.set(true);
    this.interventionService.getAll({
      startDate: this.startDate() || undefined,
      endDate: this.endDate() || undefined,
      size: 200,
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(page => {
      this.interventions.set(page.content);
      this.loading.set(false);
    });
  }

  resetFilters(): void {
    this.setDefaultRange();
    this.loadInterventions();
  }

  protected readonly badgeVariant = badgeVariant;
  protected readonly statusLabel = statusLabel;
}
