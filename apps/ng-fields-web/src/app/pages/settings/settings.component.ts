import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSettings, lucideMoon, lucideSun, lucideBell, lucideGlobe, lucideInfo } from '@ng-icons/lucide';
import { ThemeService } from '../../services/theme.service';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent } from '../../components/ui/card/card.component';
import { SelectComponent } from '../../components/ui/select/select.component';
import { SeparatorComponent } from '../../components/ui/separator/separator.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NgIcon, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, SelectComponent, SeparatorComponent],
  viewProviders: [provideIcons({ lucideSettings, lucideMoon, lucideSun, lucideBell, lucideGlobe, lucideInfo })],
  template: `
    <div class="space-y-6">
      <div class="flex items-center gap-2">
        <ng-icon name="lucideSettings" class="h-6 w-6 text-muted-foreground" />
        <h1 class="text-3xl font-bold tracking-tight">Paramètres</h1>
      </div>

      <ui-card>
        <ui-card-header>
          <div class="flex items-center gap-2">
            <ng-icon name="lucideSun" class="h-5 w-5 text-muted-foreground" />
            <ui-card-title>Thème</ui-card-title>
          </div>
          <ui-card-description>Choisissez entre le thème clair et le thème sombre</ui-card-description>
        </ui-card-header>
        <ui-card-content>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium">Mode {{ themeService.mode() === 'light' ? 'clair' : 'sombre' }}</p>
              <p class="text-sm text-muted-foreground">Basculer l'apparence de l'application</p>
            </div>
            <ui-button variant="outline" size="sm" (click)="themeService.toggle()">
              <ng-icon [name]="themeService.mode() === 'light' ? 'lucideMoon' : 'lucideSun'" class="h-4 w-4" />
              {{ themeService.mode() === 'light' ? 'Mode sombre' : 'Mode clair' }}
            </ui-button>
          </div>
        </ui-card-content>
      </ui-card>

      <ui-card>
        <ui-card-header>
          <div class="flex items-center gap-2">
            <ng-icon name="lucideBell" class="h-5 w-5 text-muted-foreground" />
            <ui-card-title>Notifications</ui-card-title>
          </div>
          <ui-card-description>Gérez vos préférences de notifications</ui-card-description>
        </ui-card-header>
        <ui-card-content class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium">Notifications email</p>
              <p class="text-sm text-muted-foreground">Recevoir les notifications par email</p>
            </div>
            <button
              role="switch"
              (click)="emailNotifs.update(v => !v)"
              class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              [class.bg-primary]="emailNotifs()"
              [class.bg-input]="!emailNotifs()"
            >
              <span class="pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform" [class.translate-x-5]="emailNotifs()" [class.translate-x-0]="!emailNotifs()"></span>
            </button>
          </div>
          <ui-separator />
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium">Rappels planning</p>
              <p class="text-sm text-muted-foreground">Recevoir un rappel avant chaque intervention</p>
            </div>
            <button
              role="switch"
              (click)="reminderNotifs.update(v => !v)"
              class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              [class.bg-primary]="reminderNotifs()"
              [class.bg-input]="!reminderNotifs()"
            >
              <span class="pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform" [class.translate-x-5]="reminderNotifs()" [class.translate-x-0]="!reminderNotifs()"></span>
            </button>
          </div>
        </ui-card-content>
      </ui-card>

      <ui-card>
        <ui-card-header>
          <div class="flex items-center gap-2">
            <ng-icon name="lucideGlobe" class="h-5 w-5 text-muted-foreground" />
            <ui-card-title>Langue</ui-card-title>
          </div>
          <ui-card-description>Choisissez la langue de l'interface</ui-card-description>
        </ui-card-header>
        <ui-card-content>
          <ui-select
            [options]="languageOptions"
            [ngModel]="'fr'"
            [disabled]="true"
          />
          <p class="text-xs text-muted-foreground mt-2">D'autres langues seront disponibles prochainement.</p>
        </ui-card-content>
      </ui-card>

      <ui-card>
        <ui-card-header>
          <div class="flex items-center gap-2">
            <ng-icon name="lucideInfo" class="h-5 w-5 text-muted-foreground" />
            <ui-card-title>À propos</ui-card-title>
          </div>
        </ui-card-header>
        <ui-card-content>
          <div class="space-y-1 text-sm">
            <div class="flex justify-between"><span class="text-muted-foreground">Application</span><span>NG-Fields</span></div>
            <div class="flex justify-between"><span class="text-muted-foreground">Version</span><span>0.0.0</span></div>
            <div class="flex justify-between"><span class="text-muted-foreground">Framework</span><span>Angular 21</span></div>
          </div>
        </ui-card-content>
      </ui-card>
    </div>
  `,
})
export class SettingsComponent {
  readonly themeService = inject(ThemeService);
  readonly emailNotifs = signal(true);
  readonly reminderNotifs = signal(true);
  readonly languageOptions = [{ value: 'fr', label: 'Français' }];
}
