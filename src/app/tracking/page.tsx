'use client';

import React, { useState } from 'react';
import {
  Search,
  MapPin,
  CalendarClock,
  Navigation,
  Flag,
  CheckCircle2,
  AlertCircle,
  Package,
  Truck,
  ShieldCheck,
  Loader2,
  UserCheck,
  Clock,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/vpv4wozsam1h4';

interface SheetDbShipment {
  tracking_code?: string;
  status?: string;
  estat?: string;
  client_code?: string;
  codi_client?: string;
  origin?: string;
  origen?: string;
  destination?: string;
  desti?: string;
  destí?: string;
  eta?: string;
  data_prevista?: string;
  current_location?: string;
  ubicacio_actual?: string;
  ubicació_actual?: string;
}

interface TimelineVisualState {
  percent: number;
  barColorClass: string;
  badgeClass: string;
  dotColorClass: string;
  activeStepIndex: number;
  isDelivered: boolean;
  isIncident: boolean;
}

function getTimelineState(rawStatus: string): TimelineVisualState {
  const s = rawStatus.trim().toLowerCase();

  // Explicit prompt statuses
  if (s === 'lliurat' || s === 'entregado' || s === 'delivered' || s.includes('tancament')) {
    return {
      percent: 100,
      barColorClass: 'bg-emerald-500',
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      dotColorClass: 'bg-emerald-500',
      activeStepIndex: 2,
      isDelivered: true,
      isIncident: false,
    };
  }

  if (
    s === 'en trànsit' ||
    s === 'en transit' ||
    s === 'en tránsito' ||
    s === 'in transit'
  ) {
    return {
      percent: 50,
      barColorClass: 'bg-blue-600',
      badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
      dotColorClass: 'bg-blue-600',
      activeStepIndex: 1,
      isDelivered: false,
      isIncident: false,
    };
  }

  if (s === 'en magatzem' || s === 'en almacén' || s === 'in warehouse') {
    return {
      percent: 10,
      barColorClass: 'bg-blue-600',
      badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
      dotColorClass: 'bg-blue-600',
      activeStepIndex: 0,
      isDelivered: false,
      isIncident: false,
    };
  }

  // Real SheetDB customs workflow statuses
  if (s.includes('incidènci') || s.includes('incidenci') || s.includes('revisió')) {
    return {
      percent: 50,
      barColorClass: 'bg-amber-500',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      dotColorClass: 'bg-amber-500',
      activeStepIndex: 1,
      isDelivered: false,
      isIncident: true,
    };
  }

  if (s.includes('pagament') || s.includes('aranzelari')) {
    return {
      percent: 80,
      barColorClass: 'bg-blue-600',
      badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
      dotColorClass: 'bg-blue-600',
      activeStepIndex: 1,
      isDelivered: false,
      isIncident: false,
    };
  }

  if (s.includes('presentat') || s.includes('aduana') || s.includes('duana')) {
    return {
      percent: 60,
      barColorClass: 'bg-blue-600',
      badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
      dotColorClass: 'bg-blue-600',
      activeStepIndex: 1,
      isDelivered: false,
      isIncident: false,
    };
  }

  if (s.includes('documentació')) {
    return {
      percent: 35,
      barColorClass: 'bg-blue-600',
      badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
      dotColorClass: 'bg-blue-600',
      activeStepIndex: 1,
      isDelivered: false,
      isIncident: false,
    };
  }

  if (s.includes('pressupost')) {
    return {
      percent: 25,
      barColorClass: 'bg-blue-600',
      badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
      dotColorClass: 'bg-blue-600',
      activeStepIndex: 0,
      isDelivered: false,
      isIncident: false,
    };
  }

  // Default initial warehouse / submitted request state (10%)
  return {
    percent: 10,
    barColorClass: 'bg-blue-600',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    dotColorClass: 'bg-blue-600',
    activeStepIndex: 0,
    isDelivered: false,
    isIncident: false,
  };
}

export default function TrackingPage() {
  const { tx } = useLanguage();
  const [trackingInput, setTrackingInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [shipmentResult, setShipmentResult] = useState<SheetDbShipment | null>(null);

  const performSearch = async (rawCode: string) => {
    const cleanCode = rawCode.trim();
    if (!cleanCode) {
      setShipmentResult(null);
      setErrorMessage(
        tx(
          'Introdueix un codi de seguiment vàlid per iniciar la cerca.',
          'Introduce un código de seguimiento válido para iniciar la búsqueda.',
          'Please enter a valid tracking code to search.'
        )
      );
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setShipmentResult(null);

    try {
      const response = await fetch(
        `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(cleanCode)}`
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: SheetDbShipment[] = await response.json();

      if (!Array.isArray(data) || data.length === 0) {
        setErrorMessage(tx('Codi no trobat', 'Código no encontrado', 'Code not found'));
      } else {
        setShipmentResult(data[0]);
      }
    } catch {
      setErrorMessage(
        tx(
          'No s’ha pogut connectar amb el servidor de seguiment. Torna-ho a provar en uns segons.',
          'No se pudo conectar con el servidor de seguimiento. Inténtalo de nuevo en unos segundos.',
          'Unable to reach the tracking database. Please try again in a moment.'
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(trackingInput);
  };

  const handleQuickExample = (code: string) => {
    setTrackingInput(code);
    performSearch(code);
  };

  const trackingCode = (shipmentResult?.tracking_code || '').trim();
  const statusText = (shipmentResult?.status || shipmentResult?.estat || '').trim();
  const clientCode = (shipmentResult?.client_code || shipmentResult?.codi_client || '').trim();
  const originValue =
    (shipmentResult?.origin || shipmentResult?.origen || '').trim() ||
    tx('Port / Magatzem d’Origen (Pendent)', 'Puerto / Almacén de Origen (Pendiente)', 'Origin Port / Warehouse (Pending)');
  const destinationValue =
    (shipmentResult?.destination || shipmentResult?.desti || shipmentResult?.destí || '').trim() ||
    tx('Barcelona · Terminal Aduanera', 'Barcelona · Terminal Aduanera', 'Barcelona · Customs Terminal');
  const etaValue =
    (shipmentResult?.eta || shipmentResult?.data_prevista || '').trim() ||
    tx('Pendent de confirmació ETA', 'Pendiente de confirmación ETA', 'Pending ETA confirmation');
  const locationValue =
    (
      shipmentResult?.current_location ||
      shipmentResult?.ubicacio_actual ||
      shipmentResult?.ubicació_actual ||
      ''
    ).trim() ||
    statusText ||
    tx('En gestió logística', 'En gestión logística', 'In logistics processing');

  const timeline = getTimelineState(statusText);

  const timelineSteps = [
    {
      label: tx('En magatzem', 'En almacén', 'In warehouse'),
      percentLabel: '10%',
      icon: Package,
    },
    {
      label: tx('En trànsit', 'En tránsito', 'In transit'),
      percentLabel: '50%',
      icon: Truck,
    },
    {
      label: tx('Lliurat', 'Entregado', 'Delivered'),
      percentLabel: '100%',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="bg-[#EFF4F4] min-h-[75vh]">
      {/* Top Corporate Hero / Search Header */}
      <section className="bg-[#2E4D51] text-white py-12 sm:py-16 border-b border-[#C8AB83]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EEC584] mb-3">
            <ShieldCheck className="w-4 h-4 text-[#EEC584]" />
            <span>
              {tx(
                'Connexió Directa · Base de Dades de Seguiment',
                'Conexión Directa · Base de Datos de Seguimiento',
                'Direct Connection · Live Tracking Database'
              )}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            {tx('Localitza el teu enviament', 'Localiza tu envío', 'Track your shipment')}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            {tx(
              'Consulta a l’instant l’estat real, la ubicació i el progrés del teu expedient logístic i duaner introduint el teu codi de seguiment.',
              'Consulta al instante el estado real, la ubicación y el progreso de tu expediente logístico y aduanero introduciendo tu código de seguimiento.',
              'Check the live status, location, and milestone progress of your customs and freight shipment by entering your tracking code.'
            )}
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-xl border border-[#C8AB83]/40 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <div className="relative flex-1 flex items-center">
              <Search className="w-5 h-5 text-[#526A6D] ml-3.5 shrink-0" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder={tx(
                  'Escriu el codi de seguiment (ex: TRK-001)...',
                  'Escribe el código de seguimiento (ej: TRK-001)...',
                  'Enter tracking code (e.g. TRK-001)...'
                )}
                aria-label={tx('Codi de seguiment', 'Código de seguimiento', 'Tracking code')}
                className="w-full px-3 py-3 text-sm sm:text-base text-[#2E4D51] font-medium placeholder:text-slate-400 bg-transparent focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="px-7 py-3 bg-[#2E4D51] hover:bg-[#3B6267] disabled:opacity-70 text-[#EEC584] font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0 shadow-xs border border-[#C8AB83]/40"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{tx('Cercant...', 'Buscando...', 'Searching...')}</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>{tx('Cercar', 'Buscar', 'Search')}</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Live Codes Hint */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
            <span className="text-slate-400">
              {tx('Codis actius de prova:', 'Códigos activos de prueba:', 'Active sample codes:')}
            </span>
            {['TRK-001', 'TRK-004', 'TRK-006', 'TRK-007'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleQuickExample(code)}
                className="px-2.5 py-1 rounded-md bg-[#3B6267] hover:bg-[#55868C] text-[#EEC584] hover:text-white font-mono text-[11px] font-semibold border border-[#C8AB83]/30 transition-colors cursor-pointer"
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results / Error Area */}
      <section className="py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Error Banner */}
          {errorMessage && (
            <div
              role="alert"
              className="bg-red-50 border-2 border-red-300 rounded-2xl p-5 sm:p-6 flex items-center gap-4 text-red-800 shadow-xs"
            >
              <div className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-red-900">
                  {errorMessage}
                </h2>
                <p className="text-xs sm:text-sm text-red-700 mt-0.5">
                  {tx(
                    'Comprova que el codi estigui ben escrit (per exemple, TRK-001) i torna a intentar la consulta.',
                    'Comprueba que el código esté bien escrito (por ejemplo, TRK-001) y vuelve a intentarlo.',
                    'Please check that the code is typed accurately (for example, TRK-001) and try again.'
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Clean Results Card */}
          {shipmentResult && (
            <div className="bg-white rounded-2xl border border-[#2E4D51]/15 shadow-lg overflow-hidden">
              {/* Top Card Bar */}
              <div className="bg-[#2E4D51] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#C8AB83]/30">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#EEC584]">
                    {tx('Expedient Localitzat', 'Expediente Localizado', 'Shipment Found')}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-2xl font-extrabold text-white font-mono tracking-tight">
                      {trackingCode}
                    </span>
                    {clientCode && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#55868C] text-slate-200 text-xs font-mono border border-[#C8AB83]/30">
                        <UserCheck className="w-3.5 h-3.5 text-[#EEC584]" />
                        {tx('Client', 'Cliente', 'Client')}: {clientCode}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold self-start sm:self-center ${timeline.badgeClass}`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${timeline.dotColorClass}`} />
                  <span>{statusText || tx('En procés', 'En proceso', 'In progress')}</span>
                </div>
              </div>

              {/* Visual Progress Bar (Timeline) */}
              <div className="p-6 sm:p-8 bg-slate-50/70 border-b border-slate-200">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#2E4D51]">
                      {tx('Progrés Visual de l’Enviament', 'Progreso Visual del Envío', 'Visual Shipment Timeline')}
                    </h2>
                    <p className="text-xs text-[#526A6D] mt-0.5">
                      {timeline.isDelivered
                        ? tx(
                            'Operació completada i lliurada satisfactòriament.',
                            'Operación completada y entregada satisfactoriamente.',
                            'Operation completed and successfully delivered.'
                          )
                        : timeline.isIncident
                        ? tx(
                            'Expedient en revisió per incidències documentals o duaneres.',
                            'Expediente en revisión por incidencias documentales o aduaneras.',
                            'Dossier under review due to documentation or customs hold.'
                          )
                        : tx(
                            'Seguiment actiu en temps real al circuit logístic.',
                            'Seguimiento activo en tiempo real en el circuito logístico.',
                            'Active real-time tracking across the logistics chain.'
                          )}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-2xl font-extrabold font-mono text-[#2E4D51]">
                      {timeline.percent}%
                    </span>
                  </div>
                </div>

                {/* Progress Bar Track */}
                <div
                  role="progressbar"
                  aria-valuenow={timeline.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={tx('Estat de progrés de l’enviament', 'Estado de progreso del envío', 'Shipment progress')}
                  className="w-full h-4 bg-slate-200 rounded-full overflow-hidden shadow-inner"
                >
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${timeline.barColorClass}`}
                    style={{ width: `${timeline.percent}%` }}
                  />
                </div>

                {/* Milestone Labels */}
                <div className="grid grid-cols-3 gap-2 mt-5">
                  {timelineSteps.map((step, idx) => {
                    const Icon = step.icon;
                    const isCompletedOrCurrent = idx <= timeline.activeStepIndex;
                    return (
                      <div
                        key={step.label}
                        className={`flex flex-col sm:flex-row items-center sm:items-start gap-2 p-3 rounded-xl border transition-colors ${
                          isCompletedOrCurrent
                            ? timeline.isDelivered
                              ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                              : 'bg-white border-blue-200 text-[#2E4D51] shadow-2xs'
                            : 'bg-white/60 border-slate-200 text-slate-400'
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                            isCompletedOrCurrent
                              ? timeline.isDelivered
                                ? 'bg-emerald-500 text-white'
                                : timeline.isIncident && idx === 1
                                ? 'bg-amber-500 text-white'
                                : 'bg-blue-600 text-white'
                              : 'bg-slate-200 text-slate-500'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="text-center sm:text-left leading-tight">
                          <div className="text-xs font-bold">{step.label}</div>
                          <div className="text-[11px] font-mono opacity-75">{step.percentLabel}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4 Key Details Grid */}
              <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="p-4 rounded-xl bg-[#EFF4F4]/55 border border-[#2E4D51]/10 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#2E4D51] text-[#EEC584] flex items-center justify-center shrink-0">
                    <Flag className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#526A6D]">
                      {tx('Origen', 'Origen', 'Origin')}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#2E4D51] mt-0.5">
                      {originValue}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#EFF4F4]/55 border border-[#2E4D51]/10 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#2E4D51] text-[#EEC584] flex items-center justify-center shrink-0">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#526A6D]">
                      {tx('Destí', 'Destino', 'Destination')}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#2E4D51] mt-0.5">
                      {destinationValue}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#EFF4F4]/55 border border-[#2E4D51]/10 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#2E4D51] text-[#EEC584] flex items-center justify-center shrink-0">
                    <CalendarClock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#526A6D]">
                      {tx('Data prevista (ETA)', 'Fecha prevista (ETA)', 'Estimated Arrival (ETA)')}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#2E4D51] mt-0.5 font-mono">
                      {etaValue}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#EFF4F4]/55 border border-[#2E4D51]/10 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#2E4D51] text-[#EEC584] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#526A6D]">
                      {tx('Ubicació actual', 'Ubicación actual', 'Current Location')}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#2E4D51] mt-0.5">
                      {locationValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Initial Empty State Guidance */}
          {!shipmentResult && !errorMessage && !isLoading && (
            <div className="bg-white rounded-2xl border border-[#2E4D51]/10 p-8 text-center space-y-3 shadow-2xs">
              <div className="w-12 h-12 rounded-2xl bg-[#EFF4F4] text-[#2E4D51] flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6 text-[#C8AB83]" />
              </div>
              <h2 className="text-base font-bold text-[#2E4D51]">
                {tx(
                  'Introdueix un codi de seguiment per consultar l’estat',
                  'Introduce un código de seguimiento para consultar el estado',
                  'Enter a tracking code to view live shipment status'
                )}
              </h2>
              <p className="text-xs sm:text-sm text-[#526A6D] max-w-lg mx-auto">
                {tx(
                  'Connectat en temps real amb la base de dades SheetDB per mostrar la fase exacta de tramitació, ubicació i previsió d’arribada.',
                  'Conectado en tiempo real con la base de datos SheetDB para mostrar la fase exacta de tramitación, ubicación y previsión de llegada.',
                  'Connected live to our SheetDB database to display exact customs stage, current location, and ETA.'
                )}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
