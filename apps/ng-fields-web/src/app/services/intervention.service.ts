import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { API_BASE_URL } from '../utils/constants';

export interface InterventionStats {
  total: number;
  byStatus: Record<string, number>;
  today: number;
  byCurrentTechnician: number;
}

export interface InterventionSummary {
  id: string;
  client: string;
  type: string;
  technician: string;
  status: string;
  date: string;
}

export interface InterventionPage {
  content: InterventionSummary[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface InterventionResponse {
  id: string;
  localId?: string;
  date: string;
  status: string;
  type?: string;
  technicianId?: string;
  technicianName?: string;
  clientId: string;
  departureTime?: string;
  arrivalTime?: string;
  interventionStartTime?: string;
  interventionEndTime?: string;
  returnTime?: string;
  durationMinutes?: number;
  problemDesc?: string;
  openProjectTicketId?: string;
  diagnosis?: string;
  workDone?: string;
  equipmentType?: string;
  equipmentBrand?: string;
  equipmentModel?: string;
  equipmentSerial?: string;
  equipmentLocation?: string;
  gpsLatitude?: number;
  gpsLongitude?: number;
  clientName?: string;
  clientAddress?: string;
  clientCity?: string;
  clientPostalCode?: string;
  clientCountry?: string;
  clientActivityArea?: string;
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInterventionRequest {
  localId?: string;
  date: string;
  type?: string;
  technicianId?: string;
  clientId: string;
  departureTime?: string;
  arrivalTime?: string;
  interventionStartTime?: string;
  interventionEndTime?: string;
  returnTime?: string;
  durationMinutes?: number;
  problemDesc?: string;
  openProjectTicketId?: string;
  diagnosis?: string;
  workDone?: string;
  equipmentType?: string;
  equipmentBrand?: string;
  equipmentModel?: string;
  equipmentSerial?: string;
  equipmentLocation?: string;
  gpsLatitude?: number;
  gpsLongitude?: number;
}

export interface UpdateInterventionRequest {
  date?: string;
  type?: string;
  technicianId?: string;
  clientId?: string;
  departureTime?: string;
  arrivalTime?: string;
  interventionStartTime?: string;
  interventionEndTime?: string;
  returnTime?: string;
  durationMinutes?: number;
  problemDesc?: string;
  openProjectTicketId?: string;
  diagnosis?: string;
  workDone?: string;
  equipmentType?: string;
  equipmentBrand?: string;
  equipmentModel?: string;
  equipmentSerial?: string;
  equipmentLocation?: string;
  gpsLatitude?: number;
  gpsLongitude?: number;
  status?: string;
}

export interface InterventionItemRequest {
  designation: string;
  quantity: number;
  unitPrice: number;
  vatRate: number;
}

export interface InterventionItemResponse {
  id: string;
  designation: string;
  quantity: number;
  unitPrice: number;
  vatRate: number;
  totalHt: number;
  totalTtc: number;
}

export interface PhotoResponse {
  id: string;
  fileName: string;
  filePath: string;
  type: 'BEFORE' | 'AFTER';
  latitude?: number;
  longitude?: number;
  takenAt: string;
}

export interface SignatureRequest {
  signerName: string;
  signerRole: 'CLIENT' | 'TECHNICIAN' | 'MANAGER';
  dataUrl: string;
}

export interface SignatureResponse {
  id: string;
  signerName: string;
  signerRole: string;
  signedAt: string;
}

@Injectable({ providedIn: 'root' })
export class InterventionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/api/interventions`;

  getStats(): Observable<InterventionStats> {
    return this.http.get<InterventionStats>(`${this.baseUrl}/stats`).pipe(
      catchError(err => { console.error('[InterventionService] getStats', err); return of({ total: 0, byStatus: {}, today: 0, byCurrentTechnician: 0 }); })
    );
  }

  getAll(params?: { page?: number; size?: number; search?: string; status?: string; startDate?: string; endDate?: string }): Observable<InterventionPage> {
    let httpParams = new HttpParams();
    if (params) {
      if (params.page != null) httpParams = httpParams.set('page', params.page);
      if (params.size != null) httpParams = httpParams.set('size', params.size);
      if (params.search) httpParams = httpParams.set('search', params.search);
      if (params.status) httpParams = httpParams.set('status', params.status);
      if (params.startDate) httpParams = httpParams.set('startDate', params.startDate);
      if (params.endDate) httpParams = httpParams.set('endDate', params.endDate);
    }
    return this.http.get<InterventionPage>(this.baseUrl, { params: httpParams }).pipe(
      catchError(err => { console.error('[InterventionService] getAll', err); return of({ content: [], totalElements: 0, totalPages: 0, number: 0, size: 20 }); })
    );
  }

  getById(id: string): Observable<InterventionResponse> {
    return this.http.get<InterventionResponse>(`${this.baseUrl}/${id}`).pipe(
      catchError(err => { console.error('[InterventionService] getById', err); return of({} as InterventionResponse); })
    );
  }

  create(req: CreateInterventionRequest): Observable<InterventionResponse> {
    return this.http.post<InterventionResponse>(this.baseUrl, req).pipe(
      catchError(err => { console.error('[InterventionService] create', err); return of({} as InterventionResponse); })
    );
  }

  update(id: string, req: UpdateInterventionRequest): Observable<InterventionResponse> {
    return this.http.put<InterventionResponse>(`${this.baseUrl}/${id}`, req).pipe(
      catchError(err => { console.error('[InterventionService] update', err); return of({} as InterventionResponse); })
    );
  }

  getByClient(clientId: string): Observable<InterventionResponse[]> {
    return this.http.get<InterventionResponse[]>(`${this.baseUrl}/client/${clientId}`).pipe(
      catchError(err => { console.error('[InterventionService] getByClient', err); return of([]); })
    );
  }

  getItems(interventionId: string): Observable<InterventionItemResponse[]> {
    return this.http.get<InterventionItemResponse[]>(`${this.baseUrl}/${interventionId}/items`).pipe(
      catchError(err => { console.error('[InterventionService] getItems', err); return of([]); })
    );
  }

  addItem(interventionId: string, req: InterventionItemRequest): Observable<InterventionItemResponse> {
    return this.http.post<InterventionItemResponse>(`${this.baseUrl}/${interventionId}/items`, req).pipe(
      catchError(err => { console.error('[InterventionService] addItem', err); return of({} as InterventionItemResponse); })
    );
  }

  updateItem(interventionId: string, itemId: string, req: InterventionItemRequest): Observable<InterventionItemResponse> {
    return this.http.put<InterventionItemResponse>(`${this.baseUrl}/${interventionId}/items/${itemId}`, req).pipe(
      catchError(err => { console.error('[InterventionService] updateItem', err); return of({} as InterventionItemResponse); })
    );
  }

  deleteItem(interventionId: string, itemId: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${interventionId}/items/${itemId}`).pipe(
      catchError(err => { console.error('[InterventionService] deleteItem', err); return of(void 0); })
    );
  }

