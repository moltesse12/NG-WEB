import { Component, signal, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideSearch, lucideEye, lucideFilter } from '@ng-icons/lucide';

import { InterventionService, InterventionPage } from '../../services/intervention.service';
import { badgeVariant, statusLabel } from '../../utils/intervention-status';

import { ButtonComponent } from '../../components/ui/button/button.component';
import { CardComponent, CardContentComponent } from '../../components/ui/card/card.component';
import { LabelComponent } from '../../components/ui/label/label.component';
import { BadgeComponent } from '../../components/ui/badge/badge.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { SelectComponent } from '../../components/ui/select/select.component';
import { TableComponent, TableHeadComponent, TableBodyComponent, TableRowComponent, TableHeaderComponent, TableCellComponent } from '../../components/ui/table/table.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';

const PAGE_SIZE = 20;

const STATUS_OPTIONS = [
  { value: '', label: 'Tous' },
  { value: 'PENDING', label: 'En attente' },
  { value: 'IN_PROGRESS', label: 'En cours' },
  { value: 'COMPLETED', label: 'Terminée' },
  { value: 'CANCELLED', label: 'Annulée' },
];

@Component({
  selector: 'app-intervention-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    NgIcon,
    ButtonComponent,
    CardComponent, CardContentComponent,
    LabelComponent,
    BadgeComponent,
    InputComponent,
    SelectComponent,
    TableComponent, TableHeadComponent, TableBodyComponent, TableRowComponent, TableHeaderComponent, TableCellComponent,
    SkeletonComponent,
  ],
  viewProviders: [provideIcons({ lucidePlus, lucideSearch, lucideEye, lucideFilter })],
  template: `
    <div class="p-6 space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold tracking-tight">Interventions</h1>
        <ui-button (click)="goToNew()">
          <ng-icon name="lucidePlus" class="h-4 w-4" />
          Nouvelle intervention
        </ui-button>
      </div>

      <ui-card>
        <ui-card-content class="pt-6">
          <div class="flex items-end gap-4">
            <div class="flex-1">
              <ui-label for="search" class="mb-1.5 block text-sm font-medium">Rechercher</ui-label>
              <div class="relative">
                <ng-icon name="lucideSearch" class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <ui-input
                  id="search"
                  placeholder="Client, technicien..."
                  class="pl-10"
                  [ngModel]="searchTerm()"
                  (ngModelChange)="onSearchChange($event)"
                />
              </div>
            </div>
            <div class="w-48">
              <ui-label for="status" class="mb-1.5 block text-sm font-medium">Statut</ui-label>
              <ui-select
                id="status"
                [options]="statusOptions"
                [ngModel]="selectedStatus()"
                (ngModelChange)="onStatusChange($event)"
              />
            </div>
            <div class="w-44">
              <ui-label for="startDate" class="mb-1.5 block text-sm font-medium">Date début</ui-label>
              <ui-input
                id="startDate"
                type="date"
                [ngModel]="startDate()"
                (ngModelChange)="onStartDateChange($event)"
              />
            </div>
            <div class="w-44">
              <ui-label for="endDate" class="mb-1.5 block text-sm font-medium">Date fin</ui-label>
              <ui-input
                id="endDate"
                type="date"
                [ngModel]="endDate()"
                (ngModelChange)="onEndDateChange($event)"
              />
            </div>
          </div>
        </ui-card-content>
      </ui-card>

      @if (loading()) {
        <ui-card>
          <ui-card-content class="p-0">
            <div class="divide-y">
              @for (_ of [1,2,3,4,5]; track _) {
                <div class="flex items-center gap-4 p-4">
                  <ui-skeleton class="h-4 w-24" />
                  <ui-skeleton class="h-4 w-32" />
                  <ui-skeleton class="h-4 w-20" />
                  <ui-skeleton class="h-4 w-28" />
                  <ui-skeleton class="h-5 w-20 rounded-full" />
                  <ui-skeleton class="h-4 w-8" />
                </div>
              }
            </div>
          </ui-card-content>
        </ui-card>
      } @else {
        <ui-card>
          <ui-card-content class="p-0">
            <ui-table>
              <ui-thead>
                <ui-tr>
                  <ui-th>Date</ui-th>
                  <ui-th>Client</ui-th>
                  <ui-th>Type</ui-th>
                  <ui-th>Technicien</ui-th>
                  <ui-th>Statut</ui-th>
                  <ui-th class="w-20 text-right">Actions</ui-th>
                </ui-tr>
              </ui-thead>
              <ui-tbody>
                @for (item of data().content; track item.id) {
                  <ui-tr class="cursor-pointer" (click)="goToDetail(item.id)">
                    <ui-td class="font-medium">{{ item.date | date:'dd/MM/yyyy' }}</ui-td>
                    <ui-td>{{ item.client }}</ui-td>
                    <ui-td>{{ item.type || '-' }}</ui-td>
                    <ui-td>{{ item.technician || '-' }}</ui-td>
                    <ui-td>
                      <ui-badge [variant]="badgeVariant(item.status)">{{ statusLabel(item.status) }}</ui-badge>
                    </ui-td>
                    <ui-td class="text-right">
                      <ui-button variant="ghost" size="icon" (click)="$event.stopPropagation(); goToDetail(item.id)">
                        <ng-icon name="lucideEye" class="h-4 w-4" />
                      </ui-button>
                    </ui-td>
                  </ui-tr>
                } @empty {
                  <ui-tr>
                    <ui-td colspan="6" class="text-center py-8 text-muted-foreground">
                      Aucune intervention trouvée
                    </ui-td>
                  </ui-tr>
                }
              </ui-tbody>
            </ui-table>
          </ui-card-content>
        </ui-card>

        <div class="flex items-center justify-between">
          <span class="text-sm text-muted-foreground">
            Page {{ data().number + 1 }} / {{ data().totalPages }} ({{ data().totalElements }} interventions)
          </span>
          <div class="flex gap-2">
            <ui-button variant="outline" size="sm" [disabled]="page() === 0" (click)="prevPage()">
              Précédent
            </ui-button>
            <ui-button variant="outline" size="sm" [disabled]="page() >= data().totalPages - 1" (click)="nextPage()">
              Suivant
            </ui-button>
          </div>
        </div>
      }
    </div>
  `,
})
export class InterventionListComponent {
  private readonly interventionService = inject(InterventionService);
  private readonly router = inject(Router);

