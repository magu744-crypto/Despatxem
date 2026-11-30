export type TransportMode = 'maritime' | 'air' | 'road' | 'rail';

export type CustomsCircuit = 'verd' | 'taronja' | 'vermell' | 'pendent';

export type ShipmentStatus = 
  | 'en_transit'
  | 'arribat_terminal'
  | 'pendent_dua'
  | 'circuit_taronja'
  | 'circuit_vermell'
  | 'circuit_verd'
  | 'despatxat_llevant'
  | 'lliurat';

export type Incoterm = 'EXW' | 'FCA' | 'FOB' | 'CPT' | 'CIP' | 'DAP' | 'DPU' | 'DDP' | 'CIF' | 'CFR';

export interface CustomsDocument {
  id: string;
  name: string;
  type: 'DUA' | 'BL' | 'COMMERCIAL_INVOICE' | 'PACKING_LIST' | 'EUR1' | 'MODEL_031' | 'SOIVRE' | 'FITOSANITARI';
  filename: string;
  size: string;
  uploadedAt: string;
  status: 'validat' | 'pendent' | 'requerit';
  referenceCode?: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
  location: string;
  type: 'logistics' | 'customs' | 'document' | 'delivery';
}

export interface DutiesBreakdown {
  cifValue: number;
  dutyRatePercent: number;
  dutyAmount: number;
  vatRatePercent: number;
  vatAmount: number;
  customsFee: number;
  thcTerminalFee: number;
  totalPayable: number;
  model031Reference: string;
  paid: boolean;
}

export interface CustomsShipment {
  id: string;
  trackingNumber: string;
  clientRef: string;
  duaNumber: string;
  operationType: 'Importació' | 'Exportació' | 'Trànsit Comunitari T1';
  origin: {
    country: string;
    city: string;
    code: string;
    facility: string;
  };
  destination: {
    country: string;
    city: string;
    code: string;
    facility: string;
  };
  mode: TransportMode;
  incoterm: Incoterm;
  vesselOrFlight: string;
  containerOrBillNumber: string;
  taricCode: string;
  taricDescription: string;
  packagesCount: number;
  grossWeightKg: number;
  volumeCbm: number;
  status: ShipmentStatus;
  circuit: CustomsCircuit;
  circuitReason?: string;
  assignedAgent: {
    name: string;
    license: string;
    email: string;
    phone: string;
  };
  eta: string;
  clearanceDate?: string;
  predictiveAnalysis: {
    riskLevel: 'Molt Baix' | 'Baix' | 'Moderat' | 'Elevat';
    predictedChannel: 'Canal Verd (96%)' | 'Canal Verd (91%)' | 'Canal Taronja (Revisió)' | 'Canal Vermell';
    complianceScore: number; // e.g. 98%
    checkedRules: Array<{ rule: string; passed: boolean; note: string }>;
    estimatedClearanceTimeMin: number;
    potentialDemurrageRisk: 'Nul' | 'Baix' | 'Mitjà';
  };
  timeline: TimelineEvent[];
  documents: CustomsDocument[];
  duties: DutiesBreakdown;
}

export interface CustomsServiceItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  popular?: boolean;
  price: number;
  unit: string;
  turnaroundTime: string;
  description: string;
  features: string[];
  category: 'despatx' | 'certificats' | 'multimodal' | 'consultoria';
}

export interface TariffCalculationResult {
  declaredValueEur: number;
  freightEstimatedEur: number;
  insuranceEstimatedEur: number;
  cifBase: number;
  dutyPercent: number;
  dutyAmount: number;
  vatBase: number;
  vatPercent: number;
  vatAmount: number;
  duaFee: number;
  thcFee: number;
  totalCustomsAndLogisticsEur: number;
  transitDaysEst: number;
}

export interface RouteRate {
  id: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  mode: TransportMode;
  transitTime: string;
  price20ft?: number;
  price40ft?: number;
  pricePerKg?: number;
  bunkerSurcharge: number;
  congestionStatus: 'Baixa (Fluida)' | 'Normal (<12h)' | 'Alta (24-48h)';
  frequency: string;
  carrier: string;
}
