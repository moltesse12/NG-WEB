import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  template: `
    <div class="auth-shell">
      <div class="auth-card">
        <div class="auth-brand">
          <img src="assets/logo/ng-stars-logo.png" alt="NG-STARs" class="auth-logo" />
          <span class="auth-brand-name">NG-Fields</span>
        </div>
        <router-outlet />
      </div>
      <p class="auth-footer">© 2026 NG-STARs — Digitalisation des interventions terrain</p>
    </div>
  `,
  styles: [`
    .auth-shell {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: linear-gradient(160deg, var(--color-spaceblue-dark) 0%, var(--color-spaceblue) 100%);
      padding: 24px;
    }

    .auth-card {
      width: 100%;
      max-width: 420px;
      background: var(--card-bg);
      border-radius: 16px;
      padding: 40px 32px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    }

    .auth-brand {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      margin-bottom: 28px;
    }

    .auth-logo {
      height: 48px;
      width: auto;
    }

    .auth-brand-name {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }

    .auth-footer {
      margin-top: 24px;
      font-size: 0.8rem;
      color: var(--color-light);
      opacity: 0.7;
    }
  `]
})
export class AuthLayoutComponent {}
