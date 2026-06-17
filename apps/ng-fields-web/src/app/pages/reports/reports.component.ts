import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideFileText, lucideFileSpreadsheet, lucideBarChart3 } from '@ng-icons/lucide';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, CardFooterComponent } from '../../components/ui/card/card.component';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { DialogComponent, DialogHeaderComponent, DialogFooterComponent, DialogTitleComponent, DialogDescriptionComponent } from '../../components/ui/dialog/dialog.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NgIcon, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, CardFooterComponent, ButtonComponent, InputComponent, DialogComponent, DialogHeaderComponent, DialogFooterComponent, DialogTitleComponent, DialogDescriptionComponent],
  viewProviders: [provideIcons({ lucideFileText, lucideFileSpreadsheet, lucideBarChart3 })],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold tracking-tight">Rapports</h1>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ui-card>
          <ui-card-header>
            <div class="flex items-center gap-2">
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <ng-icon name="lucideFileText" class="h-5 w-5 text-primary" />
              </div>
              <div>
                <ui-card-title>Rapport d'activité</ui-card-title>
                <ui-card-description>Synthèse des interventions sur une période</ui-card-description>
              </div>
            </div>
          </ui-card-header>
          <ui-card-content>
            <p class="text-sm text-muted-foreground mb-4">Génère un rapport détaillé des interventions réalisées, incluant les temps passés, les types d'interventions et les techniciens.</p>
            <div class="flex gap-2">
              <ui-input type="date" [ngModel]="activityStart()" (ngModelChange)="activityStart.set($event)" placeholder="Date début" />
              <ui-input type="date" [ngModel]="activityEnd()" (ngModelChange)="activityEnd.set($event)" placeholder="Date fin" />
            </div>
          </ui-card-content>
          <ui-card-footer>
            <ui-button (click)="showComingSoon()" class="w-full">
              <ng-icon name="lucideFileText" class="h-4 w-4" />
              Générer
            </ui-button>
          </ui-card-footer>
        </ui-card>

        <ui-card>
          <ui-card-header>
            <div class="flex items-center gap-2">
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <ng-icon name="lucideFileSpreadsheet" class="h-5 w-5 text-primary" />
              </div>
              <div>
                <ui-card-title>Rapport par client</ui-card-title>
                <ui-card-description>Détail des interventions par client</ui-card-description>
              </div>
            </div>
          </ui-card-header>
          <ui-card-content>
            <p class="text-sm text-muted-foreground mb-4">Génère un rapport complet pour un client spécifique, avec l'historique de ses interventions, factures et statistiques.</p>
            <ui-input placeholder="Rechercher un client..." [disabled]="true" />
          </ui-card-content>
          <ui-card-footer>
            <ui-button (click)="showComingSoon()" class="w-full">
              <ng-icon name="lucideFileSpreadsheet" class="h-4 w-4" />
              Générer
            </ui-button>
          </ui-card-footer>
        </ui-card>

        <ui-card>
          <ui-card-header>
            <div class="flex items-center gap-2">
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <ng-icon name="lucideBarChart3" class="h-5 w-5 text-primary" />
              </div>
              <div>
                <ui-card-title>Rapport financier</ui-card-title>
                <ui-card-description>Analyse financière et chiffre d'affaires</ui-card-description>
              </div>
            </div>
          </ui-card-header>
          <ui-card-content>
            <p class="text-sm text-muted-foreground mb-4">Génère un rapport financier avec le chiffre d'affaires, la rentabilité par intervention et les tendances financières.</p>
            <div class="flex gap-2">
              <ui-input type="date" [ngModel]="financialStart()" (ngModelChange)="financialStart.set($event)" placeholder="Date début" />
              <ui-input type="date" [ngModel]="financialEnd()" (ngModelChange)="financialEnd.set($event)" placeholder="Date fin" />
            </div>
          </ui-card-content>
          <ui-card-footer>
            <ui-button (click)="showComingSoon()" class="w-full">
              <ng-icon name="lucideBarChart3" class="h-4 w-4" />
              Générer
            </ui-button>
          </ui-card-footer>
        </ui-card>
      </div>
    </div>

    <ui-dialog [open]="dialogOpen()" (close)="dialogOpen.set(false)">
      <ui-dialog-header>
        <ui-dialog-title>Bientôt disponible</ui-dialog-title>
        <ui-dialog-description>Cette fonctionnalité sera disponible dans une prochaine mise à jour. Merci de votre patience.</ui-dialog-description>
      </ui-dialog-header>
      <ui-dialog-footer>
        <ui-button (click)="dialogOpen.set(false)">Fermer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>
  `,
})
export class ReportsComponent {
  readonly dialogOpen = signal(false);
  readonly activityStart = signal('');
  readonly activityEnd = signal('');
  readonly financialStart = signal('');
  readonly financialEnd = signal('');

  showComingSoon(): void {
    this.dialogOpen.set(true);
  }
}
