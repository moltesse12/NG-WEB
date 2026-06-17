export interface InterventionItem {
  id?: string;
  designation: string;
  quantity: number;
  unitPrice: number;
  vatRate: number;
}

export interface Photo {
  id?: string;
  fileName: string;
  filePath: string;
  type: 'BEFORE' | 'AFTER';
  latitude?: number;
  longitude?: number;
  takenAt?: string;
}

export interface SignatureData {
  id?: string;
  signerName: string;
  signerRole: 'CLIENT' | 'TECHNICIAN' | 'MANAGER';
  dataUrl: string;
  signedAt?: string;
}
