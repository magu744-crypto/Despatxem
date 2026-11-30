import { Language } from '../context/LanguageContext';
import { CustomsServiceItem, CustomsShipment, RouteRate } from '../types/customs';
import { CUSTOMS_SERVICES, LIVE_ROUTE_RATES, TARIC_DATABASE } from './mockCustomsData';

interface TranslatedServiceFields {
  title: string;
  subtitle: string;
  unit: string;
  turnaroundTime: string;
  description: string;
  features: string[];
}

const SERVICE_TRANSLATIONS: Record<string, Record<'es' | 'en', TranslatedServiceFields>> = {
  'srv-import': {
    es: {
      title: 'Despacho de Importación DUA Estándar',
      subtitle: 'Tramitación telemática integral ante la AEAT con Levante Exprés',
      unit: 'por DUA / partida',
      turnaroundTime: '< 2 horas (Canal Verde)',
      description: 'Gestión completa de la declaración de importación en la Ventanilla Única Aduanera (VUA). Incluye transmisión EDI, cálculo de la deuda aduanera (Modelo 031), declaración de valor DV1 y obtención del documento de Levante.',
      features: [
        'Transmisión telemática inmediata a la Agencia Tributaria',
        'Asignación de Agente de Aduanas Colegiado exclusivo',
        'Revisión documental previa (Factura, B/L, Packing List)',
        'Gestión de garantía aduanera para diferimiento tributario',
        'Descarga inmediata de DUA con CSV oficial',
      ],
    },
    en: {
      title: 'Standard Import Customs Clearance (SAD)',
      subtitle: 'Full electronic filing with AEAT & Express Release',
      unit: 'per SAD / item',
      turnaroundTime: '< 2 hours (Green Channel)',
      description: 'End-to-end management of your import declaration through the Customs Single Window (VUA). Includes EDI transmission, customs debt calculation (Form 031), DV1 valuation declaration, and official release.',
      features: [
        'Immediate electronic filing with the Spanish Tax Agency (AEAT)',
        'Dedicated licensed customs broker assigned to your file',
        'Pre-audit of shipping documents (Invoice, B/L, Packing List)',
        'Customs guarantee management for import VAT deferral',
        'Instant SAD download with official verification code (CSV)',
      ],
    },
  },
  'srv-export': {
    es: {
      title: 'Despacho de Exportación y DAE Comunitario',
      subtitle: 'Apertura de declaración de exportación y emisión de EUR.1 / ATR',
      unit: 'por DUA de exportación',
      turnaroundTime: '< 90 minutos',
      description: 'Emisión del Documento de Acompañamiento de Exportación (DAE) con código MRN. Certificación de justificante fiscal de exportación para la exención de IVA ante Hacienda.',
      features: [
        'Generación del código MRN y cierre de operación en aduana',
        'Justificante oficial de exención de IVA en exportaciones',
        'Asesoramiento en reglas de origen preferencial',
        'Emisión de certificados de origen EUR.1 y declaraciones ATR',
        'Coordinación con consignatarios y transitarios en puerto/aeropuerto',
      ],
    },
    en: {
      title: 'Export Clearance & EU EAD Filing',
      subtitle: 'Export declaration opening & EUR.1 / A.TR issuance',
      unit: 'per export SAD',
      turnaroundTime: '< 90 minutes',
      description: 'Issuance of the Export Accompanying Document (EAD) with MRN code. Official tax export proof certification for VAT exemption before tax authorities.',
      features: [
        'MRN generation and export exit confirmation at customs',
        'Official tax proof for zero-rated VAT on exports',
        'Preferential origin rules advisory',
        'Issuance of EUR.1 movement certificates & A.TR declarations',
        'Direct coordination with shipping agents and forwarders at port',
      ],
    },
  },
  'srv-paracustoms': {
    es: {
      title: 'Gestión de Inspecciones Para-aduaneras Exprés',
      subtitle: 'SOIVRE, Sanidad Exterior, Sanidad Vegetal (Fito) y Animal',
      unit: 'por certificado / expediente',
      turnaroundTime: 'Mismo día hábil',
      description: 'Coordinación y presentación de solicitudes telemáticas y presencia física en el PIF (Puesto de Control Fronterizo) con inspectores oficiales de los ministerios competentes.',
      features: [
        'Tramitación telemática en las plataformas PUM, SIFITO y TRACES',
        'Asistencia física de agente en el PIF durante la toma de muestras',
        'Resolución de incidencias documentales y alegaciones técnicas',
        'Controles de seguridad de juguetes, textil y calzado (SOIVRE)',
        'Emisión de certificados de autorización de entrada en la UE',
      ],
    },
    en: {
      title: 'Express Border Inspection Clearance (BCP)',
      subtitle: 'SOIVRE, Port Health, Phytosanitary & Veterinary Controls',
      unit: 'per certificate / file',
      turnaroundTime: 'Same business day',
      description: 'Electronic filing and physical on-site representation at Border Control Posts (BCP) alongside official government inspectors to prevent port demurrage.',
      features: [
        'Electronic processing via PUM, SIFITO and EU TRACES systems',
        'On-site customs agent attendance during physical sampling',
        'Rapid resolution of documentary holds and technical queries',
        'Product safety controls for toys, textiles & footwear (SOIVRE)',
        'Issuance of official EU border entry clearance certificates',
      ],
    },
  },
  'srv-taric': {
    es: {
      title: 'Auditoría de Clasificación TARIC y Aranceles',
      subtitle: 'Optimización legal de códigos arancelarios y suspensiones fiscales',
      unit: 'por informe técnico',
      turnaroundTime: '24 horas',
      description: 'Análisis exhaustivo de la ficha técnica del producto para determinar el código exacto de 10 dígitos de la Nomenclatura Combinada, evitando sanciones y aprovechando exenciones arancelarias legales.',
      features: [
        'Dictamen técnico de clasificación arancelaria justificado',
        'Detección de contingentes arancelarios y suspensiones de la UE',
        'Tramitación de Información Arancelaria Vinculante (IAV oficial)',
        'Estudio de medidas antidumping y derechos compensatorios',
        'Previsión de la deuda aduanera consolidada antes de importar',
      ],
    },
    en: {
      title: 'TARIC Classification & Duty Audit',
      subtitle: 'Compliant tariff code optimization & duty suspension review',
      unit: 'per technical report',
      turnaroundTime: '24 hours',
      description: 'In-depth review of product technical specs to determine the exact 10-digit Combined Nomenclature code, preventing penalties and unlocking EU tariff suspensions.',
      features: [
        'Legally backed technical tariff classification ruling',
        'Identification of EU tariff quotas and autonomous suspensions',
        'Binding Tariff Information (BTI) official application filing',
        'Anti-dumping & countervailing duty exposure assessment',
        'Full landed customs debt forecast prior to shipping',
      ],
    },
  },
  'srv-adt-warehouse': {
    es: {
      title: 'Depósito Temporal (ADT) y Almacén Aduanero (DAAP)',
      subtitle: 'Diferimiento del pago de aranceles e IVA hasta la venta',
      unit: 'por mes / espacio base',
      turnaroundTime: 'Disponibilidad inmediata',
      description: 'Custodia de mercancías procedentes de terceros países sin necesidad de liquidar arancel ni IVA hasta que salgan al mercado interior o se reexporten.',
      features: [
        'Almacén certificado en el entorno portuario de Barcelona y Valencia',
        'Suspensión indefinida de tributos aduaneros e impuestos especiales',
        'Posibilidad de despachos parciales según tus ventas',
        'Seguridad 24/7 con control de trazabilidad EDI en tiempo real',
        'Condiciones óptimas de climatización para carga sensible',
      ],
    },
    en: {
      title: 'Temporary Storage (TSF) & Bonded Warehouse',
      subtitle: 'Defer customs duties and import VAT until final sale',
      unit: 'per month / base bay',
      turnaroundTime: 'Immediate availability',
      description: 'Bonded storage for non-EU goods with full suspension of import duties and VAT until released into free circulation or re-exported.',
      features: [
        'AEO-certified facilities inside Barcelona & Valencia port zones',
        'Indefinite suspension of customs duties and excise taxes',
        'Flexible partial releases aligned with your sales orders',
        '24/7 security with real-time EDI inventory traceability',
        'Climate-controlled zones for sensitive industrial & pharma cargo',
      ],
    },
  },
  'srv-multimodal': {
    es: {
      title: 'Flete Multimodal Marítimo y Aéreo Integrado',
      subtitle: 'Conexión puerta a puerta con despacho integrado en origen y destino',
      unit: 'honorarios de gestión integral',
      turnaroundTime: 'Cotización inmediata',
      description: 'Contratación de transporte de contenedor completo FCL, grupaje LCL o carga aérea urgente con el despacho de aduanas sincronizado sin demoras.',
      features: [
        'Acuerdos de volumen con las principales navieras (MSC, Maersk, CMA)',
        'Espacio garantizado en servicios marítimos semanales Asia-Europa',
        'Gestión de gastos de terminal (THC) sin costes ocultos',
        'Seguro de mercancías a todo riesgo ICC Clause A opcional',
        'Trazabilidad GPS desde el proveedor hasta tu almacén',
      ],
    },
    en: {
      title: 'Integrated Sea & Air Multimodal Freight',
      subtitle: 'Door-to-door transport with synchronized origin & destination clearance',
      unit: 'all-in management fee',
      turnaroundTime: 'Instant quote',
      description: 'Booking of FCL full containers, LCL consolidation, or priority air freight with fully synchronized customs clearance to eliminate demurrage.',
      features: [
        'Volume contracts with tier-1 carriers (MSC, Maersk, CMA CGM)',
        'Guaranteed weekly space on Asia–Europe maritime loops',
        'Transparent terminal handling charges (THC) with zero hidden fees',
        'Optional all-risk marine cargo insurance (ICC Clause A)',
        'End-to-end GPS visibility from supplier factory to your warehouse',
      ],
    },
  },
};

