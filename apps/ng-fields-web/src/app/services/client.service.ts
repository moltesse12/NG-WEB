import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { API_BASE_URL } from '../utils/constants';
import { ClientRequest, ClientResponse } from '../models/client.model';

export interface ClientPage {
  content: ClientResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class ClientService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/api/clients`;

  getAll(params?: { page?: number; size?: number; search?: string; status?: string }): Observable<ClientPage> {
    let query = new URLSearchParams();
    if (params?.page != null) query.set('page', params.page.toString());
    if (params?.size != null) query.set('size', params.size.toString());
    if (params?.search) query.set('search', params.search);
    if (params?.status) query.set('status', params.status);
    const qs = query.toString();
    return this.http.get<ClientPage>(`${this.baseUrl}${qs ? '?' + qs : ''}`).pipe(
      catchError(err => { console.error('[ClientService] getAll', err); return of({ content: [], totalElements: 0, totalPages: 0, number: 0, size: 20 }); })
    );
  }

  getById(id: string): Observable<ClientResponse> {
    return this.http.get<ClientResponse>(`${this.baseUrl}/${id}`).pipe(
      catchError(err => { console.error('[ClientService] getById', err); return of({} as ClientResponse); })
    );
  }

  create(req: ClientRequest): Observable<ClientResponse> {
    return this.http.post<ClientResponse>(this.baseUrl, req).pipe(
      catchError(err => { console.error('[ClientService] create', err); return of({} as ClientResponse); })
    );
  }

  update(id: string, req: ClientRequest): Observable<ClientResponse> {
    return this.http.put<ClientResponse>(`${this.baseUrl}/${id}`, req).pipe(
      catchError(err => { console.error('[ClientService] update', err); return of({} as ClientResponse); })
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      catchError(err => { console.error('[ClientService] delete', err); return of(void 0); })
    );
  }

  search(query: string): Observable<ClientResponse[]> {
    return this.http.get<ClientResponse[]>(`${this.baseUrl}/search?q=${encodeURIComponent(query)}`).pipe(
      catchError(err => { console.error('[ClientService] search', err); return of([]); })
    );
  }
}
