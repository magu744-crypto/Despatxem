import React, { useState, useMemo } from 'react';
import { CustomsShipment, TransportMode, Incoterm } from '../types/customs';
import { getTaricDatabase } from '../data/localizedData';
import { useLanguage } from '../context/LanguageContext';
import { X, ArrowRight, Check, FileText, ShieldCheck } from 'lucide-react';

interface NewShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateShipment: (newShipment: CustomsShipment) => void;
  initialService?: any;
}

export const NewShipmentModal: React.FC<NewShipmentModalProps> = ({
  isOpen,
  onClose,
  onCreateShipment,
}) => {
  const { lang, tx } = useLanguage();
  const taricDb = useMemo(() => getTaricDatabase(lang), [lang]);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [operationType, setOperationType] = useState<'Importació' | 'Exportació'>('Importació');
  const [transportMode, setTransportMode] = useState<TransportMode>('maritime');
  const [originCity, setOriginCity] = useState('Shanghai');
  const [destinationCity, setDestinationCity] = useState('Barcelona');
  const [destinationCode, setDestinationCode] = useState('ESBCN');
  const [incoterm, setIncoterm] = useState<Incoterm>('FOB');
  const [clientRef, setClientRef] = useState('PO-2026-CAT-094');

  const [taricCode, setTaricCode] = useState(taricDb[0].code);
  const [goodsDescription, setGoodsDescription] = useState(taricDb[0].name);
  const [declaredValue, setDeclaredValue] = useState<number>(28500);
  const [grossWeightKg, setGrossWeightKg] = useState<number>(3200);
  const [packagesCount, setPackagesCount] = useState<number>(140);
  const [containerNumber, setContainerNumber] = useState('MSCU-904128-4');
  const [vesselName, setVesselName] = useState('MSC TIANJIN / V.8410');

  if (!isOpen) return null;

  const currentTaricObj = taricDb.find(t => t.code === taricCode) || taricDb[0];
  const dutyRate = currentTaricObj.dutyRate;
  const dutyAmount = (declaredValue * dutyRate) / 100;
  const vatRate = currentTaricObj.vatRate;
  const vatAmount = ((declaredValue + dutyAmount + 240) * vatRate) / 100;
  const totalTaxes = dutyAmount + vatAmount + 79;

  const handleNext = () => {
    if (step < 3) {
      setStep((step + 1) as any);
    } else {
      const randDuaSuffix = Math.floor(100000 + Math.random() * 900000);
      const generatedDua = `26ES0008${randDuaSuffix}M9`;
      const generatedTracking = `DSP-2026-BCN-${Math.floor(1000 + Math.random() * 9000)}`;

      const newShipment: CustomsShipment = {
        id: `shp-${Date.now()}`,
        trackingNumber: generatedTracking,
        clientRef,
        duaNumber: generatedDua,
        operationType,
        origin: {
          country: 'Xina',
          city: originCity,
          code: 'CNSHA',
          facility: `${originCity} International Terminal`,
        },
        destination: {
          country: 'Espanya (UE)',
          city: destinationCity,
          code: destinationCode,
          facility: destinationCity === 'Barcelona'
            ? tx('Port de Barcelona - Terminal BEST', 'Puerto de Barcelona - Terminal BEST', 'Port of Barcelona - BEST Terminal')
            : tx('Terminal Portuària', 'Terminal Portuaria', 'Port Terminal'),
        },
        mode: transportMode,
        incoterm,
        vesselOrFlight: vesselName,
        containerOrBillNumber: containerNumber,
        taricCode,
        taricDescription: goodsDescription,
        packagesCount,
        grossWeightKg,
        volumeCbm: Math.round((grossWeightKg / 180) * 10) / 10,
        status: 'pendent_dua',
        circuit: 'verd',
        circuitReason: tx(
          'Transmissió telemàtica generada amb èxit a la VUA. Pre-assignació Canal Verd.',
          'Transmisión telemática generada con éxito en la VUA. Pre-asignación Canal Verde.',
          'Electronic transmission generated successfully in VUA. Green Channel pre-assigned.'
        ),
        assignedAgent: {
          name: 'Marta Puig i Reig',
          license: tx('Col·legi Oficial d\'Agents de Duanes BCN #1428', 'Colegio Oficial de Agentes de Aduanas BCN #1428', 'Barcelona Customs Brokers Bar #1428'),
          email: 'mpuig@despatxem.cat',
          phone: '+34 93 223 98 00',
        },
        eta: '2026-11-06',
        predictiveAnalysis: {
          riskLevel: 'Molt Baix',
          predictedChannel: 'Canal Verd (96%)',
          complianceScore: 97,
          estimatedClearanceTimeMin: 45,
          potentialDemurrageRisk: 'Nul',
          checkedRules: [
            {
              rule: tx('Pre-auditoria documental telemàtica', 'Pre-auditoría documental telemática', 'Electronic documentary pre-audit'),
              passed: true,
              note: tx('Factura i packing list validats per OCR', 'Factura y packing list validados por OCR', 'Invoice and packing list OCR verified'),
            },
            {
              rule: tx('Validació EORI cens AEAT', 'Validación EORI censo AEAT', 'AEAT EORI registry validation'),
              passed: true,
              note: tx('Operador registrat amb diferiment actiu', 'Operador registrado con diferimiento activo', 'Registered trader with VAT deferral active'),
            },
            {
              rule: tx('Classificació TARIC', 'Clasificación TARIC', 'TARIC classification'),
              passed: true,
              note: `${taricCode} ${tx('validat a la base TARIC de la UE', 'validado en la base TARIC de la UE', 'validated in EU TARIC registry')}`,
            },
          ],
        },
        timeline: [
          {
            id: 'nt-1',
            title: tx('Sol·licitud de Despatx Telemàtic Registrada', 'Solicitud de Despacho Telemático Registrada', 'Electronic Clearance Request Logged'),
            description: tx('Expedient d\'alta creat al portal DESPATXEM amb representació directa OEA.', 'Expediente de alta creado en el portal DESPATXEM con representación directa OEA.', 'Dossier opened in DESPATXEM portal with AEO direct representation.'),
            timestamp: tx('Fa un moment', 'Hace un momento', 'Just now'),
            completed: true,
            location: tx('Seu Central DESPATXEM Barcelona', 'Sede Central DESPATXEM Barcelona', 'DESPATXEM HQ Barcelona'),
            type: 'customs',
          },
          {
            id: 'nt-2',
            title: tx('Revisió Documental Prèvia de l\'Agent', 'Revisión Documental Previa del Agente', 'Broker Pre-Audit Document Review'),
            description: tx('Acarament de la factura comercial, packing list i títol de transport.', 'Cotejo de la factura comercial, packing list y título de transporte.', 'Cross-checking invoice, packing list, and bill of lading.'),
            timestamp: tx('En curs', 'En curso', 'In progress'),
            completed: true,
            current: true,
            location: tx('Departament de Despatxos OEA', 'Departamento de Despachos OEA', 'AEO Clearance Department'),
            type: 'document',
          },
          {
            id: 'nt-3',
            title: tx('Transmissió EDI del DUA davant l\'AEAT', 'Transmisión EDI del DUA ante la AEAT', 'Electronic SAD Transmission to AEAT'),
            description: tx('Enviament del missatge normalitzat XML a la duana espanyola.', 'Envío del mensaje normalizado XML a la aduana española.', 'Standardized XML transmission to Spanish Customs.'),
            timestamp: tx('Programat automàticament', 'Programado automáticamente', 'Auto-scheduled'),
            completed: false,
            location: tx('Finestreta Única Duanera', 'Ventanilla Única Aduanera', 'Customs Single Window'),
            type: 'customs',
          },
        ],
        documents: [
          {
            id: `doc-${Date.now()}-1`,
            name: tx('DUA Provisional Telemàtic', 'DUA Provisional Telemático', 'Electronic Provisional SAD'),
            type: 'DUA',
            filename: `DUA_PROVISIONAL_${generatedDua}.pdf`,
            size: '980 KB',
            uploadedAt: tx('Avui', 'Hoy', 'Today'),
            status: 'validat',
            referenceCode: `EXP-${generatedTracking}`,
          },
          {
            id: `doc-${Date.now()}-2`,
            name: tx('Factura Comercial Internacional', 'Factura Comercial Internacional', 'International Commercial Invoice'),
            type: 'COMMERCIAL_INVOICE',
            filename: 'INVOICE_COMMERCIAL_CLIENT.pdf',
            size: '420 KB',
            uploadedAt: tx('Avui', 'Hoy', 'Today'),
            status: 'validat',
          },
          {
            id: `doc-${Date.now()}-3`,
            name: tx('Packing List de la Càrrega', 'Packing List de la Carga', 'Cargo Packing List'),
            type: 'PACKING_LIST',
            filename: 'PACKING_LIST_ATTACHED.pdf',
            size: '310 KB',
            uploadedAt: tx('Avui', 'Hoy', 'Today'),
            status: 'validat',
          },
        ],
        duties: {
          cifValue: declaredValue,
          dutyRatePercent: dutyRate,
          dutyAmount,
          vatRatePercent: vatRate,
          vatAmount,
          customsFee: 79.00,
          thcTerminalFee: 240.00,
          totalPayable: totalTaxes,
          model031Reference: `031-2026-ES08-${Math.floor(100000 + Math.random() * 900000)}`,
          paid: false,
        },
      };

      onCreateShipment(newShipment);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#0A192F] text-white flex items-center justify-between border-b border-[#C5A059]/30">
          <div>
            <span className="text-xs font-mono text-[#D4AF37] block mb-0.5">
              {tx('NOU DESPATX TELEMÀTIC DE DUANES', 'NUEVO DESPACHO TELEMÁTICO DE ADUANAS', 'NEW ELECTRONIC CUSTOMS CLEARANCE')}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {tx('Alta d\'Expedient i Assignació d\'Agent OEA', 'Alta de Expediente y Asignación de Agente OEA', 'Open Dossier & Assign AEO Broker')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#152E52] hover:bg-[#1f3d6b] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs">
          <div className={`flex-1 py-3 px-4 text-center border-b-2 font-semibold ${
            step === 1 ? 'border-[#C5A059] text-[#0A192F] font-bold' : 'border-transparent text-slate-500'
          }`}>
            {tx('1. Ruta i Tipus', '1. Ruta y Tipo', '1. Route & Type')}
          </div>
          <div className={`flex-1 py-3 px-4 text-center border-b-2 font-semibold ${
            step === 2 ? 'border-[#C5A059] text-[#0A192F] font-bold' : 'border-transparent text-slate-500'
          }`}>
            {tx('2. Mercaderia i TARIC', '2. Mercancía y TARIC', '2. Cargo & TARIC')}
          </div>
          <div className={`flex-1 py-3 px-4 text-center border-b-2 font-semibold ${
            step === 3 ? 'border-[#C5A059] text-[#0A192F] font-bold' : 'border-transparent text-slate-500'
          }`}>
            {tx('3. Documents i Confirmació', '3. Documentos y Confirmación', '3. Docs & Confirm')}
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 text-xs text-slate-700">
          
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {tx('Tipus d\'Operació', 'Tipo de Operación', 'Operation Type')}
                  </label>
                  <select
                    value={operationType}
                    onChange={(e) => setOperationType(e.target.value as any)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                  >
                    <option value="Importació">{tx('Importació a la UE', 'Importación a la UE', 'EU Import')}</option>
                    <option value="Exportació">{tx('Exportació definitiva', 'Exportación definitiva', 'EU Export')}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {tx('Modalitat de Transport', 'Modalidad de Transporte', 'Transport Mode')}
                  </label>
                  <select
                    value={transportMode}
                    onChange={(e) => setTransportMode(e.target.value as any)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                  >
                    <option value="maritime">{tx('Marítim (Port de Barcelona / València)', 'Marítimo (Puerto de Barcelona / Valencia)', 'Ocean (Barcelona / Valencia Port)')}</option>
                    <option value="air">{tx('Aeri (Aeroport BCN El Prat)', 'Aéreo (Aeropuerto BCN El Prat)', 'Air (BCN El Prat Airport)')}</option>
                    <option value="road">{tx('Terrestre (Frontera La Jonquera)', 'Terrestre (Frontera La Jonquera)', 'Road (La Jonquera Border)')}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {tx('País i Ciutat d\'Origen', 'País y Ciudad de Origen', 'Origin Country & City')}
                  </label>
                  <input
                    type="text"
                    value={originCity}
                    onChange={(e) => setOriginCity(e.target.value)}
                    placeholder={tx('Ex: Shanghai, Shenzhen, Nova York...', 'Ej: Shanghái, Shenzhen, Nueva York...', 'e.g. Shanghai, Shenzhen, New York...')}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {tx('Duana de Destinació', 'Aduana de Destino', 'Destination Customs')}
                  </label>
                  <select
                    value={destinationCity}
                    onChange={(e) => {
                      setDestinationCity(e.target.value);
                      setDestinationCode(e.target.value === 'Barcelona' ? 'ESBCN' : e.target.value === 'València' ? 'ESVLC' : 'ESALG');
                    }}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                  >
                    <option value="Barcelona">{tx('Barcelona (Port / Aeroport BCN)', 'Barcelona (Puerto / Aeropuerto BCN)', 'Barcelona (Port / BCN Airport)')}</option>
                    <option value="València">{tx('València (Port de València)', 'Valencia (Puerto de Valencia)', 'Valencia (Port of Valencia)')}</option>
                    <option value="Algesires">{tx('Algesires (Port Bahía)', 'Algeciras (Puerto Bahía)', 'Algeciras (Bay Port)')}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    Incoterm 2020
                  </label>
                  <select
                    value={incoterm}
                    onChange={(e) => setIncoterm(e.target.value as any)}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                  >
                    <option value="FOB">FOB - Free On Board</option>
                    <option value="CIF">CIF - Cost, Insurance and Freight</option>
                    <option value="EXW">EXW - Ex Works</option>
                    <option value="DAP">DAP - Delivered At Place</option>
                    <option value="DDP">DDP - Delivered Duty Paid</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {tx('Referència Interna de Comanda', 'Referencia Interna de Pedido', 'Internal Order Reference')}
                  </label>
                  <input
                    type="text"
                    value={clientRef}
                    onChange={(e) => setClientRef(e.target.value)}
                    placeholder={tx('Ex: PO-99401', 'Ej: PO-99401', 'e.g. PO-99401')}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-900 mb-1">
                  {tx('Nom del Buc / Vol / Identificador', 'Nombre del Buque / Vuelo / Identificador', 'Vessel / Flight Name / ID')}
                </label>
                <input
                  type="text"
                  value={vesselName}
                  onChange={(e) => setVesselName(e.target.value)}
                  placeholder={tx('Ex: MSC TIANJIN / V.8410 o Vol CX292', 'Ej: MSC TIANJIN / V.8410 o Vuelo CX292', 'e.g. MSC TIANJIN / V.8410 or Flight CX292')}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block font-bold text-slate-900 mb-1">
                  {tx('Classificació Aranzelària (TARIC)', 'Clasificación Arancelaria (TARIC)', 'Tariff Classification (TARIC)')}
                </label>
                <select
                  value={taricCode}
                  onChange={(e) => {
                    setTaricCode(e.target.value);
                    const selected = taricDb.find(t => t.code === e.target.value);
                    if (selected) setGoodsDescription(selected.name);
                  }}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                >
                  {taricDb.map((t) => (
                    <option key={t.code} value={t.code}>
                      {t.code} - {t.name} ({tx('Aranzel:', 'Arancel:', 'Duty:')} {t.dutyRate}%, {tx('IVA:', 'IVA:', 'VAT:')} {t.vatRate}%)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-900 mb-1">
                  {tx('Descripció Comercial de la Mercaderia', 'Descripción Comercial de la Mercancía', 'Commercial Cargo Description')}
                </label>
                <textarea
                  rows={2}
                  value={goodsDescription}
                  onChange={(e) => setGoodsDescription(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs text-slate-900"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {tx('Valor Declarat (€)', 'Valor Declarado (€)', 'Declared Value (€)')}
                  </label>
                  <input
                    type="number"
                    value={declaredValue}
                    onChange={(e) => setDeclaredValue(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-mono text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {tx('Pes Brut (Kg)', 'Peso Bruto (Kg)', 'Gross Weight (Kg)')}
                  </label>
                  <input
                    type="number"
                    value={grossWeightKg}
                    onChange={(e) => setGrossWeightKg(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-mono text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-900 mb-1">
                    {tx('Nombre de Bults', 'Número de Bultos', 'Number of Packages')}
                  </label>
                  <input
                    type="number"
                    value={packagesCount}
                    onChange={(e) => setPackagesCount(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-mono text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-900 mb-1">
                  {tx('Número de Contenidor / Matrícula / AWB', 'Número de Contenedor / Matrícula / AWB', 'Container / Plate / AWB Number')}
                </label>
                <input
                  type="text"
                  value={containerNumber}
                  onChange={(e) => setContainerNumber(e.target.value)}
                  placeholder={tx('Ex: MSCU-904128-4 o AWB-020-847291', 'Ej: MSCU-904128-4 o AWB-020-847291', 'e.g. MSCU-904128-4 or AWB-020-847291')}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-mono text-slate-900"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="font-bold text-[#0A192F] block">
                  {tx('Documentació Comercial Adjunta Requerida', 'Documentación Comercial Adjunta Requerida', 'Required Supporting Trade Documents')}
                </span>
                
                <div className="flex items-center justify-between p-2.5 bg-white border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#C5A059]" />
                    <span>{tx('Factura Comercial Internacional (Invoice)', 'Factura Comercial Internacional (Invoice)', 'International Commercial Invoice')}</span>
                  </div>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> {tx('Adjuntat', 'Adjuntado', 'Attached')}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-white border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#C5A059]" />
                    <span>{tx('Packing List Detallat de Pesos i Mesures', 'Packing List Detallado de Pesos y Medidas', 'Detailed Packing List (Weights & Dimensions)')}</span>
                  </div>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> {tx('Adjuntat', 'Adjuntado', 'Attached')}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-white border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#C5A059]" />
                    <span>{tx('Títol de Transport (Bill of Lading / Air Waybill)', 'Título de Transporte (Bill of Lading / Air Waybill)', 'Transport Document (Bill of Lading / AWB)')}</span>
                  </div>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> {tx('Adjuntat', 'Adjuntado', 'Attached')}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-[#0A192F] text-white rounded-xl space-y-2 font-mono text-xs border border-[#C5A059]/30">
                <div className="flex justify-between text-slate-300">
                  <span>{tx('Previsió Aranzel', 'Previsión Arancel', 'Estimated Duty')} ({dutyRate}%):</span>
                  <span>{dutyAmount.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>{tx('Previsió IVA', 'Previsión IVA', 'Estimated VAT')} ({vatRate}%):</span>
                  <span>{vatAmount.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>
                    {tx('Honoraris Despatx DUA ', 'Honorarios Despacho DUA ', 'SAD Clearance Fee ')}
                    <strong className="text-white">DESPATX</strong><strong className="text-[#D4AF37]">EM</strong>:
                  </span>
                  <span className="text-[#D4AF37]">79.00 €</span>
                </div>
                <div className="pt-2 border-t border-[#152E52] flex justify-between font-bold text-white text-sm">
                  <span>{tx('Total Previsió Operativa:', 'Total Previsión Operativa:', 'Total Operational Estimate:')}</span>
                  <span className="text-[#D4AF37]">{totalTaxes.toFixed(2)} €</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-600">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>
                  {tx(
                    'En confirmar, l\'agent de duanes col·legiat assignat trametrà el DUA telemàtic a l\'AEAT en menys de 120 minuts.',
                    'Al confirmar, el agente de aduanas colegiado asignado transmitirá el DUA telemático a la AEAT en menos de 120 minutos.',
                    'Upon confirmation, your assigned licensed broker will submit the electronic SAD to AEAT within 120 minutes.'
                  )}
                </span>
              </div>
            </div>
          )}

        </div>

        <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep((step - 1) as any)}
              className="px-4 py-2 bg-white border border-slate-300 text-slate-700 font-semibold rounded-lg text-xs hover:bg-slate-50 cursor-pointer"
            >
              {tx('Enrere', 'Atrás', 'Back')}
            </button>
          ) : (
            <div></div>
          )}

          <button
            onClick={handleNext}
            className="px-5 py-2.5 bg-[#C5A059] hover:bg-[#B38F46] text-[#0A192F] font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-2 shadow-xs"
          >
            {step === 3
              ? tx('Confirmar i Transmetre DUA', 'Confirmar y Transmitir DUA', 'Confirm & Transmit SAD')
              : tx('Següent', 'Siguiente', 'Next')}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
