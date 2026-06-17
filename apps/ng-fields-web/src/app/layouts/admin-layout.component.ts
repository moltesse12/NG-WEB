import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideWrench,
  lucideLayoutDashboard,
  lucideUsers,
  lucideClipboardList,
  lucideCalendarDays,
  lucideFileText,
  lucideBarChart3,
  lucideBell,
  lucideSettings,
  lucideUserCircle,
  lucideShield,
  lucideChevronLeft,
  lucideChevronRight,
  lucideMenu,
  lucideSun,
  lucideMoon,
  lucideLogOut,
  lucideChevronDown,
} from '@ng-icons/lucide';
import { toSignal } from '@angular/core/rxjs-interop';
import { SidebarService } from '../services/sidebar.service';
import { ThemeService } from '../services/theme.service';
import { AuthService } from '../services/auth.service';

interface NavItem {
  icon?: string;
  label?: string;
  route?: string;
  separator?: boolean;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink, RouterLinkActive, RouterOutlet, NgIcon],
  viewProviders: [
    provideIcons({
      lucideWrench,
      lucideLayoutDashboard,
      lucideUsers,
      lucideClipboardList,
      lucideCalendarDays,
      lucideFileText,
      lucideBarChart3,
      lucideBell,
      lucideSettings,
      lucideUserCircle,
      lucideShield,
      lucideChevronLeft,
      lucideChevronRight,
      lucideMenu,
      lucideSun,
      lucideMoon,
      lucideLogOut,
      lucideChevronDown,
    }),
  ],
  template: `
    @let collapsed = sidebarService.collapsed();
    @let themeMode = themeService.mode();
    @let currentUser = user();

    <div class="min-h-screen bg-background">
      @if (mobileMenuOpen()) {
        <div class="fixed inset-0 bg-black/50 z-20 lg:hidden" (click)="mobileMenuOpen.set(false)"></div>
      }

      <aside
        class="fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 z-30 flex flex-col overflow-hidden lg:translate-x-0"
        [class.w-72]="!collapsed"
        [class.w-16]="collapsed"
        [class.translate-x-0]="mobileMenuOpen()"
        [class.-translate-x-full]="!mobileMenuOpen()"
      >
        <div class="flex items-center h-16 px-4 border-b border-sidebar-border">
          <ng-icon name="lucideWrench" size="24" class="text-sidebar-foreground shrink-0" />
          @if (!collapsed) {
            <span class="ml-3 text-lg font-bold text-sidebar-foreground">NG&#8209;Fields</span>
          }
        </div>

        <nav class="flex-1 py-4 space-y-1 overflow-y-auto">
          @for (item of navItems; track $index) {
            @if (item.separator) {
              <div class="h-px bg-sidebar-border mx-3 my-2"></div>
            } @else if (!item.adminOnly || isAdmin()) {
              <a
                [routerLink]="item.route"
                routerLinkActive="bg-sidebar-accent text-sidebar-accent-foreground"
                [routerLinkActiveOptions]="{ exact: item.route === '/dashboard' }"
                class="flex items-center gap-3 px-3 py-2 mx-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors"
                (click)="mobileMenuOpen.set(false)"
              >
                <ng-icon [name]="item.icon" size="20" class="shrink-0" />
                @if (!collapsed) {
                  <span class="text-sm font-medium whitespace-nowrap">{{ item.label }}</span>
                }
              </a>
            }
          }
        </nav>

        <div class="p-3 border-t border-sidebar-border">
          <button
            (click)="sidebarService.toggle()"
            class="flex items-center justify-center w-full py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors"
          >
            <ng-icon [name]="collapsed ? 'lucideChevronRight' : 'lucideChevronLeft'" size="20" />
            @if (!collapsed) {
              <span class="ml-2 text-sm">R&#233;duire</span>
            }
          </button>
        </div>
      </aside>

      <div
        class="transition-all duration-300 min-h-screen flex flex-col"
        [class.lg:ml-72]="!collapsed"
        [class.lg:ml-16]="collapsed"
      >
        <header class="sticky top-0 z-10 bg-background border-b px-6 py-3 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <button
              (click)="mobileMenuOpen.set(true)"
              class="lg:hidden p-2 rounded-md hover:bg-accent transition-colors"
            >
              <ng-icon name="lucideMenu" size="20" />
            </button>
            @if (pageTitle()) {
              <h1 class="text-lg font-semibold">{{ pageTitle() }}</h1>
            }
          </div>

          <div class="flex items-center gap-2">
            <button
              (click)="themeService.toggle()"
              class="p-2 rounded-md hover:bg-accent transition-colors"
              [attr.aria-label]="themeMode === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'"
            >
              <ng-icon [name]="themeMode === 'dark' ? 'lucideSun' : 'lucideMoon'" size="20" />
            </button>

            <button class="relative p-2 rounded-md hover:bg-accent transition-colors">
              <ng-icon name="lucideBell" size="20" />
              @if (notificationCount() > 0) {
                <span class="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-destructive rounded-full">
                  {{ notificationCount() }}
                </span>
              }
            </button>

            <div class="relative">
              <button
                (click)="userDropdownOpen.update(v => !v)"
                class="flex items-center gap-2 p-1.5 rounded-md hover:bg-accent transition-colors"
              >
                <div class="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                  {{ getUserInitials() }}
                </div>
                @if (currentUser) {
                  <span class="text-sm font-medium hidden sm:block">{{ currentUser.firstName }} {{ currentUser.lastName }}</span>
                  <ng-icon name="lucideChevronDown" size="16" class="hidden sm:block text-muted-foreground" />
                }
              </button>

              @if (userDropdownOpen()) {
                <div class="absolute right-0 mt-2 w-56 bg-popover border rounded-lg shadow-lg z-50 py-1" (click)="userDropdownOpen.set(false)">
                  <div class="px-3 py-2 border-b">
                    <p class="text-sm font-medium">{{ currentUser?.firstName }} {{ currentUser?.lastName }}</p>
                    <p class="text-xs text-muted-foreground">{{ currentUser?.email }}</p>
                  </div>
                  <a routerLink="/profile" class="flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent transition-colors">
                    <ng-icon name="lucideUserCircle" size="16" />
                    Mon profil
                  </a>
                  <button (click)="authService.logout()" class="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-accent transition-colors text-left">
                    <ng-icon name="lucideLogOut" size="16" />
                    D&#233;connexion
                  </button>
                </div>
              }
            </div>
          </div>
        </header>

        <main class="flex-1 p-6">
          <router-outlet />
        </main>

        <footer class="text-muted-foreground text-xs text-center py-4 border-t">
          &copy; 2026 NG&#8209;Fields. Tous droits r&eacute;serv&eacute;s.
        </footer>
      </div>
    </div>
  `,
  styles: `:host { display: contents; }`,
})
export class AdminLayoutComponent {
  protected readonly sidebarService = inject(SidebarService);
  protected readonly themeService = inject(ThemeService);
  protected readonly authService = inject(AuthService);

