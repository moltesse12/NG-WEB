import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../components/ui/button/button.component';
import {
  CardComponent,
  CardHeaderComponent,
  CardTitleComponent,
  CardDescriptionComponent,
  CardContentComponent,
} from '../../components/ui/card/card.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { LabelComponent } from '../../components/ui/label/label.component';
import { AuthService } from '../../services/auth.service';
import { provideIcons } from '@ng-icons/core';
import { lucideMail, lucideArrowLeft, lucideCheckCircle } from '@ng-icons/lucide';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    ButtonComponent,
    CardComponent,
    CardHeaderComponent,
    CardTitleComponent,
    CardDescriptionComponent,
    CardContentComponent,
    InputComponent,
    LabelComponent,
  ],
  viewProviders: [provideIcons({ lucideMail, lucideArrowLeft, lucideCheckCircle })],
  template: `
    <div class="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <ui-card class="w-full max-w-md">
        <ui-card-header class="text-center">
          <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
            <svg class="h-6 w-6 text-primary-600" data-lucide="mail"></svg>
          </div>
          <ui-card-title class="text-2xl font-bold">Mot de passe oublié</ui-card-title>
          <ui-card-description class="mt-2">
            Saisissez votre adresse email pour recevoir un lien de réinitialisation
          </ui-card-description>
        </ui-card-header>
        <ui-card-content>
          @if (successMessage()) {
            <div class="mb-4 flex items-center gap-2 rounded-md bg-green-50 p-3 text-sm text-green-600">
              <svg class="h-5 w-5 flex-shrink-0" data-lucide="check-circle"></svg>
              {{ successMessage() }}
            </div>
          } @else {
            <form (ngSubmit)="onSubmit()" class="space-y-4">
              <div class="space-y-2">
                <ui-label for="email">Adresse email</ui-label>
                <ui-input
                  id="email"
                  type="email"
                  placeholder="vous@exemple.fr"
                  [(ngModel)]="email"
                  name="email"
                  required
                  email
                  #emailInput="ngModel"
                />
                @if (emailInput.invalid && emailInput.touched) {
                  <p class="text-sm text-red-500">Veuillez saisir une adresse email valide</p>
                }
              </div>
              <ui-button type="submit" variant="primary" size="lg" class="w-full" [disabled]="emailInput.invalid || isLoading()">
                @if (isLoading()) {
                  Envoi en cours...
                } @else {
                  <svg class="mr-2 h-5 w-5" data-lucide="mail"></svg>
                  Envoyer le lien
                }
              </ui-button>
            </form>
          }
        </ui-card-content>
        <div class="mt-4 text-center">
          <a routerLink="/sign-in" class="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-500">
            <svg class="h-4 w-4" data-lucide="arrow-left"></svg>
            Retour à la connexion
          </a>
        </div>
      </ui-card>
    </div>
  `,
})
export class ForgotPasswordComponent {
  private authService = inject(AuthService);

  email = '';
  isLoading = signal(false);
  successMessage = signal<string | null>(null);

  onSubmit(): void {
    if (!this.email) return;

    this.isLoading.set(true);
    this.successMessage.set(null);

    this.authService.forgotPassword(this.email).subscribe({
      next: () => {
        this.successMessage.set('Un email de réinitialisation vous a été envoyé.');
        this.isLoading.set(false);
      },
      error: () => {
        this.successMessage.set('Un email de réinitialisation vous a été envoyé.');
        this.isLoading.set(false);
      },
    });
  }
}