export function getCustomsServices(lang: Language): CustomsServiceItem[] {
  if (lang === 'ca') return CUSTOMS_SERVICES;
  return CUSTOMS_SERVICES.map((srv) => {
    const tr = SERVICE_TRANSLATIONS[srv.id]?.[lang];
    return tr ? { ...srv, ...tr } : srv;
  });
}

const ROUTE_TRANSLATIONS: Record<string, Record<'es' | 'en', Partial<RouteRate>>> = {
  'rt-1': {
    es: {
      origin: 'Puerto de Shanghái (Yangshan)',
      destination: 'Puerto de Barcelona',
      transitTime: '26 días',
      congestionStatus: 'Baixa (Fluida)',
      frequency: '4 salidas / semana',
    },
    en: {
      origin: 'Port of Shanghai (Yangshan)',
      destination: 'Port of Barcelona',
      transitTime: '26 days',
      frequency: '4 sailings / week',
    },
  },
  'rt-2': {
    es: {
      origin: 'Puerto de Ningbo-Zhoushan',
      destination: 'Puerto de Valencia',
      transitTime: '28 días',
      frequency: '3 salidas / semana',
    },
    en: {
      origin: 'Port of Ningbo-Zhoushan',
      destination: 'Port of Valencia',
      transitTime: '28 days',
      frequency: '3 sailings / week',
    },
  },
  'rt-3': {
    es: {
      origin: 'Puerto de Newark / Nueva York',
      destination: 'Puerto de Barcelona',
      transitTime: '14 días',
      frequency: '2 salidas / semana',
    },
    en: {
      origin: 'Port of Newark / New York',
      destination: 'Port of Barcelona',
      transitTime: '14 days',
      frequency: '2 sailings / week',
    },
  },
  'rt-4': {
    es: {
      origin: 'Aeropuerto de Shenzhen (SZX)',
      destination: 'Aeropuerto Barcelona El Prat',
      transitTime: '3-4 días',
      frequency: 'Diario',
    },
    en: {
      origin: 'Shenzhen Bao\'an Airport (SZX)',
      destination: 'Barcelona El Prat Airport',
      transitTime: '3-4 days',
      frequency: 'Daily',
    },
  },
  'rt-5': {
    es: {
      origin: 'Puerto de Algeciras Bahía',
      destination: 'Puerto de Tánger Med',
      transitTime: '2,5 horas (Ro-Ro)',
      frequency: '8 rotaciones / día',
    },
    en: {
      origin: 'Port of Algeciras Bay',
      destination: 'Port of Tanger Med',
      transitTime: '2.5 hours (Ro-Ro)',
      frequency: '8 sailings / day',
    },
  },
  'rt-6': {
    es: {
      origin: 'Puerto de Róterdam',
      destination: 'Zona Franca de Barcelona',
      transitTime: '36 horas',
      frequency: 'Diario (Camión semirremolque tautliner completo)',
      carrier: 'Línea regular terrestre DESPATXEM',
    },
    en: {
      origin: 'Port of Rotterdam',
      destination: 'Barcelona Free Trade Zone',
      transitTime: '36 hours',
      frequency: 'Daily (Full tautliner truckload)',
      carrier: 'DESPATXEM Scheduled Road Line',
    },
  },
};

