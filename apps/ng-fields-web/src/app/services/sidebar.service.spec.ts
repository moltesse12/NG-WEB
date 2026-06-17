import { TestBed } from '@angular/core/testing';
import { SidebarService } from './sidebar.service';

describe('SidebarService', () => {
  let service: SidebarService;

  beforeEach(() => {
    service = TestBed.inject(SidebarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start not collapsed', () => {
    expect(service.collapsed()).toBe(false);
  });

  it('should toggle collapsed state', () => {
    service.toggle();
    expect(service.collapsed()).toBe(true);
    service.toggle();
    expect(service.collapsed()).toBe(false);
  });

  it('should set collapsed state', () => {
    service.setCollapsed(true);
    expect(service.collapsed()).toBe(true);
    service.setCollapsed(false);
    expect(service.collapsed()).toBe(false);
  });
});
