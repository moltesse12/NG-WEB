import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideDynamicIcon,
  LucideLayoutDashboard,
  LucideWrench,
  LucideUsers,
  LucideUserCog,
  LucideCalendarDays,
  LucideBell,
  LucideChevronLeft,
  LucideChevronRight,
  type LucideIcon
} from '@lucide/angular';
import { AuthService } from '../../../core/auth/auth.service';

interface NavItem {
  label: string;
  route: string;
  icon: LucideIcon;
  roles?: string[];
}

@Component({
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    LucideDynamicIcon,
    LucideChevronLeft,
    LucideChevronRight
  ],
  template: `
    <aside class="sidebar" [class.collapsed]="collapsed()">
      <div class="sidebar-top">
        <img src="assets/logo/ng-stars-icon.png" alt="NG-STARs" class="sidebar-logo" />
        @if (!collapsed()) {
          <span class="sidebar-title">NG-Fields</span>
        }
      </div>

      <nav class="sidebar-nav">
        @for (item of visibleItems; track item.route) {
          <a
            [routerLink]="item.route"
            routerLinkActive="active"
            class="nav-item"
            [title]="collapsed() ? item.label : ''"
          >
            <svg [lucideIcon]="item.icon" [size]="20"></svg>
            @if (!collapsed()) {
              <span>{{ item.label }}</span>
            }
          </a>
        }
      </nav>

      <button class="collapse-toggle" (click)="toggle()">
        @if (collapsed()) {
          <svg lucideChevronRight [size]="18"></svg>
        } @else {
          <svg lucideChevronLeft [size]="18"></svg>
        }
      </button>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: var(--sidebar-width);
      height: 100vh;
      display: flex;
      flex-direction: column;
      background: var(--color-spaceblue-dark);
      border-right: 1px solid var(--border-color);
      transition: width var(--transition-speed) ease;
      position: relative;
      flex-shrink: 0;
    }

    .sidebar.collapsed {
      width: var(--sidebar-collapsed-width);
    }

    .sidebar-top {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .sidebar-logo {
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    }

    .sidebar-title {
      color: white;
      font-weight: 700;
      font-size: 1.1rem;
      white-space: nowrap;
    }

    .sidebar-nav {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 16px 8px;
      overflow-y: auto;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      font-size: 0.9rem;
      white-space: nowrap;
      overflow: hidden;
    }

    .nav-item:hover {
      background: rgba(255, 255, 255, 0.08);
      color: white;
    }

    .nav-item.active {
      background: var(--color-auroraglow);
      color: var(--color-dark);
      font-weight: 600;
    }

    .collapse-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      border: none;
      background: transparent;
      color: rgba(255, 255, 255, 0.6);
      cursor: pointer;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .collapse-toggle:hover {
      color: white;
      background: rgba(255, 255, 255, 0.06);
    }
  `]
})
export class SidebarComponent {
  private authService = inject(AuthService);

  collapsed = signal(false);

  private allItems: NavItem[] = [
    { label: 'Tableau de bord', icon: LucideLayoutDashboard, route: '/dashboard' },
    { label: 'Interventions', icon: LucideWrench, route: '/interventions' },
    { label: 'Clients', icon: LucideUsers, route: '/clients' },
    { label: 'Utilisateurs', icon: LucideUserCog, route: '/users', roles: ['ADMIN'] },
    { label: 'Planning', icon: LucideCalendarDays, route: '/planning' },
    { label: 'Notifications', icon: LucideBell, route: '/notifications' }
  ];

  get visibleItems(): NavItem[] {
    return this.allItems.filter(item => {
      if (!item.roles) return true;
      return this.authService.hasAnyRole(item.roles);
    });
  }

  toggle(): void {
    this.collapsed.set(!this.collapsed());
  }
}