export function getLiveRouteRates(lang: Language): RouteRate[] {
  if (lang === 'ca') return LIVE_ROUTE_RATES;
  return LIVE_ROUTE_RATES.map((r) => {
    const tr = ROUTE_TRANSLATIONS[r.id]?.[lang];
    return tr ? { ...r, ...tr } : r;
  });
}

export function localizeCongestionStatus(status: RouteRate['congestionStatus'], lang: Language): string {
  if (lang === 'ca') return status;
  if (status === 'Baixa (Fluida)') return lang === 'es' ? 'Baja (Fluida)' : 'Low (Smooth)';
  if (status === 'Normal (<12h)') return lang === 'es' ? 'Normal (<12h)' : 'Normal (<12h)';
  return lang === 'es' ? 'Alta (24-48h)' : 'High (24-48h)';
}

const TARIC_TRANSLATIONS: Record<string, Record<'es' | 'en', { name: string; category: string; inspectionType?: string }>> = {
  '8471.30.00.00': {
    es: { name: 'Ordenadores portátiles, tabletas y terminales informáticos', category: 'Tecnología e Informática' },
    en: { name: 'Laptops, tablets and portable computing terminals', category: 'Technology & IT' },
  },
  '8517.13.00.00': {
    es: { name: 'Teléfonos inteligentes (Smartphones) para redes celulares', category: 'Tecnología e Informática' },
    en: { name: 'Smartphones for cellular wireless networks', category: 'Technology & IT' },
  },
  '8428.39.90.00': {
    es: { name: 'Maquinaria industrial, transportadores continuos y robótica', category: 'Bienes de Equipo y Maquinaria' },
    en: { name: 'Industrial machinery, continuous conveyors & robotics', category: 'Capital Goods & Machinery' },
  },
  '6109.10.00.10': {
    es: { name: 'Camisetas de algodón para hombre o mujer (género de punto)', category: 'Textil y Moda', inspectionType: 'SOIVRE (Control de Seguridad y Etiquetado)' },
    en: { name: 'Knitted cotton T-shirts for men or women', category: 'Textiles & Apparel', inspectionType: 'SOIVRE (Safety & Labeling Control)' },
  },
  '6403.99.91.00': {
    es: { name: 'Calzado con suela de cuero natural y empeine de piel', category: 'Textil y Calzado', inspectionType: 'SOIVRE (Calzado y Marroquinería)' },
    en: { name: 'Footwear with natural leather soles and uppers', category: 'Footwear & Leather', inspectionType: 'SOIVRE (Footwear Safety Control)' },
  },
  '0802.12.90.00': {
    es: { name: 'Frutos secos y almendras sin cáscara', category: 'Alimentación y Agricultura', inspectionType: 'Sanidad Vegetal / Fitosanitario PIF' },
    en: { name: 'Shelled almonds and dried tree nuts', category: 'Food & Agriculture', inspectionType: 'Plant Health / Phytosanitary BCP' },
  },
  '3004.90.00.00': {
    es: { name: 'Medicamentos y preparados farmacéuticos para terapia humana', category: 'Farmacéutico y Sanitario', inspectionType: 'Sanidad Exterior Farmacia (AEMPS)' },
    en: { name: 'Medicaments and pharmaceutical preparations for human use', category: 'Pharma & Healthcare', inspectionType: 'Foreign Pharma Health Control (AEMPS)' },
  },
  '8708.29.90.00': {
    es: { name: 'Piezas y accesorios de carrocería para vehículos automóviles', category: 'Automoción y Componentes' },
    en: { name: 'Body parts and accessories for motor vehicles', category: 'Automotive & Parts' },
  },
};

