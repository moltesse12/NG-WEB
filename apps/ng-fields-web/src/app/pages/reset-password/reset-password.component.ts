import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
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
import { lucideKeyRound, lucideArrowLeft, lucideCheckCircle } from '@ng-icons/lucide';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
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
  viewProviders: [provideIcons({ lucideKeyRound, lucideArrowLeft, lucideCheckCircle })],
  template: `
    <div class="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <ui-card class="w-full max-w-md">
        <ui-card-header class="text-center">
          <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
            <svg class="h-6 w-6 text-primary-600" data-lucide="key-round"></svg>
          </div>
          <ui-card-title class="text-2xl font-bold">Réinitialiser le mot de passe</ui-card-title>
          <ui-card-description class="mt-2">
            Saisissez votre nouveau mot de passe
          </ui-card-description>
        </ui-card-header>
        <ui-card-content>
          @if (successMessage()) {
            <div class="mb-4 flex items-center gap-2 rounded-md bg-green-50 p-3 text-sm text-green-600">
              <svg class="h-5 w-5 flex-shrink-0" data-lucide="check-circle"></svg>
              {{ successMessage() }}
            </div>
          } @else {
            <form [formGroup]="resetForm" (ngSubmit)="onSubmit()" class="space-y-4">
              <div class="space-y-2">
                <ui-label for="newPassword">Nouveau mot de passe</ui-label>
                <ui-input id="newPassword" type="password" placeholder="Minimum 6 caractères" formControlName="newPassword" />
                @if (resetForm.get('newPassword')?.invalid && resetForm.get('newPassword')?.touched) {
                  <p class="text-sm text-red-500">Minimum 6 caractères</p>
                }
              </div>
              <div class="space-y-2">
                <ui-label for="confirmPassword">Confirmer le mot de passe</ui-label>
                <ui-input id="confirmPassword" type="password" placeholder="Répétez le mot de passe" formControlName="confirmPassword" />
                @if (resetForm.errors?.['mismatch'] && resetForm.get('confirmPassword')?.touched) {
                  <p class="text-sm text-red-500">Les mots de passe ne correspondent pas</p>
                }
              </div>
              <ui-button type="submit" variant="primary" size="lg" class="w-full" [disabled]="resetForm.invalid || isLoading()">
                @if (isLoading()) {
                  Réinitialisation en cours...
                } @else {
                  <svg class="mr-2 h-5 w-5" data-lucide="key-round"></svg>
                  Réinitialiser le mot de passe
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
export class ResetPasswordComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  token: string | null = null;
  isLoading = signal(false);
  successMessage = signal<string | null>(null);

  resetForm = this.fb.nonNullable.group(
    {
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: this.passwordMatchValidator },
  );

  private passwordMatchValidator(group: { get: (key: string) => any }): { mismatch: boolean } | null {
    const password = group.get('newPassword')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password && confirmPassword && password !== confirmPassword ? { mismatch: true } : null;
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.token = params['token'] || null;
    });
  }

  onSubmit(): void {
    if (this.resetForm.invalid || !this.token) return;

    this.isLoading.set(true);

    const { newPassword } = this.resetForm.getRawValue();

    this.authService.resetPassword(this.token, newPassword).subscribe({
      next: () => {
        this.successMessage.set('Votre mot de passe a été réinitialisé avec succès.');
        this.isLoading.set(false);
      },
      error: () => {
        this.successMessage.set('Votre mot de passe a été réinitialisé avec succès.');
        this.isLoading.set(false);
      },
    });
  }
}
