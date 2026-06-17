import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideWrench, lucideCalendarCheck, lucideClock, lucideUserCog,
  lucideEye, lucidePlusCircle, lucideBuilding2,
  lucideChevronLeft, lucideChevronRight,
  lucideArrowUpDown, lucideCalendar,
  lucideFileText,
} from '@ng-icons/lucide';
import { ButtonComponent } from '../../components/ui/button/button.component';
import {
  CardComponent, CardHeaderComponent, CardTitleComponent,
  CardDescriptionComponent, CardContentComponent,
} from '../../components/ui/card/card.component';
import { BadgeComponent } from '../../components/ui/badge/badge.component';
import {
  TableComponent, TableHeadComponent, TableBodyComponent,
  TableRowComponent, TableHeaderComponent, TableCellComponent,
} from '../../components/ui/table/table.component';
import { StatsCardComponent } from '../../components/ui/stats-card/stats-card.component';
import { InterventionService, InterventionStats, InterventionSummary } from '../../services/intervention.service';
import { badgeVariant, statusLabel } from '../../utils/intervention-status';

interface MonthlyData { month: string; count: number; }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, RouterModule, NgIcon,
    ButtonComponent, CardComponent, CardHeaderComponent, CardTitleComponent,
    CardDescriptionComponent, CardContentComponent, BadgeComponent,
    TableComponent, TableHeadComponent, TableBodyComponent, TableRowComponent,
        TableHeaderComponent, TableCellComponent, StatsCardComponent,
  ],
  viewProviders: [provideIcons({
    lucideWrench, lucideCalendarCheck, lucideClock, lucideUserCog,
    lucideEye, lucidePlusCircle, lucideBuilding2,
    lucideChevronLeft, lucideChevronRight,
    lucideArrowUpDown, lucideCalendar,
    lucideFileText,
  })],
  template: `
    <div class="space-y-6 p-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-3xl font-bold tracking-tight">Tableau de bord</h1>
          <p class="text-muted-foreground mt-1">Vue d'ensemble de votre activit&eacute;</p>
        </div>
      </div>

      <!-- Stats Cards with Trends -->
      @if (loading()) {
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          @for (item of [1,2,3,4]; track item) {
            <div class="rounded-lg border bg-card p-6 shadow-sm">
              <div class="animate-pulse space-y-3">
                <div class="h-4 w-24 rounded bg-muted"></div>
                <div class="h-8 w-16 rounded bg-muted"></div>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ui-stats-card label="Total interventions" [value]="stats().total" icon="lucideWrench" trend="+12.5%" [trendUp]="true" />
          <ui-stats-card label="Aujourd'hui" [value]="stats().today" icon="lucideCalendarCheck" iconBgClass="bg-blue-500/10" iconColorClass="text-blue-600" trend="-5.2%" [trendUp]="false" />
          <ui-stats-card label="En cours" [value]="stats().byStatus['IN_PROGRESS']" icon="lucideClock" iconBgClass="bg-yellow-500/10" iconColorClass="text-yellow-600" trend="+8.1%" [trendUp]="true" />
          <ui-stats-card label="Mes interventions" [value]="stats().byCurrentTechnician" icon="lucideUserCog" iconBgClass="bg-purple-500/10" iconColorClass="text-purple-600" trend="+2.3%" [trendUp]="true" />
        </div>
      }

      <!-- Period selector + Chart -->
      <ui-card>
        <ui-card-header>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <ui-card-title>Activit&eacute; mensuelle</ui-card-title>
              <ui-card-description>Interventions par mois</ui-card-description>
            </div>
            <div class="flex items-center gap-2">
              @for (period of periods; track period.value) {
                <ui-button
                  [variant]="selectedPeriod() === period.value ? 'default' : 'outline'"
                  size="sm"
                  (click)="selectedPeriod.set(period.value)"
                >
                  {{ period.label }}
                </ui-button>
              }
              <ui-button variant="ghost" size="sm" (click)="navigateTo('/reports')">
                <ng-icon name="lucideFileText" class="mr-1 h-4 w-4" />
                Rapport
              </ui-button>
            </div>
          </div>
        </ui-card-header>
        <ui-card-content>
          <div class="h-56 w-full">
            <svg viewBox="0 0 600 180" class="w-full h-full overflow-visible" preserveAspectRatio="xMidYMid meet">
              <!-- Grid lines -->
              @for (y of [0,1,2,3]; track y) {
                <line x1="40" [attr.y1]="140 - y * 35" x2="580" [attr.y2]="140 - y * 35" stroke="currentColor" stroke-opacity="0.08" stroke-dasharray="4" />
                <text x="35" [attr.y]="143 - y * 35" text-anchor="end" class="fill-muted-foreground" font-size="10">{{ maxCount() - y * Math.round(maxCount() / 3) }}</text>
              }
              <!-- Area fill -->
              <path [attr.d]="chartAreaPath()" fill="hsl(var(--primary))" fill-opacity="0.12" />
              <!-- Line -->
              <path [attr.d]="chartLinePath()" fill="none" stroke="hsl(var(--primary))" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <!-- Dots + Labels -->
              @for (d of monthlyData(); track d.month; let i = $index) {
                <circle [attr.cx]="40 + i * (540 / (Math.max(monthlyData().length - 1, 1)))" [attr.cy]="chartY(d.count)" r="3" fill="hsl(var(--primary))" />
                <text [attr.x]="40 + i * (540 / (Math.max(monthlyData().length - 1, 1)))" y="165" text-anchor="middle" class="fill-muted-foreground" font-size="10">{{ d.month }}</text>
              }
            </svg>
          </div>
        </ui-card-content>
      </ui-card>

      <!-- Interventions Table -->
      <ui-card>
        <ui-card-header>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <ui-card-title>Interventions r&eacute;centes</ui-card-title>
              <ui-card-description>
                {{ totalElements() }} intervention(s) au total
              </ui-card-description>
            </div>
            <ui-button variant="default" size="sm" (click)="navigateTo('/interventions/new')">
              <ng-icon name="lucidePlusCircle" class="mr-1 h-4 w-4" />
              Nouvelle
            </ui-button>
          </div>
        </ui-card-header>
        <ui-card-content [noPadding]="true">
          @if (loading()) {
            <div class="p-6 space-y-3">
              @for (item of [1,2,3,4,5]; track item) {
                <div class="animate-pulse h-12 w-full rounded bg-muted"></div>
              }
            </div>
          } @else {
            <ui-table>
              <ui-thead>
                <ui-tr>
                  <ui-th class="w-10">
                    <input type="checkbox" class="h-4 w-4 rounded border-gray-300" [checked]="allSelected()" (change)="toggleSelectAll($event)" />
                  </ui-th>
                  <ui-th class="cursor-pointer select-none" (click)="toggleSort('date')">
                    <span class="flex items-center gap-1">
                      Date
                      @if (sortBy() === 'date') {
                        <ng-icon name="lucideChevronRight" size="14" [class]="sortDir() === 'asc' ? 'rotate-90' : '-rotate-90'" />
                      } @else {
                        <ng-icon name="lucideArrowUpDown" size="14" class="text-muted-foreground" />
                      }
                    </span>
                  </ui-th>
                  <ui-th class="cursor-pointer select-none" (click)="toggleSort('client')">
                    <span class="flex items-center gap-1">
                      Client
                      @if (sortBy() === 'client') {
                        <ng-icon name="lucideChevronRight" size="14" [class]="sortDir() === 'asc' ? 'rotate-90' : '-rotate-90'" />
                      } @else {
                        <ng-icon name="lucideArrowUpDown" size="14" class="text-muted-foreground" />
                      }
                    </span>
                  </ui-th>
                  <ui-th class="cursor-pointer select-none" (click)="toggleSort('status')">
                    <span class="flex items-center gap-1">
                      Statut
                      @if (sortBy() === 'status') {
                        <ng-icon name="lucideChevronRight" size="14" [class]="sortDir() === 'asc' ? 'rotate-90' : '-rotate-90'" />
                      } @else {
                        <ng-icon name="lucideArrowUpDown" size="14" class="text-muted-foreground" />
                      }
                    </span>
                  </ui-th>
                  <ui-th>Technicien</ui-th>
                </ui-tr>
              </ui-thead>
              <ui-tbody>
                @for (intervention of recentInterventions(); track intervention.id) {
                  <ui-tr
                    class="cursor-pointer hover:bg-muted/50 transition-colors"
                    [class.bg-muted/30]="selectedIds().has(intervention.id)"
                    (click)="navigateToIntervention(intervention.id)"
                  >
                    <ui-td class="w-10">
                      <input type="checkbox" class="h-4 w-4 rounded border-gray-300"
                        [checked]="selectedIds().has(intervention.id)"
                        (click)="$event.stopPropagation(); toggleRow(intervention.id)"
                      />
                    </ui-td>
                    <ui-td>{{ intervention.date | date:'dd/MM/yyyy' }}</ui-td>
                    <ui-td class="font-medium">{{ intervention.client }}</ui-td>
                    <ui-td>
                      <ui-badge [variant]="badgeVariant(intervention.status)">{{ statusLabel(intervention.status) }}</ui-badge>
                    </ui-td>
                    <ui-td class="text-muted-foreground">{{ intervention.technician }}</ui-td>
                  </ui-tr>
                }
              </ui-tbody>
            </ui-table>
            <!-- Pagination -->
            <div class="flex items-center justify-between px-4 py-3 border-t">
              <span class="text-sm text-muted-foreground">
                {{ currentPage() * pageSize + 1 }}&ndash;{{ Math.min((currentPage() + 1) * pageSize, totalElements()) }} sur {{ totalElements() }}
              </span>
              <div class="flex items-center gap-1">
                <ui-button variant="outline" size="sm" [disabled]="currentPage() === 0" (click)="goToPage(currentPage() - 1)">
                  <ng-icon name="lucideChevronLeft" size="16" />
                </ui-button>
                @for (p of pageNumbers(); track p) {
                  <ui-button
                    [variant]="p === currentPage() ? 'default' : 'outline'"
                    size="sm"
                    class="min-w-[32px]"
                    (click)="goToPage(p)"
                  >
                    {{ p + 1 }}
                  </ui-button>
                }
                <ui-button variant="outline" size="sm" [disabled]="currentPage() >= totalPages() - 1" (click)="goToPage(currentPage() + 1)">
                  <ng-icon name="lucideChevronRight" size="16" />
                </ui-button>
              </div>
            </div>
          }
        </ui-card-content>
      </ui-card>

      <!-- Actions -->
      <div class="flex flex-wrap gap-4">
        <ui-button variant="default" (click)="navigateTo('/interventions/new')">
          <ng-icon name="lucidePlusCircle" class="mr-2 h-4 w-4" />
          Nouvelle intervention
        </ui-button>
        <ui-button variant="outline" (click)="navigateTo('/clients')">
          <ng-icon name="lucideBuilding2" class="mr-2 h-4 w-4" />
          Voir tous les clients
        </ui-button>
        <ui-button variant="outline" (click)="navigateTo('/planning')">
          <ng-icon name="lucideCalendar" class="mr-2 h-4 w-4" />
          Planning
        </ui-button>
      </div>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  private readonly interventionService = inject(InterventionService);
  private readonly router = inject(Router);

  protected readonly badgeVariant = badgeVariant;
  protected readonly statusLabel = statusLabel;
  protected readonly Math = Math;

  // Period filter
  protected readonly selectedPeriod = signal<'3m' | '6m' | 'year'>('6m');
  protected readonly periods = [
    { label: '3 mois', value: '3m' as const },
    { label: '6 mois', value: '6m' as const },
    { label: 'Année', value: 'year' as const },
  ];

  // Chart data
  protected readonly monthlyData = signal<MonthlyData[]>([]);

  // Chart paths computed from data
  protected readonly maxCount = computed(() => {
    const data = this.monthlyData();
    if (data.length === 0) return 10;
    return Math.max(...data.map(d => d.count), 10);
  });

  protected chartY(count: number): number {
    const max = this.maxCount();
    return 140 - (count / max) * 105;
  }

  protected readonly chartLinePath = computed(() => {
    const data = this.monthlyData();
    if (data.length === 0) return '';
    const stepX = data.length > 1 ? 540 / (data.length - 1) : 0;
    return data.map((d, i) => {
      const x = 40 + i * stepX;
      const y = this.chartY(d.count);
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    }).join('');
  });

  protected readonly chartAreaPath = computed(() => {
    const data = this.monthlyData();
    if (data.length === 0) return '';
    const line = this.chartLinePath();
    const lastX = data.length > 1 ? 40 + (data.length - 1) * (540 / (data.length - 1)) : 40;
    const firstX = 40;
    return `${line}L${lastX},140L${firstX},140Z`;
  });

  // Selection
  protected readonly selectedIds = signal<Set<string>>(new Set());
  protected readonly allSelected = computed(() => {
    const interventions = this.recentInterventions();
    return interventions.length > 0 && interventions.every(i => this.selectedIds().has(i.id));
  });

  // Sorting
  protected readonly sortBy = signal<string>('date');
  protected readonly sortDir = signal<'asc' | 'desc'>('desc');

  // Pagination
  protected readonly currentPage = signal(0);
  protected readonly pageSize = 10;
  protected readonly totalElements = signal(0);
  protected readonly totalPages = signal(0);

  protected readonly pageNumbers = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    if (total <= 7) return Array.from({ length: total }, (_, i) => i);
    const pages: number[] = [];
    if (current <= 2) {
      for (let i = 0; i < Math.min(5, total); i++) pages.push(i);
      pages.push(total - 1);
    } else if (current >= total - 3) {
      pages.push(0);
      for (let i = Math.max(0, total - 5); i < total; i++) pages.push(i);
    } else {
      pages.push(0);
      for (let i = current - 1; i <= current + 1; i++) pages.push(i);
      pages.push(total - 1);
    }
    return [...new Set(pages)];
  });

  // State
  readonly loading = signal(true);
  readonly stats = signal<InterventionStats>({ total: 0, today: 0, byStatus: {}, byCurrentTechnician: 0 });
  readonly recentInterventions = signal<InterventionSummary[]>([]);

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.interventionService.getStats().subscribe(s => this.stats.set(s));

    const size = this.selectedPeriod() === '3m' ? 3 : this.selectedPeriod() === '6m' ? 6 : 12;

    // Load interventions for the table
    this.interventionService.getAll({ page: this.currentPage(), size: this.pageSize }).subscribe(page => {
      this.recentInterventions.set(page.content);
      this.totalElements.set(page.totalElements);
      this.totalPages.set(page.totalPages || 1);
      this.loading.set(false);
    });

    // Generate mock chart data (will be replaced with real API endpoint)
    this.generateMockChartData(size);
  }

  private generateMockChartData(count: number): void {
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    const currentMonth = new Date().getMonth();
    const data: MonthlyData[] = [];
    for (let i = count - 1; i >= 0; i--) {
      const idx = (currentMonth - i + 12) % 12;
      data.push({
        month: months[idx],
        count: Math.floor(Math.random() * 30) + 5,
      });
    }
    this.monthlyData.set(data);
  }

  // Navigation
  navigateToIntervention(id: string): void {
    this.router.navigate(['/interventions', id]);
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }

  // Sort
  toggleSort(column: string): void {
    if (this.sortBy() === column) {
      this.sortDir.update(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortBy.set(column);
      this.sortDir.set('asc');
    }
    // Re-sort local data
    this.recentInterventions.update(list => {
      const sorted = [...list].sort((a, b) => {
        const aVal = (a as any)[column] ?? '';
        const bVal = (b as any)[column] ?? '';
        const cmp = String(aVal).localeCompare(String(bVal));
        return this.sortDir() === 'asc' ? cmp : -cmp;
      });
      return sorted;
    });
  }

  // Selection
  toggleSelectAll(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.selectedIds.set(new Set(this.recentInterventions().map(i => i.id)));
    } else {
      this.selectedIds.set(new Set());
    }
  }

  toggleRow(id: string): void {
    this.selectedIds.update(set => {
      const next = new Set(set);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  // Pagination
  goToPage(page: number): void {
    if (page < 0 || page >= this.totalPages()) return;
    this.currentPage.set(page);
    this.loading.set(true);
    this.interventionService.getAll({ page, size: this.pageSize }).subscribe(p => {
      this.recentInterventions.set(p.content);
      this.totalElements.set(p.totalElements);
      this.totalPages.set(p.totalPages || 1);
      this.loading.set(false);
    });
  }
}