export function getTaricDatabase(lang: Language) {
  if (lang === 'ca') return TARIC_DATABASE;
  return TARIC_DATABASE.map((item) => {
    const tr = TARIC_TRANSLATIONS[item.code]?.[lang];
    return tr
      ? {
          ...item,
          name: tr.name,
          category: tr.category,
          inspectionType: tr.inspectionType ?? item.inspectionType,
        }
      : item;
  });
}

const COUNTRY_TRANSLATIONS: Record<string, { ca: string; es: string; en: string }> = {
  Xina: { ca: 'Xina', es: 'China', en: 'China' },
  'Estats Units': { ca: 'Estats Units', es: 'Estados Unidos', en: 'United States' },
  'Regne Unit': { ca: 'Regne Unit', es: 'Reino Unido', en: 'United Kingdom' },
  Turquia: { ca: 'Turquia', es: 'Turquía', en: 'Turkey' },
  Índia: { ca: 'Índia', es: 'India', en: 'India' },
  Vietnam: { ca: 'Vietnam', es: 'Vietnam', en: 'Vietnam' },
  Marroc: { ca: 'Marroc', es: 'Marruecos', en: 'Morocco' },
  Japó: { ca: 'Japó', es: 'Japón', en: 'Japan' },
  'Corea del Sud': { ca: 'Corea del Sud', es: 'Corea del Sur', en: 'South Korea' },
  Suïssa: { ca: 'Suïssa', es: 'Suiza', en: 'Switzerland' },
  Brasil: { ca: 'Brasil', es: 'Brasil', en: 'Brazil' },
  Mèxic: { ca: 'Mèxic', es: 'México', en: 'Mexico' },
  'Emirats Àrabs Units': { ca: 'Emirats Àrabs Units', es: 'Emiratos Árabes Unidos', en: 'United Arab Emirates' },
  'Espanya (UE)': { ca: 'Espanya (UE)', es: 'España (UE)', en: 'Spain (EU)' },
};