  protected readonly user = toSignal(this.authService.user$);
  protected readonly isAdmin = computed(() => this.user()?.roles?.includes('ADMIN') ?? false);

  protected readonly mobileMenuOpen = signal(false);
  protected readonly userDropdownOpen = signal(false);
  protected readonly notificationCount = signal(0);
  protected readonly pageTitle = signal('');

  protected readonly navItems: NavItem[] = [
    { icon: 'lucideLayoutDashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'lucideUsers', label: 'Clients', route: '/clients' },
    { icon: 'lucideClipboardList', label: 'Interventions', route: '/interventions' },
    { icon: 'lucideCalendarDays', label: 'Planning', route: '/planning' },
    { icon: 'lucideFileText', label: 'Rapports', route: '/reports' },
    { icon: 'lucideBarChart3', label: 'Statistiques', route: '/stats' },
    { icon: 'lucideBell', label: 'Notifications', route: '/notifications' },
    { separator: true },
    { icon: 'lucideSettings', label: 'Paramètres', route: '/settings' },
    { icon: 'lucideUserCircle', label: 'Profil', route: '/profile' },
    { icon: 'lucideShield', label: 'Admin', route: '/admin/users', adminOnly: true },
  ];

  protected getUserInitials(): string {
    const u = this.user();
    if (!u) return '';
    return ((u.firstName?.[0] ?? '') + (u.lastName?.[0] ?? '')).toUpperCase();
  }
}
