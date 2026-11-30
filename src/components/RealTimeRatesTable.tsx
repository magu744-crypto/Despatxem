import React, { useState } from 'react';
import { getLiveRouteRates, localizeCongestionStatus } from '../data/localizedData';
import { RouteRate } from '../types/customs';
import { Ship, Plane, Truck, RefreshCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RealTimeRatesTableProps {
  onSelectRouteForQuote: (route: RouteRate) => void;
}

export const RealTimeRatesTable: React.FC<RealTimeRatesTableProps> = ({
  onSelectRouteForQuote,
}) => {
  const { lang, tx } = useLanguage();
  const [filterMode, setFilterMode] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [justRefreshed, setJustRefreshed] = useState(false);

  const liveRates = getLiveRouteRates(lang);
  const filteredRates = filterMode === 'all'
    ? liveRates
    : liveRates.filter(r => r.mode === filterMode);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setJustRefreshed(true);
    }, 600);
  };

  const lastUpdatedText = justRefreshed
    ? tx('Ara mateix (Dades directes de mercat EDI)', 'Ahora mismo (Datos directos de mercado EDI)', 'Just now (Live EDI market feed)')
    : tx('Fa 8 minuts', 'Hace 8 minutos', '8 mins ago');

  return (
    <section id="tarifes" className="py-16 sm:py-20 bg-[#EFF4F4] border-b border-[#2E4D51]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#8A6C44] mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C8AB83]"></span>
              <span>
                {tx('Observatori Logístic i Índex de Flets', 'Observatorio Logístico e Índice de Fletes', 'Logistics Observatory & Freight Index')}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2E4D51] text-balance">
              {tx(
                'Tarifes de Flet i Despatx en Temps Real per Rutes Globals',
                'Tarifas de Flete y Despacho en Tiempo Real por Rutas Globales',
                'Real-Time Freight & Customs Rates by Global Corridor'
              )}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#526A6D] font-mono">
              {tx('Actualitzat:', 'Actualizado:', 'Updated:')} {lastUpdatedText}
            </span>
            <button
              onClick={handleRefresh}
              className="p-2 rounded-lg bg-white border border-[#36575C]/15 hover:bg-[#EAECEF] text-[#2E4D51] transition-colors cursor-pointer"
              title={tx('Actualitzar tarifes en directe', 'Actualizar tarifas en directo', 'Refresh live rates')}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#C8AB83]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#36575C]/15 rounded-xl max-w-fit mb-6">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              filterMode === 'all'
                ? 'bg-[#2E4D51] text-[#EEC584] border border-[#C8AB83] shadow-xs'
                : 'text-[#526A6D] hover:text-[#2E4D51]'
            }`}
          >
            {tx('Totes les Rutes', 'Todas las Rutas', 'All Routes')}
          </button>
          <button
            onClick={() => setFilterMode('maritime')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              filterMode === 'maritime'
                ? 'bg-[#2E4D51] text-[#EEC584] border border-[#C8AB83] shadow-xs'
                : 'text-[#526A6D] hover:text-[#2E4D51]'
            }`}
          >
            <Ship className="w-3.5 h-3.5 text-[#C8AB83]" />
            {tx('Marítim (FCL/LCL)', 'Marítimo (FCL/LCL)', 'Ocean (FCL/LCL)')}
          </button>
          <button
            onClick={() => setFilterMode('air')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              filterMode === 'air'
                ? 'bg-[#2E4D51] text-[#EEC584] border border-[#C8AB83] shadow-xs'
                : 'text-[#526A6D] hover:text-[#2E4D51]'
            }`}
          >
            <Plane className="w-3.5 h-3.5 text-[#C8AB83]" />
            {tx('Aeri Exprés', 'Aéreo Exprés', 'Air Express')}
          </button>
          <button
            onClick={() => setFilterMode('road')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              filterMode === 'road'
                ? 'bg-[#2E4D51] text-[#EEC584] border border-[#C8AB83] shadow-xs'
                : 'text-[#526A6D] hover:text-[#2E4D51]'
            }`}
          >
            <Truck className="w-3.5 h-3.5 text-[#C8AB83]" />
            {tx('Terrestre Continental', 'Terrestre Continental', 'Continental Road')}
          </button>
        </div>

        {/* Dense Table Layout */}
        <div className="bg-white rounded-xl border border-[#36575C]/15 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#2E4D51] border-b border-[#C8AB83]/30 text-white font-bold">
                  <th className="py-3.5 px-4 text-[#EEC584]">{tx('Ruta i Corredor', 'Ruta y Corredor', 'Route & Corridor')}</th>
                  <th className="py-3.5 px-4 text-[#EEC584]">{tx('Modalitat', 'Modalidad', 'Mode')}</th>
                  <th className="py-3.5 px-4 text-[#EEC584]">{tx('Temps de Trànsit', 'Tiempo de Tránsito', 'Transit Time')}</th>
                  <th className="py-3.5 px-4 text-right text-[#EEC584]">{tx('Tarifa Base (20\' / 40\' / Kg)', 'Tarifa Base (20\' / 40\' / Kg)', 'Base Rate (20\' / 40\' / Kg)')}</th>
                  <th className="py-3.5 px-4 text-right text-[#EEC584]">{tx('Recàrrec BAF', 'Recargo BAF', 'BAF Surcharge')}</th>
                  <th className="py-3.5 px-4 text-[#EEC584]">{tx('Fluïdesa Portuària', 'Fluidez Portuaria', 'Port Fluidity')}</th>
                  <th className="py-3.5 px-4 text-center text-[#EEC584]">{tx('Acció', 'Acción', 'Action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#36575C]/10">
                {filteredRates.map((rate) => (
                  <tr key={rate.id} className="hover:bg-[#F8F9FA] transition-colors">
                    
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[#2E4D51]">
                        {rate.origin} → {rate.destination}
                      </div>
                      <div className="text-xs text-[#526A6D] font-mono mt-0.5">
                        {rate.originCode} / {rate.destinationCode} · {rate.carrier}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#354C4F] font-medium">
                        {rate.mode === 'maritime' && <Ship className="w-3.5 h-3.5 text-[#2E4D51]" />}
                        {rate.mode === 'air' && <Plane className="w-3.5 h-3.5 text-[#2E4D51]" />}
                        {rate.mode === 'road' && <Truck className="w-3.5 h-3.5 text-[#2E4D51]" />}
                        {rate.mode === 'maritime'
                          ? tx('Marítim', 'Marítimo', 'Ocean')
                          : rate.mode === 'air'
                          ? tx('Aeri', 'Aéreo', 'Air')
                          : tx('Terrestre', 'Terrestre', 'Road')}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[#2E4D51] font-semibold tabular-nums">
                      {rate.transitTime}
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-extrabold text-[#2E4D51]">
                      {rate.price40ft ? (
                        <span>
                          20': {rate.price20ft} € / 40': {rate.price40ft} €
                        </span>
                      ) : (
                        <span>
                          {rate.pricePerKg} € / kg
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#526A6D]">
                      +{rate.bunkerSurcharge} {rate.mode === 'air' ? '€/kg' : '€'}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`text-xs font-bold ${
                        rate.congestionStatus.includes('Baixa') || rate.congestionStatus.includes('Baja')
                          ? 'text-emerald-700'
                          : rate.congestionStatus.includes('Normal')
                          ? 'text-[#8A6C44]'
                          : 'text-[#8B2635]'
                      }`}>
                        {localizeCongestionStatus(rate.congestionStatus, lang)}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => onSelectRouteForQuote(rate)}
                        className="px-3 py-1.5 text-xs font-bold text-[#2E4D51] bg-[#C8AB83]/20 hover:bg-[#C8AB83] hover:text-[#2E4D51] border border-[#C8AB83]/60 rounded-lg transition-all cursor-pointer"
                      >
                        {tx('Cotitzar DUA', 'Cotizar DUA', 'Quote SAD')}
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Visual Spotlights on Global Shipping */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          
          <div className="rounded-xl overflow-hidden border border-[#36575C]/15 bg-white shadow-xs flex flex-col sm:flex-row items-stretch">
            <div className="sm:w-1/2 p-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#8A6C44] uppercase tracking-wider block mb-1">
                  {tx('Línies Marítimes Regulars', 'Líneas Marítimas Regulares', 'Scheduled Ocean Lines')}
                </span>
                <h4 className="font-bold text-[#2E4D51] text-base mb-2">
                  {tx('Àsia i Amèrica cap a la Mediterrània', 'Asia y América hacia el Mediterráneo', 'Asia & Americas to the Mediterranean')}
                </h4>
                <p className="text-xs text-[#354C4F] leading-relaxed mb-4">
                  {tx(
                    'Despatx d\'avançada DUA marítim abans de l\'arribada del vaixell amb assignació de moll garantida.',
                    'Despacho anticipado DUA marítimo antes de la llegada del buque con asignación de muelle garantizada.',
                    'Pre-arrival ocean SAD clearance prior to vessel berthing with guaranteed terminal release.'
                  )}
                </p>
              </div>
              <div className="text-xs font-mono text-[#526A6D]">
                {tx('Acords amb MSC, Maersk, CMA CGM i COSCO', 'Acuerdos con MSC, Maersk, CMA CGM y COSCO', 'Agreements with MSC, Maersk, CMA CGM & COSCO')}
              </div>
            </div>
            <div className="sm:w-1/2 min-h-[160px]">
              <img
                src="https://images.unsplash.com/photo-1724597500306-a4cbb7d1324e?auto=format&fit=crop&w=1400&q=85"
                alt={tx(
                  'Buc portacontenidors de transport marítim internacional en ruta oceànica',
                  'Buque portacontenedores de transporte marítimo internacional en ruta oceánica',
                  'International container vessel sailing on ocean freight route'
                )}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#36575C]/15 bg-white shadow-xs flex flex-col sm:flex-row items-stretch">
            <div className="sm:w-1/2 p-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#8A6C44] uppercase tracking-wider block mb-1">
                  {tx('Càrrega Aèria Crítica', 'Carga Aérea Crítica', 'Time-Critical Air Cargo')}
                </span>
                <h4 className="font-bold text-[#2E4D51] text-base mb-2">
                  {tx('Aeroports BCN Josep Tarradellas i Madrid Barajas', 'Aeropuertos BCN Josep Tarradellas y Madrid Barajas', 'Barcelona El Prat & Madrid Barajas Airports')}
                </h4>
                <p className="text-xs text-[#354C4F] leading-relaxed mb-4">
                  {tx(
                    'Despatx exprés en menys de 90 minuts per a productes farmacèutics, recanvis industrials i peribles.',
                    'Despacho exprés en menos de 90 minutos para productos farmacéuticos, recambios industriales y perecederos.',
                    'Express customs release under 90 minutes for pharmaceuticals, industrial spares, and perishables.'
                  )}
                </p>
              </div>
              <div className="text-xs font-mono text-[#526A6D]">
                {tx('Homologat IATA i Seguretat Certificada AESA', 'Homologado IATA y Seguridad Certificada AESA', 'IATA Accredited & AESA Aviation Security Certified')}
              </div>
            </div>
            <div className="sm:w-1/2 min-h-[160px]">
              <img
                src="https://images.unsplash.com/photo-1774698050881-4dc5c07c4d7d?auto=format&fit=crop&w=1400&q=85"
                alt={tx(
                  'Avió de càrrega aèria internacional operant amb contenidors ULD a pista',
                  'Avión de carga aérea internacional operando con contenedores ULD en pista',
                  'International cargo aircraft loading ULD containers on airport tarmac'
                )}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