export function getCountryLabel(key: string, lang: Language): string {
  return COUNTRY_TRANSLATIONS[key]?.[lang] ?? key;
}

const SHIPMENT_OVERLAYS: Record<string, Record<'es' | 'en', Partial<CustomsShipment>>> = {
  'shp-001': {
    es: {
      taricDescription: 'Unidades automáticas de procesamiento de datos digitales portátiles (ordenadores portátiles)',
      circuitReason: 'Circuit Verde automático concedido por la Ventanilla Única Aduanera (VUA) sin incidencias.',
      eta: '2026-11-04 (Hoy)',
    },
    en: {
      taricDescription: 'Portable automatic digital data processing machines (laptop computers)',
      circuitReason: 'Automatic Green Channel granted by the Spanish Customs Single Window (VUA) with zero issues.',
      eta: '2026-11-04 (Today)',
    },
  },
  'shp-002': {
    es: {
      taricDescription: 'Almendras sin cáscara, frescas o secas de origen California',
      circuitReason: 'Revisión documental requerida por el inspector de Aduanas AEAT. Requerido certificado fitosanitario original con apostilla y declaración adicional de aflatoxinas.',
    },
    en: {
      taricDescription: 'Shelled almonds, fresh or dried, California origin',
      circuitReason: 'Documentary inspection required by AEAT Customs inspector. Original apostilled phytosanitary certificate and aflatoxin addendum requested.',
    },
  },
  'shp-003': {
    es: {
      taricDescription: 'Medicamentos consistentes en productos mezclados o sin mezclar para usos terapéuticos',
      circuitReason: 'Control farmacéutico AEMPS superado previamente con certificado PUM (Permiso Único de Medicamentos). Despacho exprés autorizado.',
      eta: '2026-11-04 (Hoy)',
    },
    en: {
      taricDescription: 'Medicaments consisting of mixed or unmixed products for therapeutic uses',
      circuitReason: 'AEMPS pharmaceutical control pre-cleared with PUM permit. Express customs release authorized.',
      eta: '2026-11-04 (Today)',
    },
  },
  'shp-004': {
    es: {
      taricDescription: 'Aparatos mecánicos y cintas transportadoras para líneas industriales automatizadas',
      circuitReason: 'DUA de Exportación expedido sin incidencias. Certificado EUR.1 de cumplimiento de origen comunitario validado.',
    },
    en: {
      taricDescription: 'Mechanical handling equipment and continuous conveyors for automated industrial lines',
      circuitReason: 'Export SAD issued smoothly. EU preferential origin EUR.1 certificate validated.',
    },
  },
  'shp-005': {
    es: {
      taricDescription: 'Camisetas de algodón para hombre o niño de género de punto',
      circuitReason: 'Asignado Circuito Rojo por aleatoriedad en control de valoración y reconocimiento físico de carga en terminal portuaria.',
      eta: '2026-11-04 (Hoy)',
    },
    en: {
      taricDescription: 'Knitted cotton T-shirts for men or boys',
      circuitReason: 'Red Channel assigned for random customs valuation check and physical cargo examination at port terminal.',
      eta: '2026-11-04 (Today)',
    },
  },
};