  getPhotos(interventionId: string): Observable<PhotoResponse[]> {
    return this.http.get<PhotoResponse[]>(`${this.baseUrl}/${interventionId}/photos`).pipe(
      catchError(err => { console.error('[InterventionService] getPhotos', err); return of([]); })
    );
  }

  uploadPhoto(interventionId: string, file: File, type: 'BEFORE' | 'AFTER', lat?: number, lng?: number): Observable<PhotoResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    if (lat != null) formData.append('latitude', lat.toString());
    if (lng != null) formData.append('longitude', lng.toString());
    return this.http.post<PhotoResponse>(`${this.baseUrl}/${interventionId}/photos`, formData).pipe(
      catchError(err => { console.error('[InterventionService] uploadPhoto', err); return of({} as PhotoResponse); })
    );
  }

  deletePhoto(interventionId: string, photoId: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${interventionId}/photos/${photoId}`).pipe(
      catchError(err => { console.error('[InterventionService] deletePhoto', err); return of(void 0); })
    );
  }

  signClient(interventionId: string, req: SignatureRequest): Observable<SignatureResponse> {
    return this.http.post<SignatureResponse>(`${this.baseUrl}/${interventionId}/signatures/client`, req).pipe(
      catchError(err => { console.error('[InterventionService] signClient', err); return of({} as SignatureResponse); })
    );
  }

  signTechnician(interventionId: string, req: SignatureRequest): Observable<SignatureResponse> {
    return this.http.post<SignatureResponse>(`${this.baseUrl}/${interventionId}/signatures/technician`, req).pipe(
      catchError(err => { console.error('[InterventionService] signTechnician', err); return of({} as SignatureResponse); })
    );
  }

  signManager(interventionId: string, req: SignatureRequest): Observable<SignatureResponse> {
    return this.http.post<SignatureResponse>(`${this.baseUrl}/${interventionId}/signatures/manager`, req).pipe(
      catchError(err => { console.error('[InterventionService] signManager', err); return of({} as SignatureResponse); })
    );
  }

  downloadPdf(interventionId: string): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/${interventionId}/pdf`, { responseType: 'blob' }).pipe(
      catchError(err => { console.error('[InterventionService] downloadPdf', err); return of(new Blob()); })
    );
  }
}
