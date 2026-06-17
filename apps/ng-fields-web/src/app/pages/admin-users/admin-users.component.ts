import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUsers, lucidePlus, lucideEdit, lucideToggleLeft, lucideToggleRight } from '@ng-icons/lucide';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { BadgeComponent } from '../../components/ui/badge/badge.component';
import { CardComponent, CardContentComponent } from '../../components/ui/card/card.component';
import { UserResponse } from '../../models/user.model';
import { TableComponent, TableHeadComponent, TableBodyComponent, TableRowComponent, TableHeaderComponent, TableCellComponent } from '../../components/ui/table/table.component';
import { DialogComponent, DialogHeaderComponent, DialogFooterComponent, DialogTitleComponent, DialogDescriptionComponent } from '../../components/ui/dialog/dialog.component';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NgIcon, ButtonComponent, BadgeComponent, CardComponent, CardContentComponent, TableComponent, TableHeadComponent, TableBodyComponent, TableRowComponent, TableHeaderComponent, TableCellComponent, DialogComponent, DialogHeaderComponent, DialogFooterComponent, DialogTitleComponent, DialogDescriptionComponent],
  viewProviders: [provideIcons({ lucideUsers, lucidePlus, lucideEdit, lucideToggleLeft, lucideToggleRight })],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <ng-icon name="lucideUsers" class="h-6 w-6 text-muted-foreground" />
          <h1 class="text-3xl font-bold tracking-tight">Gestion des utilisateurs</h1>
        </div>
        <ui-button (click)="showNewUserDialog.set(true)">
          <ng-icon name="lucidePlus" class="h-4 w-4" />
          Nouvel utilisateur
        </ui-button>
      </div>

      <ui-card>
        <ui-card-content class="pt-6">
          @if (serviceUnavailable()) {
            <div class="flex flex-col items-center justify-center py-12 text-center">
              <ng-icon name="lucideUsers" class="h-16 w-16 text-muted-foreground/40 mb-4" />
              <p class="text-lg font-medium text-muted-foreground">Service administration non disponible</p>
              <p class="text-sm text-muted-foreground/60 mt-1 max-w-sm">
                Le service de gestion des utilisateurs n'est pas accessible pour le moment. Veuillez réessayer ultérieurement ou contacter votre administrateur.
              </p>
            </div>
          } @else {
            <ui-table>
              <ui-thead>
                <ui-tr>
                  <ui-th>Identifiant</ui-th>
                  <ui-th>Email</ui-th>
                  <ui-th>Prénom</ui-th>
                  <ui-th>Nom</ui-th>
                  <ui-th>Activé</ui-th>
                  <ui-th>Rôles</ui-th>
                  <ui-th class="text-right">Actions</ui-th>
                </ui-tr>
              </ui-thead>
              <ui-tbody>
                @if (users().length === 0) {
                  <ui-tr>
                    <ui-td colspan="7" class="text-center text-muted-foreground py-8">
                      Aucun utilisateur trouvé.
                    </ui-td>
                  </ui-tr>
                } @else {
                  @for (user of users(); track user.id) {
                    <ui-tr>
                      <ui-td class="font-medium">{{ user.username }}</ui-td>
                      <ui-td>{{ user.email }}</ui-td>
                      <ui-td>{{ user.firstName }}</ui-td>
                      <ui-td>{{ user.lastName }}</ui-td>
                      <ui-td>
                        <ui-badge [variant]="user.enabled ? 'success' : 'destructive'">
                          {{ user.enabled ? 'Oui' : 'Non' }}
                        </ui-badge>
                      </ui-td>
                      <ui-td>
                        <div class="flex flex-wrap gap-1">
                          @for (role of user.roles; track role) {
                            <ui-badge variant="secondary">{{ role }}</ui-badge>
                          }
                        </div>
                      </ui-td>
                      <ui-td class="text-right">
                        <div class="flex items-center justify-end gap-1">
                          <ui-button variant="ghost" size="icon" (click)="editUser(user)">
                            <ng-icon name="lucideEdit" class="h-4 w-4" />
                          </ui-button>
                          <ui-button variant="ghost" size="icon" (click)="toggleUser(user)">
                            <ng-icon [name]="user.enabled ? 'lucideToggleRight' : 'lucideToggleLeft'" class="h-4 w-4" />
                          </ui-button>
                        </div>
                      </ui-td>
                    </ui-tr>
                  }
                }
              </ui-tbody>
            </ui-table>
          }
        </ui-card-content>
      </ui-card>
    </div>

    <ui-dialog [open]="showNewUserDialog()" (close)="showNewUserDialog.set(false)">
      <ui-dialog-header>
        <ui-dialog-title>Nouvel utilisateur</ui-dialog-title>
        <ui-dialog-description>Cette fonctionnalité sera disponible prochainement.</ui-dialog-description>
      </ui-dialog-header>
      <ui-dialog-footer>
        <ui-button (click)="showNewUserDialog.set(false)">Fermer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>

    <ui-dialog [open]="showEditDialog()" (close)="showEditDialog.set(false)">
      <ui-dialog-header>
        <ui-dialog-title>Modifier l'utilisateur</ui-dialog-title>
        <ui-dialog-description>Cette fonctionnalité sera disponible prochainement.</ui-dialog-description>
      </ui-dialog-header>
      <ui-dialog-footer>
        <ui-button (click)="showEditDialog.set(false)">Fermer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>
  `,
})
export class AdminUsersComponent {
  readonly serviceUnavailable = signal(true);
  readonly showNewUserDialog = signal(false);
  readonly showEditDialog = signal(false);
  readonly users = signal<UserResponse[]>([]);

  editUser(user: UserResponse): void {
    this.showEditDialog.set(true);
  }

  toggleUser(user: UserResponse): void {
    // Mock: would call admin service to toggle
  }
}
