import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUserPlus, lucideArrowLeft } from '@ng-icons/lucide';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { LabelComponent } from '../../components/ui/label/label.component';
import { AuthLayoutComponent } from '../../layouts/auth-layout.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterLink,
    NgIcon,
    ButtonComponent,
    InputComponent,
    LabelComponent,
    AuthLayoutComponent,
  ],
  viewProviders: [provideIcons({ lucideUserPlus, lucideArrowLeft })],
  template: `
    <app-auth-layout>
      <div class="flex h-full flex-col">
        <!-- Top bar -->
        <div class="flex justify-end px-4 py-4 sm:px-10 sm:py-5">
          <div class="text-muted-foreground text-sm whitespace-nowrap">
            Déjà un compte&nbsp;?
            <a routerLink="/sign-in" class="text-foreground font-medium hover:underline">Se connecter</a>
          </div>
        </div>

        <!-- Scrollable center -->
        <div class="flex-1 overflow-y-auto px-4 sm:px-10">
          <div class="mx-auto flex min-h-full w-full flex-col justify-center sm:w-[400px]">
            <div class="space-y-2 text-center">
              <h1 class="font-medium text-3xl">Créer un compte</h1>
              <p class="text-muted-foreground text-sm">Remplissez le formulaire pour créer votre compte NG‑Fields.</p>
            </div>

            @if (errorMessage()) {
              <div class="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {{ errorMessage() }}
              </div>
            }
            @if (successMessage()) {
              <div class="rounded-md bg-green-50 p-3 text-sm text-green-600">
                {{ successMessage() }}
              </div>
            }

            <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-4 mt-6">
              <div class="space-y-2">
                <ui-label for="username">Nom d'utilisateur</ui-label>
                <ui-input id="username" type="text" placeholder="Votre nom d'utilisateur" formControlName="username" />
                @if (registerForm.get('username')?.invalid && registerForm.get('username')?.touched) {
                  <p class="text-sm text-destructive">Ce champ est requis</p>
                }
              </div>

              <div class="space-y-2">
                <ui-label for="email">Email</ui-label>
                <ui-input id="email" type="email" placeholder="vous@exemple.fr" formControlName="email" />
                @if (registerForm.get('email')?.invalid && registerForm.get('email')?.touched) {
                  <p class="text-sm text-destructive">Email invalide</p>
                }
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-2">
                  <ui-label for="firstName">Prénom</ui-label>
                  <ui-input id="firstName" type="text" placeholder="Prénom" formControlName="firstName" />
                  @if (registerForm.get('firstName')?.invalid && registerForm.get('firstName')?.touched) {
                    <p class="text-sm text-destructive">Requis</p>
                  }
                </div>
                <div class="space-y-2">
                  <ui-label for="lastName">Nom</ui-label>
                  <ui-input id="lastName" type="text" placeholder="Nom" formControlName="lastName" />
                  @if (registerForm.get('lastName')?.invalid && registerForm.get('lastName')?.touched) {
                    <p class="text-sm text-destructive">Requis</p>
                  }
                </div>
              </div>

              <div class="space-y-2">
                <ui-label for="password">Mot de passe</ui-label>
                <ui-input id="password" type="password" placeholder="Minimum 6 caractères" formControlName="password" />
                @if (registerForm.get('password')?.invalid && registerForm.get('password')?.touched) {
                  <p class="text-sm text-destructive">Minimum 6 caractères</p>
                }
              </div>

              <div class="space-y-2">
                <ui-label for="confirmPassword">Confirmer le mot de passe</ui-label>
                <ui-input id="confirmPassword" type="password" placeholder="Répétez le mot de passe" formControlName="confirmPassword" />
                @if (registerForm.errors?.['mismatch'] && registerForm.get('confirmPassword')?.touched) {
                  <p class="text-sm text-destructive">Les mots de passe ne correspondent pas</p>
                }
              </div>

              <ui-button type="submit" variant="primary" size="lg" class="w-full" [disabled]="registerForm.invalid || isLoading()">
                @if (isLoading()) {
                  Création en cours...
                } @else {
                  <ng-icon name="lucideUserPlus" class="mr-2 h-5 w-5" />
                  Créer mon compte
                }
              </ui-button>
            </form>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="px-4 py-4 sm:px-10 sm:py-5">
          <div class="text-sm text-muted-foreground">&copy; 2025 NG‑Fields. Tous droits réservés.</div>
        </div>
      </div>
    </app-auth-layout>
  `,
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  registerForm = this.fb.nonNullable.group(
    {
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: this.passwordMatchValidator },
  );

  private passwordMatchValidator(group: { get: (key: string) => any }): { mismatch: boolean } | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password && confirmPassword && password !== confirmPassword ? { mismatch: true } : null;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const { username, email, firstName, lastName, password } = this.registerForm.getRawValue();

    this.authService.register({ username, email, firstName, lastName, password }).subscribe({
      next: () => {
        this.successMessage.set('Compte créé avec succès. Vous allez être redirigé.');
        setTimeout(() => this.router.navigate(['/sign-in']), 1500);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Une erreur est survenue lors de la création du compte.');
        this.isLoading.set(false);
      },
      complete: () => this.isLoading.set(false),
    });
  }
}
