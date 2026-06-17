import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLogIn } from '@ng-icons/lucide';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { take } from 'rxjs';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { AuthLayoutComponent } from '../../layouts/auth-layout.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, RouterLink, NgIcon, ButtonComponent, AuthLayoutComponent],
  viewProviders: [provideIcons({ lucideLogIn })],
  template: `
    <app-auth-layout>
      <div class="flex h-full flex-col">
        <!-- Top bar -->
        <div class="px-4 py-4 sm:px-10 sm:py-5">
          <div class="w-full whitespace-nowrap text-right text-sm text-muted-foreground">
            Pas encore de compte&nbsp;?
            <a routerLink="/register" class="text-foreground font-medium hover:underline"
              >Créer un compte</a
            >
          </div>
        </div>

        <!-- Scrollable center -->
        <div class="flex-1 overflow-y-auto px-4 sm:px-10">
          <div class="mx-auto flex min-h-full w-full flex-col justify-center sm:w-[350px]">
            <div class="space-y-2 text-center">
              <h1 class="font-medium text-3xl">Connectez-vous</h1>
              <p class="text-muted-foreground text-sm">
                Connectez-vous avec votre compte Keycloak pour accéder à l'application.
              </p>
            </div>

            <ui-button variant="primary" size="lg" class="w-full mt-6" (click)="login()">
              <ng-icon name="lucideLogIn" />
              Se connecter avec Keycloak
            </ui-button>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="px-4 py-4 sm:px-10 sm:py-5">
          <div class="text-sm text-muted-foreground">
            &copy; 2025 NG‑Fields. Tous droits réservés.
          </div>
        </div>
      </div>
    </app-auth-layout>
  `,
})
export class SignInComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly oidc = inject(OidcSecurityService);
  private readonly authService = inject(AuthService);

  ngOnInit(): void {
    this.oidc
      .checkAuth()
      .pipe(take(1))
      .subscribe(({ isAuthenticated }) => {
        if (isAuthenticated) {
          this.router.navigate(['/dashboard']);
        }
      });
  }

  login(): void {
    this.authService.login();
  }
}
