export interface ClientRequest {
  companyName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  activityArea?: string;
  notes?: string;
  status?: 'ACTIVE' | 'INACTIVE';
}

export interface ClientResponse {
  id: string;
  companyName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  activityArea?: string;
  notes?: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
}
