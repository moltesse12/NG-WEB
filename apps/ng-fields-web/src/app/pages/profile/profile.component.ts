import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUserCircle, lucideMail, lucideShield, lucideLogOut, lucideEdit } from '@ng-icons/lucide';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '../../services/auth.service';
import { AuthUser } from '../../models/user.model';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent } from '../../components/ui/card/card.component';
import { BadgeComponent } from '../../components/ui/badge/badge.component';
import { SeparatorComponent } from '../../components/ui/separator/separator.component';
import { DialogComponent, DialogHeaderComponent, DialogFooterComponent, DialogTitleComponent, DialogDescriptionComponent } from '../../components/ui/dialog/dialog.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIcon, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, BadgeComponent, SeparatorComponent, DialogComponent, DialogHeaderComponent, DialogFooterComponent, DialogTitleComponent, DialogDescriptionComponent],
  viewProviders: [provideIcons({ lucideUserCircle, lucideMail, lucideShield, lucideLogOut, lucideEdit })],
  template: `
    <div class="space-y-6">
      <h1 class="text-3xl font-bold tracking-tight">Profil</h1>

      @let user = userSignal();
      @if (user) {
        <ui-card>
          <ui-card-header>
            <div class="flex items-center gap-4">
              <div class="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <ng-icon name="lucideUserCircle" class="h-12 w-12 text-primary" />
              </div>
              <div>
                <ui-card-title class="text-2xl">{{ user.firstName }} {{ user.lastName }}</ui-card-title>
                <ui-card-description>{{ user.email }}</ui-card-description>
              </div>
            </div>
          </ui-card-header>
          <ui-card-content>
            <div class="space-y-4">
              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <p class="text-sm text-muted-foreground">Identifiant</p>
                  <p class="text-sm font-medium">{{ user.username }}</p>
                </div>
                <div>
                  <p class="text-sm text-muted-foreground">Email</p>
                  <div class="flex items-center gap-1.5">
                    <ng-icon name="lucideMail" class="h-3.5 w-3.5 text-muted-foreground" />
                    <p class="text-sm font-medium">{{ user.email }}</p>
                  </div>
                </div>
                <div>
                  <p class="text-sm text-muted-foreground">Prénom</p>
                  <p class="text-sm font-medium">{{ user.firstName }}</p>
                </div>
                <div>
                  <p class="text-sm text-muted-foreground">Nom</p>
                  <p class="text-sm font-medium">{{ user.lastName }}</p>
                </div>
              </div>

              <ui-separator />

              <div>
                <p class="text-sm text-muted-foreground mb-2">Rôles</p>
                <div class="flex flex-wrap gap-2">
                  @for (role of user.roles; track role) {
                    <div class="flex items-center gap-1.5">
                      <ng-icon name="lucideShield" class="h-3.5 w-3.5 text-primary" />
                      <ui-badge variant="secondary">{{ role }}</ui-badge>
                    </div>
                  }
                </div>
              </div>
            </div>
          </ui-card-content>
        </ui-card>

        <div class="flex flex-wrap gap-3">
          <ui-button (click)="showEditProfile.set(true)">
            <ng-icon name="lucideEdit" class="h-4 w-4" />
            Modifier le profil
          </ui-button>
          <ui-button variant="outline" (click)="showEditPassword.set(true)">
            <ng-icon name="lucideEdit" class="h-4 w-4" />
            Modifier le mot de passe
          </ui-button>
          <ui-button variant="destructive" (click)="logout()">
            <ng-icon name="lucideLogOut" class="h-4 w-4" />
            Déconnexion
          </ui-button>
        </div>
      } @else {
        <div class="flex flex-col items-center justify-center py-16 text-center">
          <ng-icon name="lucideUserCircle" class="h-16 w-16 text-muted-foreground/40 mb-4" />
          <p class="text-lg font-medium text-muted-foreground">Utilisateur non connecté</p>
        </div>
      }
    </div>

    <ui-dialog [open]="showEditProfile()" (close)="showEditProfile.set(false)">
      <ui-dialog-header>
        <ui-dialog-title>Modifier le profil</ui-dialog-title>
        <ui-dialog-description>Cette fonctionnalité sera disponible prochainement.</ui-dialog-description>
      </ui-dialog-header>
      <ui-dialog-footer>
        <ui-button (click)="showEditProfile.set(false)">Fermer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>

    <ui-dialog [open]="showEditPassword()" (close)="showEditPassword.set(false)">
      <ui-dialog-header>
        <ui-dialog-title>Modifier le mot de passe</ui-dialog-title>
        <ui-dialog-description>Cette fonctionnalité sera disponible prochainement.</ui-dialog-description>
      </ui-dialog-header>
      <ui-dialog-footer>
        <ui-button (click)="showEditPassword.set(false)">Fermer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>
  `,
})
export class ProfileComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly userSignal = toSignal(this.authService.user$, { initialValue: null as AuthUser | null });
  readonly showEditProfile = signal(false);
  readonly showEditPassword = signal(false);

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/sign-in']);
  }
}
