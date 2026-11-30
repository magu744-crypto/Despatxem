import React, { useState, useMemo } from 'react';
import { CustomsShipment } from '../types/customs';
import { useLanguage } from '../context/LanguageContext';
import {
  localizeShipment,
  localizeOperationType,
  localizePredictedChannel,
} from '../data/localizedData';
import { 
  Search, Plus, Ship, Plane, Truck, FileText, 
  CheckCircle2, Clock, AlertTriangle, 
  Eye, ShieldCheck, ChevronRight
} from 'lucide-react';

interface DashboardProps {
  shipments: CustomsShipment[];
  onOpenNewShipment: () => void;
  onSelectShipment: (shipment: CustomsShipment) => void;
  onViewOfficialDua: (shipment: CustomsShipment) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  shipments,
  onOpenNewShipment,
  onSelectShipment,
  onViewOfficialDua,
}) => {
  const { lang, tx, localeCode } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'transit' | 'customs' | 'cleared'>('all');
  const [activeTab, setActiveTab] = useState<'shipments' | 'documents' | 'duty_ledger' | 'predictive_audit'>('shipments');

  const localizedShipments = useMemo(
    () => shipments.map((s) => localizeShipment(s, lang)),
    [shipments, lang]
  );

  const filteredShipments = useMemo(() => {
    return localizedShipments.filter((shp) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        shp.trackingNumber.toLowerCase().includes(q) ||
        shp.clientRef.toLowerCase().includes(q) ||
        shp.duaNumber.toLowerCase().includes(q) ||
        shp.origin.city.toLowerCase().includes(q) ||
        shp.destination.city.toLowerCase().includes(q) ||
        shp.taricCode.toLowerCase().includes(q) ||
        shp.taricDescription.toLowerCase().includes(q);

      if (!matchesSearch) return false;

      if (statusFilter === 'transit') return shp.status === 'en_transit';
      if (statusFilter === 'customs') {
        return ['pendent_dua', 'circuit_taronja', 'circuit_vermell'].includes(shp.status);
      }
      if (statusFilter === 'cleared') {
        return ['circuit_verd', 'despatxat_llevant', 'lliurat'].includes(shp.status);
      }
      return true;
    });
  }, [localizedShipments, searchQuery, statusFilter]);

  const totalActive = shipments.length;
  const clearedCount = shipments.filter(s => ['circuit_verd', 'despatxat_llevant', 'lliurat'].includes(s.status)).length;
  const inInspectionCount = shipments.filter(s => ['circuit_taronja', 'circuit_vermell'].includes(s.status)).length;
  const totalDutiesLiquidation = shipments.reduce((sum, s) => sum + s.duties.totalPayable, 0);

  return (
    <div className="py-8 bg-[#E8F3FC] min-h-[calc(100vh-4.5rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 mb-1">
              <span>
                <span className="text-[#0A192F] font-black">DESPATX</span>
                <span className="text-[#C5A059] font-black">EM</span>
                <span className="text-[#0A192F] font-bold"> {tx('PORTAL B2B', 'PORTAL B2B', 'B2B PORTAL')}</span>
              </span>
              <span>/</span>
              <span>{tx('EMPRESA: BIO-TECH CATALUNYA S.L.', 'EMPRESA: BIO-TECH CATALUNYA S.L.', 'COMPANY: BIO-TECH CATALUNYA S.L.')}</span>
              <span>/</span>
              <span className="text-[#C5A059] font-bold">EORI: ESB64910291</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] tracking-tight">
              {tx(
                'Panell de Control Duaner i Seguiment',
                'Panel de Control Aduanero y Seguimiento',
                'Customs Control & Shipment Tracking Dashboard'
              )}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenNewShipment}
              className="px-4 py-2.5 bg-[#0A192F] hover:bg-[#152E52] text-white rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-xs border border-[#C5A059]/40 hover:border-[#C5A059]"
            >
              <Plus className="w-4 h-4 text-[#D4AF37]" />
              {tx('Sol·licitar Nou Despatx DUA', 'Solicitar Nuevo Despacho DUA', 'Request New SAD Clearance')}
            </button>
          </div>
        </div>

        {/* Top 4 KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-[#C5A059]/40 transition-colors">
            <div className="text-xs font-medium text-slate-500 mb-1">
              {tx('Expedients Actius', 'Expedientes Activos', 'Active Dossiers')}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-mono tabular-nums">
              {totalActive}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              <span>{tx('Marítim, Aeri i Terrestre', 'Marítimo, Aéreo y Terrestre', 'Ocean, Air & Road')}</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-[#C5A059]/40 transition-colors">
            <div className="text-xs font-medium text-slate-500 mb-1">
              {tx('Llevants Concedits (Canal Verd)', 'Levantes Concedidos (Canal Verde)', 'Customs Released (Green Channel)')}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono tabular-nums">
              {clearedCount}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {tx('Mercaderia alliberada per l\'AEAT', 'Mercancía liberada por la AEAT', 'Freight released by Spanish Customs')}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-[#C5A059]/40 transition-colors">
            <div className="text-xs font-medium text-slate-500 mb-1">
              {tx('En Revisió Duanera (Taronja/Vermell)', 'En Revisión Aduanera (Naranja/Rojo)', 'Under Inspection (Orange/Red)')}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 font-mono tabular-nums">
              {inInspectionCount}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {tx('Assistits per agent col·legiat', 'Asistidos por agente colegiado', 'Handled by licensed broker')}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-[#C5A059]/40 transition-colors">
            <div className="text-xs font-medium text-slate-500 mb-1">
              {tx('Liquidació Tributs (Model 031)', 'Liquidación Tributos (Modelo 031)', 'Tax Assessments (Form 031)')}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#C5A059] font-mono tabular-nums">
              {totalDutiesLiquidation.toLocaleString(localeCode, { maximumFractionDigits: 0 })} €
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {tx('Aranzels + IVA d\'importació liquidats', 'Aranceles + IVA de importación liquidados', 'Import duties & VAT assessed')}
            </div>
          </div>
        </div>

        {/* View Switcher Tabs & Filter Bar */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl max-w-full overflow-x-auto">
              <button
                onClick={() => setActiveTab('shipments')}
                className={`px-3.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'shipments'
                    ? 'bg-[#0A192F] text-[#D4AF37] font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-[#0A192F]'
                }`}
              >
                {tx('Seguiment d\'Enviaments', 'Seguimiento de Envíos', 'Shipment Tracking')} ({filteredShipments.length})
              </button>
              <button
                onClick={() => setActiveTab('documents')}
                className={`px-3.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'documents'
                    ? 'bg-[#0A192F] text-[#D4AF37] font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-[#0A192F]'
                }`}
              >
                {tx('Gestor Documental DUA i AEAT', 'Gestor Documental DUA y AEAT', 'SAD & AEAT Document Vault')}
              </button>
              <button
                onClick={() => setActiveTab('duty_ledger')}
                className={`px-3.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'duty_ledger'
                    ? 'bg-[#0A192F] text-[#D4AF37] font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-[#0A192F]'
                }`}
              >
                {tx('Model 031 i Aranzels', 'Modelo 031 y Aranceles', 'Form 031 & Duty Ledger')}
              </button>
              <button
                onClick={() => setActiveTab('predictive_audit')}
                className={`px-3.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === 'predictive_audit'
                    ? 'bg-[#0A192F] text-[#D4AF37] font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-[#0A192F]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                {tx('Pre-auditoria Predictiva', 'Pre-auditoría Predictiva', 'Predictive Pre-Audit')}
              </button>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tx('Cercar DUA, referència, TARIC...', 'Buscar DUA, referencia, TARIC...', 'Search SAD, reference, TARIC...')}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-[#0A192F] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0A192F] focus:border-[#C5A059]"
              />
            </div>

          </div>

          {activeTab === 'shipments' && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
              <span className="text-slate-500 font-medium">{tx('Estat de Duana:', 'Estado de Aduana:', 'Customs Status:')}</span>
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === 'all'
                    ? 'bg-[#0A192F] text-[#D4AF37] font-semibold border border-[#C5A059]/40'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tx('Tots els estats', 'Todos los estados', 'All statuses')}
              </button>
              <button
                onClick={() => setStatusFilter('transit')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === 'transit'
                    ? 'bg-[#0A192F] text-[#D4AF37] font-semibold border border-[#C5A059]/40'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tx('En Trànsit', 'En Tránsito', 'In Transit')}
              </button>
              <button
                onClick={() => setStatusFilter('customs')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === 'customs'
                    ? 'bg-[#0A192F] text-[#D4AF37] font-semibold border border-[#C5A059]/40'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tx('En Despatx / Circuits Taronja i Vermell', 'En Despacho / Circuitos Naranja y Rojo', 'In Clearance / Orange & Red Channels')}
              </button>
              <button
                onClick={() => setStatusFilter('cleared')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === 'cleared'
                    ? 'bg-[#0A192F] text-[#D4AF37] font-semibold border border-[#C5A059]/40'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tx('Llevant Concedit (Verd)', 'Levante Concedido (Verde)', 'Customs Released (Green)')}
              </button>
            </div>
          )}
        </div>

        {/* Tab 1 */}
        {activeTab === 'shipments' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0A192F] border-b border-[#0A192F] text-slate-200 font-semibold">
                    <th className="py-3 px-4 text-[#D4AF37]">{tx('Ref. i Núm. DUA', 'Ref. y Núm. DUA', 'Ref. & SAD No.')}</th>
                    <th className="py-3 px-4 text-[#D4AF37]">{tx('Tipus i Transport', 'Tipo y Transporte', 'Type & Mode')}</th>
                    <th className="py-3 px-4 text-[#D4AF37]">{tx('Ruta (Origen → Destí)', 'Ruta (Origen → Destino)', 'Route (Origin → Dest.)')}</th>
                    <th className="py-3 px-4 text-[#D4AF37]">{tx('Codi TARIC i Mercaderia', 'Código TARIC y Mercancía', 'TARIC Code & Cargo')}</th>
                    <th className="py-3 px-4 text-[#D4AF37]">{tx('Canal / Circuit AEAT', 'Canal / Circuito AEAT', 'AEAT Channel')}</th>
                    <th className="py-3 px-4 text-[#D4AF37]">{tx('Agent Assignat', 'Agente Asignado', 'Assigned Broker')}</th>
                    <th className="py-3 px-4 text-[#D4AF37] text-right">{tx('Tributs 031', 'Tributos 031', 'Taxes 031')}</th>
                    <th className="py-3 px-4 text-[#D4AF37] text-center">{tx('Accions', 'Acciones', 'Actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredShipments.map((shp) => (
                    <tr 
                      key={shp.id}
                      className="hover:bg-slate-50/90 transition-colors cursor-pointer"
                      onClick={() => onSelectShipment(shp)}
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#0A192F] font-mono text-xs">
                          {shp.trackingNumber}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          DUA: {shp.duaNumber}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          Ref: {shp.clientRef}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800">
                          {localizeOperationType(shp.operationType, lang)} · {shp.incoterm}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                          {shp.mode === 'maritime' && <Ship className="w-3.5 h-3.5 text-[#C5A059]" />}
                          {shp.mode === 'air' && <Plane className="w-3.5 h-3.5 text-[#D4AF37]" />}
                          {shp.mode === 'road' && <Truck className="w-3.5 h-3.5 text-slate-700" />}
                          <span>{shp.vesselOrFlight.split('/')[0]}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#0A192F]">
                          {shp.origin.city} ({shp.origin.code})
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <span>↓ {shp.destination.city} ({shp.destination.code})</span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          ETA: {shp.eta}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="font-mono text-xs text-[#0A192F] font-semibold">
                          {shp.taricCode}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate" title={shp.taricDescription}>
                          {shp.taricDescription}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {shp.grossWeightKg.toLocaleString(localeCode)} kg · {shp.packagesCount} {tx('bults', 'bultos', 'pkgs')}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        {shp.circuit === 'verd' && (
                          <div className="flex items-center gap-1.5 text-emerald-800 font-semibold text-xs">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                            <span>{tx('Canal Verd (Llevant)', 'Canal Verde (Levante)', 'Green Channel')}</span>
                          </div>
                        )}
                        {shp.circuit === 'taronja' && (
                          <div className="flex items-center gap-1.5 text-amber-800 font-semibold text-xs">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                            <span>{tx('Canal Taronja (Doc.)', 'Canal Naranja (Doc.)', 'Orange Channel (Doc.)')}</span>
                          </div>
                        )}
                        {shp.circuit === 'vermell' && (
                          <div className="flex items-center gap-1.5 text-rose-800 font-semibold text-xs">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                            <span>{tx('Canal Vermell (PIF)', 'Canal Rojo (PIF)', 'Red Channel (BCP)')}</span>
                          </div>
                        )}
                        {shp.circuit === 'pendent' && (
                          <div className="flex items-center gap-1.5 text-slate-600 font-medium text-xs">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{tx('Pendent DUA', 'Pendiente DUA', 'SAD Pending')}</span>
                          </div>
                        )}
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {shp.status === 'despatxat_llevant'
                            ? tx('Mercaderia Autoritzada', 'Mercancía Autorizada', 'Cargo Released')
                            : shp.status === 'circuit_taronja'
                            ? tx('Requeriment Documental', 'Requerimiento Documental', 'Documentary Query')
                            : shp.status === 'circuit_vermell'
                            ? tx('Reconeixement Físic', 'Reconocimiento Físico', 'Physical Exam')
                            : tx('En trànsit', 'En tránsito', 'In transit')}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#0A192F]">
                          {shp.assignedAgent.name}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          {shp.assignedAgent.license.split('-')[0]}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="font-mono font-semibold text-[#0A192F] tabular-nums">
                          {shp.duties.totalPayable.toLocaleString(localeCode, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                        </div>
                        <div className={`text-[10px] font-medium ${shp.duties.paid ? 'text-emerald-700' : 'text-[#C5A059]'}`}>
                          {shp.duties.paid
                            ? tx('Model 031 Liquidat', 'Modelo 031 Liquidado', 'Form 031 Settled')
                            : tx('Pendent de Pagament', 'Pendiente de Pago', 'Payment Pending')}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => onViewOfficialDua(shp)}
                            title={tx('Veure DUA oficial de l\'AEAT', 'Ver DUA oficial de la AEAT', 'View Official AEAT SAD')}
                            className="p-1.5 hover:bg-slate-100 rounded text-slate-700 hover:text-[#0A192F] transition-colors cursor-pointer"
                          >
                            <FileText className="w-4 h-4 text-[#C5A059]" />
                          </button>
                          <button
                            onClick={() => onSelectShipment(shp)}
                            title={tx('Fitxa d\'expedient i traçabilitat', 'Ficha de expediente y trazabilidad', 'Dossier & tracking timeline')}
                            className="p-1.5 hover:bg-slate-100 rounded text-slate-700 hover:text-[#0A192F] transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4 text-[#0A192F]" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredShipments.length === 0 && (
                <div className="py-12 text-center text-slate-500 text-xs">
                  {tx(
                    'No s\'ha trobat cap enviament amb els criteris seleccionats.',
                    'No se ha encontrado ningún envío con los criterios seleccionados.',
                    'No shipments match your filter criteria.'
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Document Manager */}
        {activeTab === 'documents' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {tx(
                    'Arxiu Digital de Documents Oficials de Comerç Exterior',
                    'Archivo Digital de Documentos Oficiales de Comercio Exterior',
                    'Digital Archive of Official Foreign Trade Documents'
                  )}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {tx(
                    'DUA validats amb Codi Segur de Verificació (CSV), certificats EUR.1, A.TR, autoritzacions PIF i Model 031.',
                    'DUA validados con Código Seguro de Verificación (CSV), certificados EUR.1, A.TR, autorizaciones PIF y Modelo 031.',
                    'Validated SADs with secure verification codes (CSV), EUR.1, A.TR, BCP releases & Form 031.'
                  )}
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500">
                {tx('Custòdia garantida durant 5 anys segons reglament CAU', 'Custodia garantizada durante 5 años según reglamento CAU', '5-year compliant cloud custody under EU UCC')}
              </span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
              {localizedShipments.flatMap(s => s.documents.map(d => ({ ...d, shipmentNumber: s.trackingNumber, dua: s.duaNumber }))).map((doc) => (
                <div key={doc.id} className="p-3.5 hover:bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                      <FileText className="w-4 h-4 text-[#C5A059]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0A192F]">
                        {doc.name}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {tx('Expedient:', 'Expediente:', 'Dossier:')} {doc.shipmentNumber} · {tx('Fitxer:', 'Archivo:', 'File:')} {doc.filename} ({doc.size})
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {doc.referenceCode && (
                      <span className="hidden sm:inline font-mono text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                        {doc.referenceCode}
                      </span>
                    )}
                    <span className="text-emerald-700 font-semibold text-xs flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {tx('Validat AEAT', 'Validado AEAT', 'AEAT Verified')}
                    </span>
                    <button
                      onClick={() => {
                        const relatedShipment = localizedShipments.find(s => s.trackingNumber === doc.shipmentNumber);
                        if (relatedShipment) onViewOfficialDua(relatedShipment);
                      }}
                      className="px-2.5 py-1 text-xs font-semibold text-[#0A192F] bg-slate-100 hover:bg-[#0A192F] hover:text-[#D4AF37] border border-transparent hover:border-[#C5A059]/40 rounded transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {tx('Visualitzar', 'Visualizar', 'Preview')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Duty Ledger */}
        {activeTab === 'duty_ledger' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0A192F]">
                  {tx('Llibre Registre de Liquidacions Duaneres (Model 031 AEAT)', 'Libro Registro de Liquidaciones Aduaneras (Modelo 031 AEAT)', 'Customs Duty & Tax Assessment Ledger (AEAT Form 031)')}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {tx(
                    'Històric fiscal consolidat d\'aranzels ordinaris, mesures antidumping i quotes d\'IVA a la importació.',
                    'Histórico fiscal consolidado de aranceles ordinarios, medidas antidumping y cuotas de IVA a la importación.',
                    'Consolidated tax history of import customs duties, anti-dumping measures, and import VAT.'
                  )}
                </p>
              </div>
              <div className="text-xs font-mono text-[#0A192F] font-bold bg-slate-100 border border-[#C5A059]/30 px-3 py-1.5 rounded-lg">
                {tx('Total Acumulat:', 'Total Acumulado:', 'Cumulative Total:')}{' '}
                <span className="text-[#C5A059]">{totalDutiesLiquidation.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0A192F] border-b border-[#0A192F] text-slate-200 font-semibold">
                    <th className="py-2.5 px-3 text-[#D4AF37]">{tx('Núm. Referència 031', 'Núm. Referencia 031', 'Form 031 Ref.')}</th>
                    <th className="py-2.5 px-3 text-[#D4AF37]">{tx('Enviament', 'Envío', 'Shipment')}</th>
                    <th className="py-2.5 px-3 text-right text-[#D4AF37]">{tx('Valor CIF (€)', 'Valor CIF (€)', 'CIF Value (€)')}</th>
                    <th className="py-2.5 px-3 text-right text-[#D4AF37]">{tx('Aranzel Liquidat', 'Arancel Liquidado', 'Duty Assessed')}</th>
                    <th className="py-2.5 px-3 text-right text-[#D4AF37]">{tx('IVA Importació', 'IVA Importación', 'Import VAT')}</th>
                    <th className="py-2.5 px-3 text-right text-[#D4AF37]">{tx('Total Tributari', 'Total Tributario', 'Total Tax')}</th>
                    <th className="py-2.5 px-3 text-center text-[#D4AF37]">{tx('Estat Pagament', 'Estado Pago', 'Payment Status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {localizedShipments.map((shp) => (
                    <tr key={shp.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3 font-semibold text-[#0A192F]">
                        {shp.duties.model031Reference}
                      </td>
                      <td className="py-3 px-3 text-slate-700">
                        {shp.trackingNumber} ({shp.origin.code} → {shp.destination.code})
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-slate-800">
                        {shp.duties.cifValue.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-slate-800">
                        {shp.duties.dutyAmount.toLocaleString(localeCode, { minimumFractionDigits: 2 })} € ({shp.duties.dutyRatePercent}%)
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-slate-800">
                        {shp.duties.vatAmount.toLocaleString(localeCode, { minimumFractionDigits: 2 })} € ({shp.duties.vatRatePercent}%)
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums font-bold text-[#0A192F]">
                        {shp.duties.totalPayable.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={`text-[11px] font-sans font-semibold ${
                          shp.duties.paid ? 'text-emerald-700' : 'text-[#C5A059]'
                        }`}>
                          {shp.duties.paid
                            ? tx('Pagat / Domiciliat', 'Pagado / Domiciliado', 'Paid / Direct Debit')
                            : tx('Pendent per Despatx', 'Pendiente por Despacho', 'Pending Settlement')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Predictive Audit */}
        {activeTab === 'predictive_audit' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                  {tx('Auditoria Predictiva OEA en Temps Real', 'Auditoría Predictiva OEA en Tiempo Real', 'Real-Time AEO Predictive Audit')}
                </div>
                <h3 className="text-lg font-bold text-[#0A192F]">
                  {tx('Pre-inspecció Algorítmica i Desactivació de Riscos Duaners', 'Pre-inspección Algorítmica y Desactivación de Riesgos Aduaneros', 'Algorithmic Pre-Inspection & Customs Risk Mitigation')}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {tx(
                    'El sistema analitza les declaracions abans de transmetre-les a l\'Agència Tributària per blindar el Canal Verd i evitar retencions a terminal.',
                    'El sistema analiza las declaraciones antes de transmitirlas a la Agencia Tributaria para blindar el Canal Verde y evitar retenciones en terminal.',
                    'Our engine audits declarations prior to Tax Agency transmission to maximize Green Channel routing and prevent terminal holds.'
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-mono text-slate-700">
                  {tx(`Motor OEA Actiu: ${shipments.length} de ${shipments.length} monitoritzats`, `Motor OEA Activo: ${shipments.length} de ${shipments.length} monitorizados`, `AEO Engine Active: ${shipments.length} of ${shipments.length} monitored`)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {localizedShipments.map((shp) => (
                <div 
                  key={shp.id}
                  className="p-5 rounded-xl border border-slate-200 hover:border-[#C5A059]/50 transition-colors bg-slate-50/50 flex flex-col md:flex-row md:items-start justify-between gap-6"
                >
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-bold text-[#0A192F] text-sm font-mono">
                        {shp.trackingNumber}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">
                        DUA: {shp.duaNumber}
                      </span>
                      <span className="text-xs text-slate-500">
                        {shp.origin.city} → {shp.destination.city} ({shp.mode})
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {shp.predictiveAnalysis.checkedRules.map((r, rIdx) => (
                        <div key={rIdx} className="flex items-start gap-2 text-xs">
                          {r.passed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <span className="font-semibold text-slate-800">{r.rule}: </span>
                            <span className="text-slate-600">{r.note}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-3 border-t md:border-t-0 md:border-l border-slate-200 pt-3 md:pt-0 md:pl-6 min-w-[200px]">
                    <div className="md:text-right">
                      <span className="text-xs text-slate-500 font-mono block">
                        {tx('Conformitat Predictiva', 'Conformidad Predictiva', 'Predictive Compliance')}
                      </span>
                      <span className="text-2xl font-extrabold font-mono text-[#0A192F]">
                        {shp.predictiveAnalysis.complianceScore}%
                      </span>
                      <div className="text-[11px] text-slate-600 mt-0.5">
                        {tx('Canal pronosticat:', 'Canal pronosticado:', 'Forecasted channel:')}{' '}
                        <strong>{localizePredictedChannel(shp.predictiveAnalysis.predictedChannel, lang)}</strong>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-500 md:text-right font-mono">
                      {tx('Temps estimat:', 'Tiempo estimado:', 'Est. clearance:')}{' '}
                      {shp.predictiveAnalysis.estimatedClearanceTimeMin} {tx('minuts', 'minutos', 'mins')}
                    </div>

                    <button
                      onClick={() => onSelectShipment(shp)}
                      className="px-3 py-1.5 bg-[#0A192F] hover:bg-[#152E52] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border border-[#C5A059]/40 hover:border-[#C5A059]"
                    >
                      {tx('Examinar Expedient', 'Examinar Expediente', 'Inspect Dossier')}
                      <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
