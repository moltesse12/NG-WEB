import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideWrench } from '@ng-icons/lucide';
import { SeparatorComponent } from '../components/ui/separator/separator.component';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [CommonModule, NgIcon, SeparatorComponent],
  viewProviders: [provideIcons({ lucideWrench })],
  template: `
    <main>
      <div class="grid h-dvh justify-center p-2 lg:grid-cols-2">
        <!-- Hero panel -->
        <div class="relative order-2 hidden h-full rounded-3xl bg-primary lg:flex">
          <div class="absolute top-10 space-y-1 px-10 text-primary-foreground">
            <ng-icon name="lucideWrench" class="size-10" />
            <h1 class="font-medium text-2xl">NG‑Fields</h1>
            <p class="text-sm">Gestion d'interventions terrain</p>
          </div>

          <div class="absolute bottom-10 flex w-full justify-between px-10">
            <div class="flex-1 space-y-1 text-primary-foreground">
              <h2 class="font-medium">Prêt à démarrer ?</h2>
              <p class="text-sm">Clonez le dépôt, installez les dépendances, et votre tableau de bord est en ligne en quelques minutes.</p>
            </div>
            <ui-separator orientation="vertical" class="mx-3 h-auto!" />
            <div class="flex-1 space-y-1 text-primary-foreground">
              <h2 class="font-medium">Besoin d'aide ?</h2>
              <p class="text-sm">Consultez la documentation ou ouvrez un ticket sur GitHub, la communauté est là pour vous aider.</p>
            </div>
          </div>
        </div>

        <!-- Right content -->
        <div class="relative order-1 flex h-full">
          <ng-content />
        </div>
      </div>
    </main>
  `,
})
export class AuthLayoutComponent {}
