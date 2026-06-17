import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideSun, LucideMoon, LucideLogOut, LucideChevronDown } from '@lucide/angular';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    LucideSun,
    LucideMoon,
    LucideLogOut,
    LucideChevronDown
  ],
  template: `
    <header class="header">
      <div class="header-left"></div>

      <div class="header-right">
        <button class="icon-btn" (click)="toggleTheme()" title="Changer de thème">
          @if (theme() === 'dark') {
            <svg lucideSun [size]="18"></svg>
          } @else {
            <svg lucideMoon [size]="18"></svg>
          }
        </button>

        <div class="user-menu" (click)="menuOpen.set(!menuOpen())">
          <div class="avatar">{{ initials() }}</div>
          <div class="user-info">
            <span class="user-name">{{ profile()?.name ?? '—' }}</span>
            <span class="user-role">{{ primaryRole() }}</span>
          </div>
          <svg lucideChevronDown [size]="16"></svg>

          @if (menuOpen()) {
            <div class="dropdown">
              <button class="dropdown-item" (click)="logout($event)">
                <svg lucideLogOut [size]="16"></svg>
                <span>Se déconnecter</span>
              </button>
            </div>
          }
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border-color);
      flex-shrink: 0;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .icon-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: var(--text-secondary);
      cursor: pointer;
    }

    .icon-btn:hover {
      background: var(--bg-primary);
      color: var(--text-primary);
    }

    .user-menu {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 10px;
      border-radius: 10px;
      cursor: pointer;
      position: relative;
    }

    .user-menu:hover {
      background: var(--bg-primary);
    }

    .avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--color-auroraglow);
      color: var(--color-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.85rem;
      flex-shrink: 0;
    }

    .user-info {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }

    .user-name {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .user-role {
      font-size: 0.7rem;
      color: var(--text-secondary);
      text-transform: capitalize;
    }

    .dropdown {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      min-width: 180px;
      overflow: hidden;
      z-index: 50;
    }

    .dropdown-item {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 10px 14px;
      border: none;
      background: transparent;
      color: var(--text-primary);
      font-size: 0.85rem;
      cursor: pointer;
      text-align: left;
    }

    .dropdown-item:hover {
      background: var(--bg-primary);
    }
  `]
})
export class HeaderComponent {
  private authService = inject(AuthService);

  menuOpen = signal(false);
  theme = signal<'light' | 'dark'>('dark');

  profile = computed(() => this.authService.userProfile);

  initials = computed(() => {
    const name = this.profile()?.name ?? '';
    return name
      .split(' ')
      .map(p => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || '?';
  });

  primaryRole = computed(() => {
    const roles = this.profile()?.roles ?? [];
    if (roles.includes('ADMIN')) return 'Directeur';
    if (roles.includes('MANAGER')) return 'Manager';
    if (roles.includes('TECHNICIAN')) return 'Technicien';
    return 'Utilisateur';
  });

  constructor() {
    const saved = localStorage.getItem('ng-fields-theme') as 'light' | 'dark' | null;
    const initial = saved ?? 'dark';
    this.theme.set(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }

  toggleTheme(): void {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ng-fields-theme', next);
  }

  logout(event: Event): void {
    event.stopPropagation();
    this.menuOpen.set(false);
    this.authService.logout();
  }
}
