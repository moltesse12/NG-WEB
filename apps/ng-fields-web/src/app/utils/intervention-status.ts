export type InterventionStatus = 'COMPLETED' | 'IN_PROGRESS' | 'PENDING' | 'CANCELLED' | (string & {});
export type BadgeVariant = 'success' | 'warning' | 'secondary' | 'destructive';

export const STATUS_VARIANTS: Record<string, BadgeVariant> = {
  COMPLETED: 'success',
  IN_PROGRESS: 'warning',
  PENDING: 'secondary',
  CANCELLED: 'destructive',
};

export const STATUS_LABELS: Record<string, string> = {
  COMPLETED: 'Terminée',
  IN_PROGRESS: 'En cours',
  PENDING: 'En attente',
  CANCELLED: 'Annulée',
};

export function badgeVariant(status: string): BadgeVariant {
  return STATUS_VARIANTS[status] ?? 'secondary';
}

export function statusLabel(status: string): string {
  return STATUS_LABELS[status] ?? status;
}
