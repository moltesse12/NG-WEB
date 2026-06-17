import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

function createService(): ThemeService {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({});
  return TestBed.inject(ThemeService);
}

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('should be created', () => {
    service = createService();
    expect(service).toBeTruthy();
  });

  it('should start in light mode by default', () => {
    service = createService();
    expect(service.mode()).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('should restore theme from localStorage', () => {
    localStorage.setItem('theme', 'dark');
    service = createService();
    expect(service.mode()).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('should toggle from light to dark', () => {
    service = createService();
    service.toggle();
    expect(service.mode()).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('should toggle from dark to light', () => {
    localStorage.setItem('theme', 'dark');
    service = createService();
    service.toggle();
    expect(service.mode()).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('should persist theme in localStorage', () => {
    service = createService();
    service.toggle();
    expect(localStorage.getItem('theme')).toBe('dark');
    service.toggle();
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
