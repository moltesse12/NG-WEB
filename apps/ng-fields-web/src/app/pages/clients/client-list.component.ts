import { Component, OnInit, inject, signal, DestroyRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideSearch, lucideEye, lucideTrash2, lucideBuilding2 } from '@ng-icons/lucide';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonComponent } from '../../components/ui/button/button.component';
import {
  CardComponent, CardHeaderComponent, CardTitleComponent,
  CardContentComponent,
} from '../../components/ui/card/card.component';
import { BadgeComponent } from '../../components/ui/badge/badge.component';
import {
  TableComponent, TableHeadComponent, TableBodyComponent,
  TableRowComponent, TableHeaderComponent, TableCellComponent,
} from '../../components/ui/table/table.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { SelectComponent } from '../../components/ui/select/select.component';
import {
  DialogComponent, DialogHeaderComponent, DialogFooterComponent,
  DialogTitleComponent, DialogDescriptionComponent,
} from '../../components/ui/dialog/dialog.component';
import { ClientService, ClientPage } from '../../services/client.service';
import { ClientResponse } from '../../models/client.model';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule, NgIcon,
    ButtonComponent, CardComponent, CardHeaderComponent, CardTitleComponent,
    CardContentComponent, BadgeComponent,
    TableComponent, TableHeadComponent, TableBodyComponent, TableRowComponent,
    TableHeaderComponent, TableCellComponent,
    InputComponent, SelectComponent,
    DialogComponent, DialogHeaderComponent, DialogFooterComponent,
    DialogTitleComponent, DialogDescriptionComponent,
  ],
  viewProviders: [provideIcons({ lucidePlus, lucideSearch, lucideEye, lucideTrash2, lucideBuilding2 })],
  template: `
    <div class="space-y-6 p-6">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold tracking-tight">Clients</h1>
        <ui-button variant="default" routerLink="/clients/new">
          <ng-icon name="lucidePlus" class="mr-2 h-4 w-4" />
          Nouveau client
        </ui-button>
      </div>

      <ui-card>
        <ui-card-header>
          <ui-card-title>Liste des clients</ui-card-title>
        </ui-card-header>
        <ui-card-content>
          <div class="flex flex-col sm:flex-row gap-4 mb-6">
            <div class="flex-1">
              <ui-input
                placeholder="Rechercher par nom ou email..."
                [ngModel]="searchTerm"
                (ngModelChange)="onSearchChange($event)"
              />
            </div>
            <div class="w-full sm:w-48">
              <ui-select
                [options]="statusOptions"
                placeholder="Tous les statuts"
                [ngModel]="statusFilter"
                (ngModelChange)="onStatusChange($event)"
              />
            </div>
          </div>

          @if (loading()) {
            <div class="space-y-3">
              @for (item of [1,2,3,4,5]; track item) {
                <div class="animate-pulse h-12 w-full rounded bg-muted"></div>
              }
            </div>
          } @else {
            <ui-table>
              <ui-thead>
                <ui-tr>
                  <ui-th>Entreprise</ui-th>
                  <ui-th>Email</ui-th>
                  <ui-th>Statut</ui-th>
                  <ui-th>Créé le</ui-th>
                  <ui-th class="text-right">Actions</ui-th>
                </ui-tr>
              </ui-thead>
              <ui-tbody>
                @for (client of clients(); track client.id) {
                  <ui-tr class="cursor-pointer" (click)="navigateToClient(client.id)">
                    <ui-td class="font-medium">{{ client.companyName }}</ui-td>
                    <ui-td>{{ client.email }}</ui-td>
                    <ui-td>
                      <ui-badge [variant]="client.status === 'ACTIVE' ? 'success' : 'secondary'">
                        {{ client.status === 'ACTIVE' ? 'Actif' : 'Inactif' }}
                      </ui-badge>
                    </ui-td>
                    <ui-td>{{ client.createdAt | date:'dd/MM/yyyy' }}</ui-td>
                    <ui-td class="text-right">
                      <div class="flex justify-end gap-2" (click)="$event.stopPropagation()">
                        <ui-button variant="ghost" size="icon" (click)="navigateToClient(client.id)">
                          <ng-icon name="lucideEye" class="h-4 w-4" />
                        </ui-button>
                        <ui-button variant="ghost" size="icon" (click)="promptDelete(client)">
                          <ng-icon name="lucideTrash2" class="h-4 w-4" />
                        </ui-button>
                      </div>
                    </ui-td>
                  </ui-tr>
                } @empty {
                  <ui-tr>
                    <ui-td colspan="5" class="text-center text-muted-foreground py-8">
                      Aucun client trouvé
                    </ui-td>
                  </ui-tr>
                }
              </ui-tbody>
            </ui-table>

            @if (totalPages() > 1) {
              <div class="flex items-center justify-between mt-4">
                <span class="text-sm text-muted-foreground">
                  Page {{ currentPage + 1 }} / {{ totalPages() }}
                </span>
                <div class="flex gap-2">
                  <ui-button
                    variant="outline"
                    size="sm"
                    [disabled]="currentPage === 0"
                    (click)="goToPage(currentPage - 1)"
                  >
                    Précédent
                  </ui-button>
                  <ui-button
                    variant="outline"
                    size="sm"
                    [disabled]="currentPage >= totalPages() - 1"
                    (click)="goToPage(currentPage + 1)"
                  >
                    Suivant
                  </ui-button>
                </div>
              </div>
            }
          }
        </ui-card-content>
      </ui-card>
    </div>

    <ui-dialog [open]="showDeleteDialog" (close)="cancelDelete()">
      <ui-dialog-header>
        <ui-dialog-title>Confirmer la suppression</ui-dialog-title>
        <ui-dialog-description>
          Êtes-vous sûr de vouloir supprimer <strong>{{ clientToDelete?.companyName }}</strong>&nbsp;?
          Cette action est irréversible.
        </ui-dialog-description>
      </ui-dialog-header>
      <ui-dialog-footer>
        <ui-button variant="outline" (click)="cancelDelete()">Annuler</ui-button>
        <ui-button variant="destructive" (click)="confirmDelete()">Supprimer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>
  `,
})
export class ClientListComponent implements OnInit {
  private readonly clientService = inject(ClientService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly search$ = new Subject<string>();

  readonly loading = signal(true);
  readonly clients = signal<ClientResponse[]>([]);
  readonly totalPages = signal(0);

  currentPage = 0;
  pageSize = 10;
  protected searchTerm = '';
  protected statusFilter = '';

  readonly statusOptions = [
    { value: 'ACTIVE', label: 'Actif' },
    { value: 'INACTIVE', label: 'Inactif' },
  ];

  showDeleteDialog = false;
  clientToDelete: ClientResponse | null = null;

  ngOnInit(): void {
    this.search$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(term => {
      this.searchTerm = term;
      this.currentPage = 0;
      this.loadClients();
    });

    this.loadClients();
  }

  onSearchChange(value: string): void {
    this.search$.next(value);
  }

  onStatusChange(value: string): void {
    this.statusFilter = value;
    this.currentPage = 0;
    this.loadClients();
  }

  private loadClients(): void {
    this.loading.set(true);
    const params: { page: number; size: number; search?: string; status?: string } = {
      page: this.currentPage,
      size: this.pageSize,
    };
    if (this.searchTerm) params.search = this.searchTerm;
    if (this.statusFilter) params.status = this.statusFilter;

    this.clientService.getAll(params).subscribe(page => {
      this.clients.set(page.content);
      this.totalPages.set(page.totalPages);
      this.loading.set(false);
    });
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadClients();
  }

  navigateToClient(id: string): void {
    this.router.navigate(['/clients', id]);
  }

  promptDelete(client: ClientResponse): void {
    this.clientToDelete = client;
    this.showDeleteDialog = true;
  }

  cancelDelete(): void {
    this.showDeleteDialog = false;
    this.clientToDelete = null;
  }

  confirmDelete(): void {
    if (!this.clientToDelete) return;
    this.clientService.delete(this.clientToDelete.id).subscribe(() => {
      this.showDeleteDialog = false;
      this.clientToDelete = null;
      this.loadClients();
    });
  }
}
