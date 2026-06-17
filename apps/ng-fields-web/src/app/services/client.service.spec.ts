import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ClientService, ClientPage } from './client.service';
import { ClientResponse } from '../models/client.model';
import { API_BASE_URL } from '../utils/constants';

describe('ClientService', () => {
  let service: ClientService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(ClientService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all clients with pagination', () => {
    const mockPage: ClientPage = {
      content: [
        { id: '1', companyName: 'Client A', email: 'a@test.com', status: 'ACTIVE', createdAt: '2026-01-01', updatedAt: '2026-01-01' },
      ],
      totalElements: 1,
      totalPages: 1,
      number: 0,
      size: 20,
    };

    service.getAll({ page: 0, size: 20 }).subscribe(page => {
      expect(page).toEqual(mockPage);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/clients?page=0&size=20`);
    expect(req.request.method).toBe('GET');
    req.flush(mockPage);
  });

  it('should fetch client by id', () => {
    const mockClient: ClientResponse = {
      id: '1',
      companyName: 'Client A',
      email: 'a@test.com',
      status: 'ACTIVE',
      createdAt: '2026-01-01',
      updatedAt: '2026-01-01',
    };

    service.getById('1').subscribe(client => {
      expect(client).toEqual(mockClient);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/clients/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockClient);
  });

  it('should create a client', () => {
    const mockResponse: ClientResponse = {
      id: '2',
      companyName: 'New Client',
      email: 'new@test.com',
      status: 'ACTIVE',
      createdAt: '2026-06-15',
      updatedAt: '2026-06-15',
    };

    service.create({ companyName: 'New Client', email: 'new@test.com' }).subscribe(client => {
      expect(client).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/clients`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ companyName: 'New Client', email: 'new@test.com' });
    req.flush(mockResponse);
  });

  it('should update a client', () => {
    const mockResponse: ClientResponse = {
      id: '1',
      companyName: 'Updated',
      email: 'updated@test.com',
      status: 'ACTIVE',
      createdAt: '2026-01-01',
      updatedAt: '2026-06-15',
    };

    service.update('1', { companyName: 'Updated', email: 'updated@test.com' }).subscribe(client => {
      expect(client).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/clients/1`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockResponse);
  });

  it('should delete a client', () => {
    service.delete('1').subscribe();

    const req = httpMock.expectOne(`${API_BASE_URL}/api/clients/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should search clients', () => {
    const mockResults: ClientResponse[] = [
      { id: '1', companyName: 'Client A', email: 'a@test.com', status: 'ACTIVE', createdAt: '2026-01-01', updatedAt: '2026-01-01' },
    ];

    service.search('Client').subscribe(results => {
      expect(results).toEqual(mockResults);
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/clients/search?q=Client`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResults);
  });

  it('should handle errors gracefully', () => {
    service.getAll().subscribe(page => {
      expect(page).toEqual({ content: [], totalElements: 0, totalPages: 0, number: 0, size: 20 });
    });

    const req = httpMock.expectOne(`${API_BASE_URL}/api/clients`);
    req.flush('Error', { status: 500, statusText: 'Server Error' });
  });
});
