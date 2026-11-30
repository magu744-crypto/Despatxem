import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, ArrowRight, ShieldCheck, ChevronDown, 
  FileText, Ship, Plane, Tag, Layers 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onSearchTracking: (query: string) => void;
  onNavigateToCalculator: () => void;
  onNavigateToDashboard: () => void;
}

interface DocTypeOption {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  hint: string;
  icon: React.ReactNode;
}

export const Hero: React.FC<HeroProps> = ({
  onSearchTracking,
  onNavigateToCalculator,
}) => {
  const { tx } = useLanguage();
  const [quickQuery, setQuickQuery] = useState('');
  const [selectedDocTypeId, setSelectedDocTypeId] = useState<string>('all');
  const [isDocTypeOpen, setIsDocTypeOpen] = useState(false);
  const docTypeRef = useRef<HTMLDivElement>(null);

  const docTypes: DocTypeOption[] = [
    {
      id: 'all',
      name: tx('Tots els formats', 'Todos los formatos', 'All formats'),
      label: tx('Tots els documents', 'Todos los documentos', 'All documents'),
      placeholder: tx(
        'Cerca per DUA (26ES...), B/L, AWB o Referència...',
        'Busca por DUA (26ES...), B/L, AWB o Referencia...',
        'Search by SAD (26ES...), B/L, AWB or Ref...'
      ),
      hint: tx('Cerca global a tota la xarxa', 'Búsqueda global en toda la red', 'Global network search'),
      icon: <Layers className="w-3.5 h-3.5 text-[#C8AB83]" />,
    },
    {
      id: 'dua',
      name: tx('DUA Telemàtic AEAT', 'DUA Telemático AEAT', 'AEAT Electronic SAD'),
      label: tx('DUA Telemàtic', 'DUA Telemático', 'Electronic SAD'),
      placeholder: tx('Exemple: 26ES000811902410M8...', 'Ejemplo: 26ES000811902410M8...', 'Example: 26ES000811902410M8...'),
      hint: tx('Número de declaració o MRN duaner', 'Número de declaración o MRN aduanero', 'Declaration or customs MRN number'),
      icon: <FileText className="w-3.5 h-3.5 text-[#C8AB83]" />,
    },
    {
      id: 'bl',
      name: tx('Bill of Lading marítim', 'Bill of Lading marítimo', 'Ocean Bill of Lading'),
      label: tx('B/L Marítim', 'B/L Marítimo', 'Ocean B/L'),
      placeholder: tx('Exemple: MSCU-782194-0, COSU63901...', 'Ejemplo: MSCU-782194-0, COSU63901...', 'Example: MSCU-782194-0, COSU63901...'),
      hint: tx('Títol de transport marítim FCL/LCL', 'Título de transporte marítimo FCL/LCL', 'Ocean transport title FCL/LCL'),
      icon: <Ship className="w-3.5 h-3.5 text-[#C8AB83]" />,
    },
    {
      id: 'awb',
      name: tx('Air Waybill aeri', 'Air Waybill aéreo', 'Air Waybill'),
      label: tx('AWB Aeri', 'AWB Aéreo', 'Air AWB'),
      placeholder: tx('Exemple: 020-84910284, 074-991204...', 'Ejemplo: 020-84910284, 074-991204...', 'Example: 020-84910284, 074-991204...'),
      hint: tx('Guia aèria de càrrega urgent', 'Guía aérea de carga urgente', 'Priority air freight waybill'),
      icon: <Plane className="w-3.5 h-3.5 text-[#C8AB83]" />,
    },
    {
      id: 'ref',
      name: tx('Ref. Comanda Client', 'Ref. Pedido Cliente', 'Client Order Ref.'),
      label: tx('Ref. Comanda', 'Ref. Pedido', 'Order Ref.'),
      placeholder: tx('Exemple: ORD-TECH-8821, PO-2026...', 'Ejemplo: ORD-TECH-8821, PO-2026...', 'Example: ORD-TECH-8821, PO-2026...'),
      hint: tx('Codi intern de comanda o factura', 'Código interno de pedido o factura', 'Internal PO or invoice code'),
      icon: <Tag className="w-3.5 h-3.5 text-[#C8AB83]" />,
    },
  ];

  const selectedDocType = docTypes.find((d) => d.id === selectedDocTypeId) || docTypes[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (docTypeRef.current && !docTypeRef.current.contains(e.target as Node)) {
        setIsDocTypeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickQuery.trim()) {
      onSearchTracking(quickQuery.trim());
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#EFF4F4] border-b border-[#2E4D51]/10 pt-8 pb-16 lg:pt-14 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Text & Instant Tracking Form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2E4D51] mb-4">
              <span className="text-[#8A6C44]">
                {tx('Operador Econòmic Autoritzat OEA-F', 'Operador Económico Autorizado OEA-F', 'Authorised Economic Operator AEO-F')}
              </span>
              <span aria-hidden="true" className="text-[#C8AB83]">·</span>
              <span>{tx('Motor Duaner Predictiu', 'Motor Aduanero Predictivo', 'Predictive Customs Engine')}</span>
              <span aria-hidden="true" className="text-[#C8AB83]">·</span>
              <span className="text-[#2E4D51]">
                {tx('Transparència 100% en Temps Real', 'Transparencia 100% en Tiempo Real', '100% Real-Time Transparency')}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2E4D51] leading-[1.15] text-balance mb-5">
              {tx(
                'Transformem la complexitat burocràtica en una experiència digital transparent, predictiva i fluida',
                'Transformamos la complejidad burocrática en una experiencia digital transparente, predictiva y fluida',
                'Turning customs complexity into a transparent, predictive, and seamless digital experience'
              )}
            </h1>

            <p className="text-base sm:text-lg text-[#354C4F] leading-relaxed max-w-2xl mb-8">
              {tx(
                'Adéu a la incertesa de les duanes tradicionals. Amb ',
                'Adiós a la incertidumbre de las aduanas tradicionales. Con ',
                'Say goodbye to traditional customs uncertainty. With '
              )}
              <strong className="font-extrabold text-[#2E4D51]">DESPATX</strong><strong className="font-extrabold text-[#C8AB83]">EM</strong>
              {tx(
                ', pre-auditem els teus documents abans de l\'arribada del vaixell o avió, anticipem el canal de l\'AEAT i calculem a l\'euro el deute tributari sense sorpreses ni despeses ocultes.',
                ', pre-auditamos tus documentos antes de la llegada del buque o avión, anticipamos el canal de la AEAT y calculamos al euro la deuda tributaria sin sorpresas ni costes ocultos.',
                ', we pre-audit your shipping documents prior to vessel or flight arrival, forecast AEAT inspection channels, and calculate customs duties to the euro with zero hidden fees.'
              )}
            </p>

            {/* Quick Live Tracking Input Bar with Custom Document Type Dropdown */}
            <div className="p-2 sm:p-2.5 bg-white rounded-xl border border-[#2E4D51]/15 max-w-xl mb-6 shadow-xs relative">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                
                {/* Custom Document Format Dropdown */}
                <div className="relative" ref={docTypeRef}>
                  <button
                    type="button"
                    onClick={() => setIsDocTypeOpen(!isDocTypeOpen)}
                    className="w-full sm:w-auto px-3 py-2 bg-white rounded-lg border border-[#36575C]/20 text-[#2E4D51] hover:border-[#C8AB83] text-xs font-semibold flex items-center justify-between sm:justify-start gap-2 h-full transition-colors cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      {selectedDocType.icon}
                      <span className="truncate">{selectedDocType.label}</span>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 text-[#C8AB83] transition-transform duration-200 shrink-0 ${
                      isDocTypeOpen ? 'rotate-180' : ''
                    }`} />
                  </button>

                  {isDocTypeOpen && (
                    <div className="absolute z-30 left-0 top-full mt-1.5 w-64 bg-[#2E4D51] border-2 border-[#C8AB83]/60 rounded-xl shadow-2xl p-1 text-xs text-white divide-y divide-[#36575C] animate-in fade-in zoom-in-95 duration-150">
                      {docTypes.map((dt) => (
                        <div
                          key={dt.id}
                          onClick={() => {
                            setSelectedDocTypeId(dt.id);
                            setIsDocTypeOpen(false);
                          }}
                          className={`p-2.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                            selectedDocType.id === dt.id
                              ? 'bg-[#3B6267] text-[#EEC584] font-bold border-l-4 border-[#EEC584]'
                              : 'hover:bg-[#55868C]/60 text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {dt.icon}
                            <div>
                              <div className="font-semibold">{dt.name}</div>
                              <div className="text-[10px] text-slate-400 font-mono">{dt.hint}</div>
                            </div>
                          </div>
                          {selectedDocType.id === dt.id && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#EEC584]" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Text Input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#8C93A0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder={selectedDocType.placeholder}
                    className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm bg-white rounded-lg border border-[#36575C]/20 text-[#2E4D51] placeholder-[#8C93A0] focus:outline-none focus:ring-2 focus:ring-[#2E4D51] focus:border-[#C8AB83]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs sm:text-sm font-bold text-[#2E4D51] bg-[#C8AB83] hover:bg-[#EEC584] rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 shrink-0 shadow-xs border border-[#8A6C44]"
                >
                  {tx('Seguir Enviament', 'Seguir Envío', 'Track Shipment')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Quick Secondary Jump Links */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#526A6D]">
              <span className="font-semibold text-[#2E4D51]">
                {tx('Proves ràpides:', 'Pruebas rápidas:', 'Quick demos:')}
              </span>
              <button
                type="button"
                onClick={() => onSearchTracking('DSP-2026-BCN-9402')}
                className="hover:text-[#8A6C44] underline underline-offset-2 transition-colors cursor-pointer font-medium"
              >
                {tx('DSP-2026-BCN-9402 (Canal Verd)', 'DSP-2026-BCN-9402 (Canal Verde)', 'DSP-2026-BCN-9402 (Green Channel)')}
              </button>
              <span aria-hidden="true" className="text-[#C8AB83]">·</span>
              <button
                type="button"
                onClick={() => onSearchTracking('DSP-2026-VLC-7319')}
                className="hover:text-[#8A6C44] underline underline-offset-2 transition-colors cursor-pointer font-medium"
              >
                {tx('DSP-2026-VLC-7319 (Canal Taronja)', 'DSP-2026-VLC-7319 (Canal Naranja)', 'DSP-2026-VLC-7319 (Orange Channel)')}
              </button>
              <span aria-hidden="true" className="text-[#C8AB83]">·</span>
              <button
                type="button"
                onClick={() => onSearchTracking('DSP-2026-ALG-5512')}
                className="hover:text-[#8A6C44] underline underline-offset-2 transition-colors cursor-pointer font-medium"
              >
                {tx('DSP-2026-ALG-5512 (Canal Vermell)', 'DSP-2026-ALG-5512 (Canal Rojo)', 'DSP-2026-ALG-5512 (Red Channel)')}
              </button>
            </div>

            {/* Call to actions */}
            <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-[#36575C]/10">
              <a
                href="#predictiu"
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#55868C] hover:bg-[#2E4D51] rounded-lg transition-colors cursor-pointer shadow-xs border border-[#C8AB83]/60 flex items-center gap-2"
              >
                {tx('Provar Motor Predictiu de Conformitat', 'Probar Motor Predictivo de Conformidad', 'Try Predictive Compliance Engine')}
                <ArrowRight className="w-4 h-4 text-[#EEC584]" />
              </a>
              <button
                onClick={onNavigateToCalculator}
                className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#2E4D51] bg-[#F4F5F7] hover:bg-[#EAECEF] border border-[#36575C]/15 rounded-lg transition-colors cursor-pointer"
              >
                {tx('Simulador Aranzelari TARIC', 'Simulador Arancelario TARIC', 'TARIC Duty Simulator')}
              </button>
            </div>
          </div>

          {/* Right Column: Hero Visual Container */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#36575C]/20 shadow-sm bg-[#2E4D51] group">
              <img
                src="https://images.unsplash.com/photo-1745147878224-2633491d3c07?auto=format&fit=crop&w=1400&q=85"
                alt={tx(
                  'Terminal internacional de contenidors i vaixells de càrrega en comerç exterior',
                  'Terminal internacional de contenedores y buques de carga en comercio exterior',
                  'International container terminal and cargo vessels in foreign trade'
                )}
                className="w-full h-[360px] sm:h-[440px] lg:h-[480px] object-cover transition-transform duration-700 group-hover:scale-102 opacity-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E4D51]/95 via-[#2E4D51]/40 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-2 text-xs font-bold text-[#EEC584] mb-1">
                  <ShieldCheck className="w-4 h-4 text-[#EEC584]" />
                  {tx('Connexió EDI Directa amb AEAT i Portic', 'Conexión EDI Directa con AEAT y Portic', 'Direct EDI Link with AEAT & Portic')}
                </div>
                <p className="text-sm font-medium text-slate-100">
                  {tx(
                    'Despatxos d\'importació i exportació a les duanes de Barcelona, València, Algesires, Madrid i Bilbao.',
                    'Despachos de importación y exportación en las aduanas de Barcelona, Valencia, Algeciras, Madrid y Bilbao.',
                    'Import and export clearances across Barcelona, Valencia, Algeciras, Madrid and Bilbao customs.'
                  )}
                </p>
                <div className="mt-3 flex items-center gap-3 text-xs text-[#C8AB83] font-medium">
                  <span>{tx('Port de Barcelona', 'Puerto de Barcelona', 'Port of Barcelona')}</span>
                  <span>·</span>
                  <span>{tx('Port de València', 'Puerto de Valencia', 'Port of Valencia')}</span>
                  <span>·</span>
                  <span>{tx('Aeroport BCN', 'Aeropuerto BCN', 'BCN Airport')}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4-Column Proof & KPI Strip Below Hero */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-10 border-t border-[#36575C]/15">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#2E4D51] font-mono tabular-nums">
              &lt; 120 min
            </div>
            <div className="text-xs sm:text-sm text-[#526A6D] mt-1">
              {tx(
                'Temps mitjà d\'obtenció de Llevant en Canal Verd',
                'Tiempo medio de obtención de Levante en Canal Verde',
                'Average release time on Green Channel clearances'
              )}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#2E4D51] font-mono tabular-nums">
              99.2%
            </div>
            <div className="text-xs sm:text-sm text-[#526A6D] mt-1">
              {tx(
                'Ràtio de despatxos conformes sense retenció',
                'Ratio de despachos conformes sin retención',
                'First-pass clearance rate without terminal holds'
              )}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#2E4D51] font-mono tabular-nums">
              68.450
            </div>
            <div className="text-xs sm:text-sm text-[#526A6D] mt-1">
              {tx(
                'Declaracions DUA telemàtiques anuals',
                'Declaraciones DUA telemáticas anuales',
                'Annual electronic SAD customs declarations'
              )}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#8A6C44] font-mono tabular-nums">
              {tx('OEA-F', 'OEA-F', 'AEO-F')}
            </div>
            <div className="text-xs sm:text-sm text-[#526A6D] mt-1">
              {tx(
                'Operador Econòmic Autoritzat certificat UE',
                'Operador Económico Autorizado certificado UE',
                'EU-Certified Authorised Economic Operator'
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