  protected readonly badgeVariant = badgeVariant;
  protected readonly statusLabel = statusLabel;
  protected readonly statusOptions = STATUS_OPTIONS;

  readonly searchTerm = signal('');
  readonly selectedStatus = signal('');
  readonly startDate = signal('');
  readonly endDate = signal('');
  readonly page = signal(0);
  readonly loading = signal(true);
  readonly data = signal<InterventionPage>({ content: [], totalElements: 0, totalPages: 0, number: 0, size: PAGE_SIZE });

  private readonly refreshTrigger = signal(0);

  constructor() {
    effect(() => {
      this.refreshTrigger();
      const currentPage = this.page();
      const search = this.searchTerm();
      const status = this.selectedStatus();
      const sDate = this.startDate();
      const eDate = this.endDate();

      this.loading.set(true);
      this.interventionService.getAll({
        page: currentPage,
        size: PAGE_SIZE,
        search: search || undefined,
        status: status || undefined,
        startDate: sDate || undefined,
        endDate: eDate || undefined,
      }).subscribe(p => {
        this.data.set(p);
        this.loading.set(false);
      });
    });
  }

  onSearchChange(value: string): void {
    this.searchTerm.set(value);
    this.page.set(0);
    this.refreshTrigger.update(v => v + 1);
  }

  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
    this.page.set(0);
    this.refreshTrigger.update(v => v + 1);
  }

  onStartDateChange(value: string): void {
    this.startDate.set(value);
    this.page.set(0);
    this.refreshTrigger.update(v => v + 1);
  }

  onEndDateChange(value: string): void {
    this.endDate.set(value);
    this.page.set(0);
    this.refreshTrigger.update(v => v + 1);
  }

  prevPage(): void {
    if (this.page() > 0) {
      this.page.update(p => p - 1);
      this.refreshTrigger.update(v => v + 1);
    }
  }

  nextPage(): void {
    if (this.page() < this.data().totalPages - 1) {
      this.page.update(p => p + 1);
      this.refreshTrigger.update(v => v + 1);
    }
  }

  goToDetail(id: string): void {
    this.router.navigate(['/interventions', id]);
  }

  goToNew(): void {
    this.router.navigate(['/interventions', 'new']);
  }
}