export function localizeShipment(shipment: CustomsShipment, lang: Language): CustomsShipment {
  if (lang === 'ca') return shipment;
  const ov = SHIPMENT_OVERLAYS[shipment.id]?.[lang];
  return {
    ...shipment,
    origin: {
      ...shipment.origin,
      country: getCountryLabel(shipment.origin.country, lang),
    },
    destination: {
      ...shipment.destination,
      country: getCountryLabel(shipment.destination.country, lang),
    },
    taricDescription: ov?.taricDescription ?? shipment.taricDescription,
    circuitReason: ov?.circuitReason ?? shipment.circuitReason,
    eta: ov?.eta ?? shipment.eta,
  };
}

export function localizeOperationType(op: CustomsShipment['operationType'], lang: Language): string {
  if (lang === 'ca') return op;
  if (op === 'Importació') return lang === 'es' ? 'Importación' : 'Import';
  if (op === 'Exportació') return lang === 'es' ? 'Exportación' : 'Export';
  return lang === 'es' ? 'Tránsito Comunitario T1' : 'EU T1 Transit';
}

export function localizeRiskLevel(level: CustomsShipment['predictiveAnalysis']['riskLevel'], lang: Language): string {
  if (lang === 'ca') return level;
  if (level === 'Molt Baix') return lang === 'es' ? 'Muy Bajo' : 'Very Low';
  if (level === 'Baix') return lang === 'es' ? 'Bajo' : 'Low';
  if (level === 'Moderat') return lang === 'es' ? 'Moderado' : 'Moderate';
  return lang === 'es' ? 'Elevado' : 'High';
}

export function localizePredictedChannel(ch: CustomsShipment['predictiveAnalysis']['predictedChannel'], lang: Language): string {
  if (lang === 'ca') return ch;
  if (ch === 'Canal Verd (96%)') return lang === 'es' ? 'Canal Verde (96%)' : 'Green Channel (96%)';
  if (ch === 'Canal Verd (91%)') return lang === 'es' ? 'Canal Verde (91%)' : 'Green Channel (91%)';
  if (ch === 'Canal Taronja (Revisió)') return lang === 'es' ? 'Canal Naranja (Revisión)' : 'Orange Channel (Doc Review)';
  return lang === 'es' ? 'Canal Rojo' : 'Red Channel';
}

export function localizeDemurrageRisk(risk: CustomsShipment['predictiveAnalysis']['potentialDemurrageRisk'], lang: Language): string {
  if (lang === 'ca') return risk;
  if (risk === 'Nul') return lang === 'es' ? 'Nulo' : 'None';
  if (risk === 'Baix') return lang === 'es' ? 'Bajo' : 'Low';
  return lang === 'es' ? 'Medio' : 'Medium';
}
