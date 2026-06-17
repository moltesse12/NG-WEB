import { Component, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBell, lucideBellRing, lucideCheckCheck } from '@ng-icons/lucide';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { BadgeComponent } from '../../components/ui/badge/badge.component';


interface Notification {
  id: string;
  icon: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIcon, ButtonComponent, BadgeComponent],
  viewProviders: [provideIcons({ lucideBell, lucideBellRing, lucideCheckCheck })],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <h1 class="text-3xl font-bold tracking-tight">Notifications</h1>
          @let count = unreadCount();
          @if (count > 0) {
            <ui-badge variant="destructive">{{ count }}</ui-badge>
          }
        </div>
        <div class="flex items-center gap-2">
          @if (count > 0) {
            <ui-button variant="outline" size="sm" (click)="markAllAsRead()">
              <ng-icon name="lucideCheckCheck" class="h-4 w-4" />
              Marquer tout comme lu
            </ui-button>
          }
        </div>
      </div>

      <div class="flex gap-1 rounded-lg border bg-card p-1 w-fit">
        <ui-button [variant]="filter() === 'all' ? 'default' : 'ghost'" size="sm" (click)="filter.set('all')">Toutes</ui-button>
        <ui-button [variant]="filter() === 'unread' ? 'default' : 'ghost'" size="sm" (click)="filter.set('unread')">
          Non lues
          @if (count > 0) {
            <span class="ml-1">({{ count }})</span>
          }
        </ui-button>
      </div>

      @let items = filteredNotifications();
      @if (items.length === 0) {
        <div class="flex flex-col items-center justify-center py-16 text-center">
          <ng-icon name="lucideBell" class="h-16 w-16 text-muted-foreground/40 mb-4" />
          <p class="text-lg font-medium text-muted-foreground">Aucune notification</p>
          <p class="text-sm text-muted-foreground/60 mt-1">
            @if (filter() === 'unread') {
              Vous avez lu toutes vos notifications.
            } @else {
              Vous n'avez aucune notification pour le moment.
            }
          </p>
        </div>
      } @else {
        <div class="space-y-2">
          @for (notif of items; track notif.id) {
            <div
              class="flex items-start gap-4 rounded-lg border p-4 transition-colors cursor-pointer hover:bg-muted/50"
              [class.bg-muted/30]="!notif.read"
              (click)="markRead(notif.id)"
            >
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                [class]="iconBgClass(notif.type)"
              >
                <ng-icon name="lucideBellRing" class="h-5 w-5" [class]="iconColorClass(notif.type)" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <p class="text-sm font-medium" [class.font-semibold]="!notif.read">{{ notif.title }}</p>
                  <div class="flex items-center gap-2 shrink-0">
                    @if (!notif.read) {
                      <span class="h-2 w-2 rounded-full bg-primary"></span>
                    }
                    <span class="text-xs text-muted-foreground">{{ notif.timestamp | date:'dd/MM/yyyy HH:mm' }}</span>
                  </div>
                </div>
                <p class="text-sm text-muted-foreground mt-1">{{ notif.message }}</p>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class NotificationsComponent {
  readonly filter = signal<'all' | 'unread'>('all');

  readonly notifications = signal<Notification[]>([
    { id: '1', icon: 'bell-ring', title: 'Nouvelle intervention', message: 'Une nouvelle intervention a été assignée à Jean Dupont pour le 15/06/2026.', timestamp: new Date(Date.now() - 1000 * 60 * 5), read: false, type: 'info' },
    { id: '2', icon: 'bell-ring', title: 'Intervention terminée', message: 'L\'intervention chez SARL Dupont est marquée comme terminée.', timestamp: new Date(Date.now() - 1000 * 60 * 30), read: false, type: 'success' },
    { id: '3', icon: 'bell-ring', title: 'Rappel', message: 'Vous avez 3 interventions en attente de validation.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), read: true, type: 'warning' },
    { id: '4', icon: 'bell-ring', title: 'Mise à jour', message: 'Le planning de la semaine a été mis à jour.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), read: true, type: 'info' },
    { id: '5', icon: 'bell-ring', title: 'Erreur synchronisation', message: 'Une erreur est survenue lors de la synchronisation des données.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), read: true, type: 'error' },
  ]);

  readonly unreadCount = computed(() => this.notifications().filter(n => !n.read).length);

  readonly filteredNotifications = computed(() => {
    if (this.filter() === 'unread') return this.notifications().filter(n => !n.read);
    return this.notifications();
  });

  markAllAsRead(): void {
    this.notifications.update(list => list.map(n => ({ ...n, read: true })));
  }

  markRead(id: string): void {
    this.notifications.update(list =>
      list.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }

  iconBgClass(type: string): string {
    const map: Record<string, string> = {
      info: 'bg-blue-500/10',
      success: 'bg-green-500/10',
      warning: 'bg-yellow-500/10',
      error: 'bg-red-500/10',
    };
    return map[type] ?? 'bg-primary/10';
  }

  iconColorClass(type: string): string {
    const map: Record<string, string> = {
      info: 'text-blue-500',
      success: 'text-green-500',
      warning: 'text-yellow-500',
      error: 'text-red-500',
    };
    return map[type] ?? 'text-primary';
  }
}
