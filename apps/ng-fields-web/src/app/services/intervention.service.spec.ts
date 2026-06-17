import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { InterventionService, InterventionPage, InterventionStats } from './intervention.service';
import { API_BASE_URL } from '../utils/constants';

describe('InterventionService', () => {
  let service: InterventionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(InterventionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch stats', () => {
    const mockStats: InterventionStats = {
      total: 42,
      byStatus: { COMPLETED: 20, IN_PROGRESS: 10, PENDING: 12 },
      today: 3,
      byCurrentTechnician: 5,
    };

    service.getStats().subscribe(stats => {
      expect(stats).toEqual(mockStats);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/interventions/stats`);
    expect(req.request.method).toBe('GET');
    req.flush(mockStats);
  });

  it('should fetch interventions with pagination', () => {
    const mockPage: InterventionPage = {
      content: [
        { id: '1', client: 'Client A', type: 'MAINTENANCE', technician: 'John', status: 'COMPLETED', date: '2026-06-15' },
      ],
      totalElements: 1,
      totalPages: 1,
      number: 0,
      size: 20,
    };

    service.getAll({ page: 0, size: 20 }).subscribe(page => {
      expect(page).toEqual(mockPage);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/interventions?page=0&size=20`);
    expect(req.request.method).toBe('GET');
    req.flush(mockPage);
  });

  it('should fetch intervention by id', () => {
    const mockResponse = {
      id: '1',
      date: '2026-06-15',
      status: 'COMPLETED',
      clientId: 'c1',
      createdAt: '2026-06-15',
      updatedAt: '2026-06-15',
    };

    service.getById('1').subscribe(intervention => {
      expect(intervention).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/interventions/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle stats error gracefully', () => {
    service.getStats().subscribe(stats => {
      expect(stats).toEqual({ total: 0, byStatus: {}, today: 0, byCurrentTechnician: 0 });
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/interventions/stats`);
    req.flush('Error', { status: 500, statusText: 'Server Error' });
  });

  it('should handle getAll error gracefully', () => {
    service.getAll().subscribe(page => {
      expect(page).toEqual({ content: [], totalElements: 0, totalPages: 0, number: 0, size: 20 });
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/interventions`);
    req.flush('Error', { status: 500, statusText: 'Server Error' });
  });
});
