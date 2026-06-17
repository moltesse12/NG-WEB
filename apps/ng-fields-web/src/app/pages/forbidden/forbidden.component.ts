import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideShieldAlert, lucideArrowLeft } from '@ng-icons/lucide';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent } from '../../components/ui/card/card.component';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIcon, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent],
  viewProviders: [provideIcons({ lucideShieldAlert, lucideArrowLeft })],
  template: `
    <div class="flex min-h-[60vh] items-center justify-center">
      <ui-card class="max-w-md text-center">
        <ui-card-header>
          <div class="flex justify-center mb-4">
            <div class="flex h-24 w-24 items-center justify-center rounded-full bg-destructive/10">
              <ng-icon name="lucideShieldAlert" class="h-12 w-12 text-destructive" />
            </div>
          </div>
          <ui-card-title class="text-2xl">Accès refusé</ui-card-title>
          <ui-card-description class="text-base">
            Vous n'avez pas les autorisations nécessaires pour accéder à cette page.
          </ui-card-description>
        </ui-card-header>
        <ui-card-content>
          <ui-button (click)="goToDashboard()" class="w-full">
            <ng-icon name="lucideArrowLeft" class="h-4 w-4" />
            Retour au tableau de bord
          </ui-button>
        </ui-card-content>
      </ui-card>
    </div>
  `,
})
export class ForbiddenComponent {
  private readonly router = inject(Router);

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
