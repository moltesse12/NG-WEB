import { badgeVariant, statusLabel, STATUS_LABELS, STATUS_VARIANTS } from './intervention-status';

describe('intervention-status', () => {
  describe('badgeVariant', () => {
    it('should return success for COMPLETED', () => {
      expect(badgeVariant('COMPLETED')).toBe('success');
    });

    it('should return warning for IN_PROGRESS', () => {
      expect(badgeVariant('IN_PROGRESS')).toBe('warning');
    });

    it('should return secondary for PENDING', () => {
      expect(badgeVariant('PENDING')).toBe('secondary');
    });

    it('should return destructive for CANCELLED', () => {
      expect(badgeVariant('CANCELLED')).toBe('destructive');
    });

    it('should return secondary for unknown status', () => {
      expect(badgeVariant('UNKNOWN')).toBe('secondary');
    });
  });

  describe('statusLabel', () => {
    it('should return French label for COMPLETED', () => {
      expect(statusLabel('COMPLETED')).toBe('Terminée');
    });

    it('should return French label for IN_PROGRESS', () => {
      expect(statusLabel('IN_PROGRESS')).toBe('En cours');
    });

    it('should return French label for PENDING', () => {
      expect(statusLabel('PENDING')).toBe('En attente');
    });

    it('should return French label for CANCELLED', () => {
      expect(statusLabel('CANCELLED')).toBe('Annulée');
    });

    it('should return the status itself for unknown', () => {
      expect(statusLabel('UNKNOWN')).toBe('UNKNOWN');
    });
  });

  describe('constants', () => {
    it('should have all status variants defined', () => {
      expect(STATUS_VARIANTS).toEqual({
        COMPLETED: 'success',
        IN_PROGRESS: 'warning',
        PENDING: 'secondary',
        CANCELLED: 'destructive',
      });
    });

    it('should have all status labels defined', () => {
      expect(STATUS_LABELS).toEqual({
        COMPLETED: 'Terminée',
        IN_PROGRESS: 'En cours',
        PENDING: 'En attente',
        CANCELLED: 'Annulée',
      });
    });
  });
});
