import React, { useState, useMemo, useRef, useEffect } from 'react';
import { getTaricDatabase, getCountryLabel } from '../data/localizedData';
import { useLanguage } from '../context/LanguageContext';
import { 
  ArrowRight, Info, Check, ShieldAlert, ChevronDown, 
  Search, Globe, Laptop, Smartphone, Cog, Shirt, Apple, Pill, Car, Package 
} from 'lucide-react';

interface TariffCalculatorProps {
  onBookShipmentFromQuote?: (quoteData: any) => void;
}

export const TariffCalculator: React.FC<TariffCalculatorProps> = ({
  onBookShipmentFromQuote,
}) => {
  const { lang, tx, localeCode } = useLanguage();
  const taricDb = useMemo(() => getTaricDatabase(lang), [lang]);

  const calculatorCountries = useMemo(() => [
    { id: 'Xina', name: getCountryLabel('Xina', lang), code: 'CN', flag: '🇨🇳', agreement: tx('Clàusula NMF (OMC)', 'Cláusula NMF (OMC)', 'MFN Clause (WTO)'), ports: 'Shanghai / Ningbo' },
    { id: 'Estats Units', name: getCountryLabel('Estats Units', lang), code: 'US', flag: '🇺🇸', agreement: tx('Estàndard FDA/USDA', 'Estándar FDA/USDA', 'FDA/USDA Standard'), ports: 'New York / Houston' },
    { id: 'Índia', name: getCountryLabel('Índia', lang), code: 'IN', flag: '🇮🇳', agreement: tx('Sistema SPG', 'Sistema SPG', 'GSP Scheme'), ports: 'Nhava Sheva' },
    { id: 'Turquia', name: getCountryLabel('Turquia', lang), code: 'TR', flag: '🇹🇷', agreement: tx('Unió Duanera A.TR (0%)', 'Unión Aduanera A.TR (0%)', 'A.TR Customs Union (0%)'), ports: 'Istanbul / Mersin' },
    { id: 'Regne Unit', name: getCountryLabel('Regne Unit', lang), code: 'GB', flag: '🇬🇧', agreement: tx('Acord TCA post-Brexit', 'Acuerdo TCA post-Brexit', 'Post-Brexit EU-UK TCA'), ports: 'Felixstowe / Dover' },
    { id: 'Japó', name: getCountryLabel('Japó', lang), code: 'JP', flag: '🇯🇵', agreement: tx('EPA UE-Japó', 'EPA UE-Japón', 'EU-Japan EPA'), ports: 'Yokohama / Tokyo' },
    { id: 'Corea del Sud', name: getCountryLabel('Corea del Sud', lang), code: 'KR', flag: '🇰🇷', agreement: tx('TLC UE-Corea', 'TLC UE-Corea', 'EU-Korea FTA'), ports: 'Busan / Incheon' },
    { id: 'Vietnam', name: getCountryLabel('Vietnam', lang), code: 'VN', flag: '🇻🇳', agreement: tx('Acord EVFTA', 'Acuerdo EVFTA', 'EVFTA Agreement'), ports: 'Ho Chi Minh / Cai Mep' },
  ], [lang]);

  const [selectedTaricCode, setSelectedTaricCode] = useState(taricDb[0].code);
  const [declaredValue, setDeclaredValue] = useState<number>(35000);
  const [originCountry, setOriginCountry] = useState('Xina');
  const [transportMode, setTransportMode] = useState<'maritime' | 'air' | 'road'>('maritime');
  const [freightCost, setFreightCost] = useState<number>(2400);
  const [insuranceCost, setInsuranceCost] = useState<number>(180);

  const [isTaricOpen, setIsTaricOpen] = useState(false);
  const [taricSearch, setTaricSearch] = useState('');
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');

  const taricRef = useRef<HTMLDivElement>(null);
  const countryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (taricRef.current && !taricRef.current.contains(e.target as Node)) {
        setIsTaricOpen(false);
      }
      if (countryRef.current && !countryRef.current.contains(e.target as Node)) {
        setIsCountryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentCountryObj = useMemo(() => {
    return calculatorCountries.find(c => c.id === originCountry) || calculatorCountries[0];
  }, [originCountry, calculatorCountries]);

  const filteredCalcTarics = useMemo(() => {
    const q = taricSearch.toLowerCase().trim();
    if (!q) return taricDb;
    return taricDb.filter(t => 
      t.code.toLowerCase().includes(q) || 
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  }, [taricSearch, taricDb]);

  const filteredCalcCountries = useMemo(() => {
    const q = countrySearch.toLowerCase().trim();
    if (!q) return calculatorCountries;
    return calculatorCountries.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.code.toLowerCase().includes(q)
    );
  }, [countrySearch, calculatorCountries]);

  const renderTaricIcon = (code: string) => {
    if (code.startsWith('8471')) return <Laptop className="w-4 h-4 text-[#C5A059]" />;
    if (code.startsWith('8517')) return <Smartphone className="w-4 h-4 text-[#C5A059]" />;
    if (code.startsWith('8428')) return <Cog className="w-4 h-4 text-[#C5A059]" />;
    if (code.startsWith('6109')) return <Shirt className="w-4 h-4 text-[#C5A059]" />;
    if (code.startsWith('6403')) return <Package className="w-4 h-4 text-[#C5A059]" />;
    if (code.startsWith('0802')) return <Apple className="w-4 h-4 text-[#C5A059]" />;
    if (code.startsWith('3004')) return <Pill className="w-4 h-4 text-[#C5A059]" />;
    if (code.startsWith('8708')) return <Car className="w-4 h-4 text-[#C5A059]" />;
    return <Package className="w-4 h-4 text-[#C5A059]" />;
  };

  const currentTaric = useMemo(() => {
    return taricDb.find(t => t.code === selectedTaricCode) || taricDb[0];
  }, [selectedTaricCode, taricDb]);

  const cifValue = declaredValue + freightCost + insuranceCost;
  const dutyRate = currentTaric.dutyRate;
  const dutyAmount = (cifValue * dutyRate) / 100;
  
  const thcFee = transportMode === 'maritime' ? 240 : transportMode === 'air' ? 120 : 80;
  const duaClearanceFee = 79.0;

  const vatBase = cifValue + dutyAmount + thcFee;
  const vatRate = currentTaric.vatRate;
  const vatAmount = (vatBase * vatRate) / 100;

  const totalCustomsLiquidation = dutyAmount + vatAmount;
  const totalOperationCost = totalCustomsLiquidation + thcFee + duaClearanceFee;

  const handleBook = () => {
    if (onBookShipmentFromQuote) {
      onBookShipmentFromQuote({
        originCountry: currentCountryObj.id,
        destinationCountry: 'Espanya (UE)',
        taricCode: currentTaric.code,
        taricDescription: currentTaric.name,
        declaredValue,
        freightCost,
        transportMode,
        dutyAmount,
        vatAmount,
        totalDutiesAndFees: totalOperationCost,
      });
    }
  };

  return (
    <section id="cotitzador" className="py-16 sm:py-20 bg-[#DFEEFB] border-b border-[#0A192F]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#B38F46] mb-2 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C5A059]"></span>
            <span>{tx('Simulador Aranzelari Oficial UE i Despatx', 'Simulador Arancelario Oficial UE y Despacho', 'Official EU Customs & Tariff Simulator')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F] text-balance mb-3">
            {tx(
              'Calculadora de Drets d\'Aranzel, IVA d\'Importació i Despeses Duaneres',
              'Calculadora de Derechos de Arancel, IVA de Importación y Gastos Aduaneros',
              'Import Duty, VAT & Customs Clearance Cost Calculator'
            )}
          </h2>
          <p className="text-sm text-[#333844] leading-relaxed">
            {tx(
              'Coneix amb precisió matemàtica la liquidació tributària oficial del Model 031 abans que la mercaderia arribi a port o aeroport.',
              'Conoce con precisión matemática la liquidación tributaria oficial del Modelo 031 antes de que la mercancía llegue a puerto o aeropuerto.',
              'Forecast your official Form 031 customs tax assessment with precision before your freight arrives at port or airport.'
            )}
          </p>
        </div>

        {/* 2-Column Calculator Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Inputs */}
          <div className="lg:col-span-7 bg-[#F8F9FA] p-6 sm:p-8 rounded-xl border border-[#222630]/15 shadow-xs space-y-6">
            
            {/* Mode Selector */}
            <div>
              <label className="block text-xs font-bold text-[#0A192F] uppercase tracking-wider mb-2">
                {tx('Modalitat de Transport', 'Modalidad de Transporte', 'Transport Mode')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTransportMode('maritime');
                    setFreightCost(2400);
                  }}
                  className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer text-center ${
                    transportMode === 'maritime'
                      ? 'bg-[#0A192F] text-[#D4AF37] border-[#C5A059] shadow-xs'
                      : 'bg-white text-[#333844] border-[#222630]/20 hover:bg-[#EAECEF]'
                  }`}
                >
                  {tx('Marítim (FCL/LCL)', 'Marítimo (FCL/LCL)', 'Ocean (FCL/LCL)')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTransportMode('air');
                    setFreightCost(1150);
                  }}
                  className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer text-center ${
                    transportMode === 'air'
                      ? 'bg-[#0A192F] text-[#D4AF37] border-[#C5A059] shadow-xs'
                      : 'bg-white text-[#333844] border-[#222630]/20 hover:bg-[#EAECEF]'
                  }`}
                >
                  {tx('Aeri Exprés', 'Aéreo Exprés', 'Air Express')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTransportMode('road');
                    setFreightCost(680);
                  }}
                  className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer text-center ${
                    transportMode === 'road'
                      ? 'bg-[#0A192F] text-[#D4AF37] border-[#C5A059] shadow-xs'
                      : 'bg-white text-[#333844] border-[#222630]/20 hover:bg-[#EAECEF]'
                  }`}
                >
                  {tx('Terrestre CMR', 'Terrestre CMR', 'Road CMR')}
                </button>
              </div>
            </div>

            {/* Goods Category / TARIC Code Select */}
            <div className="relative" ref={taricRef}>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-[#0A192F] uppercase tracking-wider flex items-center gap-1.5">
                  <Laptop className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{tx('Codi TARIC / Classificació Mercaderia', 'Código TARIC / Clasificación Mercancía', 'TARIC Code / Goods Classification')}</span>
                </label>
                <span className="text-xs text-[#B38F46] font-semibold">
                  {tx('Aranzel UE:', 'Arancel UE:', 'EU Duty:')} {currentTaric.dutyRate}%
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsTaricOpen(!isTaricOpen);
                  setIsCountryOpen(false);
                }}
                className={`w-full p-3 bg-white rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 shadow-xs group ${
                  isTaricOpen 
                    ? 'border-[#0A192F] ring-2 ring-[#C5A059]/40 bg-slate-50' 
                    : 'border-[#222630]/20 hover:border-[#C5A059] hover:bg-slate-50/60'
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-[#0A192F] text-[#D4AF37] flex items-center justify-center shrink-0">
                    {renderTaricIcon(currentTaric.code)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-[#0A192F]">
                        {currentTaric.code}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        · {currentTaric.category}
                      </span>
                    </div>
                    <div className="text-xs text-slate-900 font-semibold truncate mt-0.5">
                      {currentTaric.name}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 bg-[#0A192F] text-[#D4AF37] rounded">
                    {tx('Aranzel', 'Arancel', 'Duty')} {currentTaric.dutyRate}% · {tx('IVA', 'IVA', 'VAT')} {currentTaric.vatRate}%
                  </span>
                  <ChevronDown className={`w-4 h-4 text-[#C5A059] transition-transform duration-200 ${
                    isTaricOpen ? 'rotate-180' : ''
                  }`} />
                </div>
              </button>

              {isTaricOpen && (
                <div className="absolute z-40 left-0 right-0 mt-1.5 bg-[#0A192F] border-2 border-[#C5A059]/60 rounded-xl shadow-2xl p-1 text-xs text-white divide-y divide-[#222630] animate-in fade-in zoom-in-95 duration-150">
                  <div className="p-2 bg-[#152E52]/80 rounded-t-lg">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={taricSearch}
                        onChange={(e) => setTaricSearch(e.target.value)}
                        placeholder={tx('Cercar codi TARIC o paraula clau...', 'Buscar código TARIC o palabra clave...', 'Search TARIC code or keyword...')}
                        className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#0A192F] border border-[#C5A059]/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="max-h-56 overflow-y-auto divide-y divide-[#222630]/60 p-1">
                    {filteredCalcTarics.map((t) => {
                      const isSelected = t.code === selectedTaricCode;
                      return (
                        <div
                          key={t.code}
                          onClick={() => {
                            setSelectedTaricCode(t.code);
                            setIsTaricOpen(false);
                            setTaricSearch('');
                          }}
                          className={`p-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#152E52] text-[#D4AF37] border-l-4 border-[#D4AF37]'
                              : 'hover:bg-[#152E52]/60 text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded bg-[#0A192F] flex items-center justify-center shrink-0 border border-[#C5A059]/30">
                              {renderTaricIcon(t.code)}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono font-bold text-xs text-[#D4AF37]">{t.code}</span>
                                <span className="text-[10px] text-slate-400">· {t.category}</span>
                              </div>
                              <div className="text-xs text-white truncate font-medium">{t.name}</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono text-[10px] text-emerald-400 font-semibold">
                              {t.dutyRate}%
                            </span>
                            {isSelected && <Check className="w-4 h-4 text-[#D4AF37]" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              
              {currentTaric.requiresInspection && (
                <div className="mt-2.5 flex items-center gap-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-amber-600" />
                  <span>
                    {tx('Aquesta partida requereix control para-aduaner previ:', 'Esta partida requiere control para-aduanero previo:', 'This HS code requires prior border control:')} <strong>{currentTaric.inspectionType}</strong>.
                  </span>
                </div>
              )}
            </div>

            {/* Origin & Destination */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="relative" ref={countryRef}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>{tx('País d\'Origen', 'País de Origen', 'Origin Country')}</span>
                  </label>
                  <span className="text-[10px] font-mono text-[#0A192F] font-bold">
                    [{currentCountryObj.code}]
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsCountryOpen(!isCountryOpen);
                    setIsTaricOpen(false);
                  }}
                  className={`w-full p-2.5 bg-white rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 shadow-xs group ${
                    isCountryOpen 
                      ? 'border-[#0A192F] ring-2 ring-[#C5A059]/40 bg-slate-50' 
                      : 'border-[#222630]/20 hover:border-[#C5A059]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0">{currentCountryObj.flag}</span>
                    <div className="min-w-0">
                      <div className="font-bold text-xs text-[#0A192F]">
                        {currentCountryObj.name} ({currentCountryObj.code})
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {currentCountryObj.ports}
                      </div>
                    </div>
                  </div>

                  <ChevronDown className={`w-3.5 h-3.5 text-[#C5A059] transition-transform duration-200 shrink-0 ${
                    isCountryOpen ? 'rotate-180' : ''
                  }`} />
                </button>

                {isCountryOpen && (
                  <div className="absolute z-40 left-0 right-0 mt-1.5 bg-[#0A192F] border-2 border-[#C5A059]/60 rounded-xl shadow-2xl p-1 text-xs text-white divide-y divide-[#222630] animate-in fade-in zoom-in-95 duration-150">
                    <div className="p-2 bg-[#152E52]/80 rounded-t-lg">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          placeholder={tx('Cercar país...', 'Buscar país...', 'Search country...')}
                          className="w-full pl-8 pr-3 py-1 text-xs bg-[#0A192F] border border-[#C5A059]/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                          autoFocus
                        />
                      </div>
                    </div>

                    <div className="max-h-48 overflow-y-auto divide-y divide-[#222630]/60 p-1">
                      {filteredCalcCountries.map((c) => {
                        const isSelected = c.id === originCountry;
                        return (
                          <div
                            key={c.code}
                            onClick={() => {
                              setOriginCountry(c.id);
                              setIsCountryOpen(false);
                              setCountrySearch('');
                            }}
                            className={`p-2 rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#152E52] text-[#D4AF37] border-l-4 border-[#D4AF37]'
                                : 'hover:bg-[#152E52]/60 text-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-base shrink-0">{c.flag}</span>
                              <div className="min-w-0">
                                <div className="font-bold text-xs">{c.name} ({c.code})</div>
                                <div className="text-[10px] text-slate-400 truncate">{c.agreement}</div>
                              </div>
                            </div>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {tx('Destinació Duanera', 'Destino Aduanero', 'Customs Destination')}
                </label>
                <input
                  type="text"
                  disabled
                  value={tx(
                    'Espanya - UE (Barcelona / València / Algesires)',
                    'España - UE (Barcelona / Valencia / Algeciras)',
                    'Spain - EU (Barcelona / Valencia / Algeciras)'
                  )}
                  className="w-full bg-slate-200/70 border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-700 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Financial Base */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {tx('Valor Factura Mercaderia (€)', 'Valor Factura Mercancía (€)', 'Commercial Invoice Value (€)')}
                </label>
                <input
                  type="number"
                  min="100"
                  step="500"
                  value={declaredValue}
                  onChange={(e) => setDeclaredValue(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {tx('Flet Internacional (€)', 'Flete Internacional (€)', 'International Freight (€)')}
                </label>
                <input
                  type="number"
                  min="0"
                  step="50"
                  value={freightCost}
                  onChange={(e) => setFreightCost(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {tx('Assegurança de Càrrega (€)', 'Seguro de Carga (€)', 'Cargo Insurance (€)')}
                </label>
                <input
                  type="number"
                  min="0"
                  step="20"
                  value={insuranceCost}
                  onChange={(e) => setInsuranceCost(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-200">
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>
                {tx('Valor CIF en duana calculat:', 'Valor CIF en aduana calculado:', 'Calculated CIF customs value:')}{' '}
                <strong>{cifValue.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €</strong>{' '}
                {tx('(Base per al càlcul de drets d\'aranzel).', '(Base para el cálculo de derechos de arancel).', '(Taxable base for customs duty).')}
              </span>
            </div>

          </div>

          {/* Breakdown & Results Card */}
          <div className="lg:col-span-5 bg-[#0A192F] text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-[#C5A059]/30">
            
            <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-4 mb-5">
              <div>
                <span className="text-xs uppercase font-mono text-[#D4AF37] block tracking-wider font-bold">
                  {tx('Liquidació Estimada DUA', 'Liquidación Estimada DUA', 'Estimated SAD Assessment')}
                </span>
                <span className="text-lg font-bold text-white">
                  {tx('Model 031 i Honoraris', 'Modelo 031 y Honorarios', 'Form 031 & Brokerage')}
                </span>
              </div>
              <span className="text-xs px-2.5 py-1 rounded bg-[#152E52] border border-[#C5A059]/30 text-[#E5C07B] font-mono font-bold">
                {currentCountryObj.name} → ESBCN
              </span>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm">
              <div className="flex justify-between items-center text-slate-300">
                <span>{tx('Valor en Duana (Base CIF)', 'Valor en Aduana (Base CIF)', 'Customs Value (CIF Base)')}</span>
                <span className="font-mono tabular-nums text-white font-medium">
                  {cifValue.toLocaleString(localeCode, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <span className="flex items-center gap-1.5">
                  {tx(`Drets d'Aranzel (${dutyRate}%)`, `Derechos de Arancel (${dutyRate}%)`, `Customs Duty (${dutyRate}%)`)}
                  <span className="text-xs text-[#C5A059] font-mono">TARIC</span>
                </span>
                <span className="font-mono tabular-nums text-white font-medium">
                  {dutyAmount.toLocaleString(localeCode, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <span className="flex items-center gap-1.5">
                  {tx(`IVA d'Importació (${vatRate}%)`, `IVA de Importación (${vatRate}%)`, `Import VAT (${vatRate}%)`)}
                  <span className="text-xs text-[#A0A8B4] font-mono">{tx('Base:', 'Base:', 'Base:')} {vatBase.toFixed(0)}€</span>
                </span>
                <span className="font-mono tabular-nums text-white font-medium">
                  {vatAmount.toLocaleString(localeCode, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-300 pt-2 border-t border-[#C5A059]/15">
                <span>{tx('Despeses de Terminal Portuària (THC)', 'Gastos de Terminal Portuaria (THC)', 'Terminal Handling Charges (THC)')}</span>
                <span className="font-mono tabular-nums text-slate-200">
                  {thcFee.toFixed(2)} €
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <span>
                  {tx('Honoraris Agent de Duanes ', 'Honorarios Agente de Aduanas ', 'Customs Broker Fee ')}
                  <strong className="text-white">DESPATX</strong><strong className="text-[#D4AF37]">EM</strong>
                </span>
                <span className="font-mono tabular-nums text-[#D4AF37] font-semibold">
                  {duaClearanceFee.toFixed(2)} €
                </span>
              </div>

              <div className="pt-4 mt-2 border-t border-[#C5A059]/30 flex justify-between items-baseline">
                <div>
                  <span className="text-xs text-[#C5A059] uppercase tracking-wider block font-bold">
                    {tx('Total Previsió de Fons', 'Total Provisión de Fondos', 'Total Estimated Disbursement')}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#D4AF37] tabular-nums">
                    {totalOperationCost.toLocaleString(localeCode, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                  </span>
                </div>
                <div className="text-right text-xs text-slate-300 font-mono">
                  {tx('Tributs:', 'Tributos:', 'Taxes:')} {totalCustomsLiquidation.toFixed(0)} €
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#C5A059]/20 space-y-3">
              <button
                type="button"
                onClick={handleBook}
                className="w-full py-3 px-4 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-[#0A192F] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md border border-[#B38F46]"
              >
                {tx('Contractar Despatx amb Aquesta Cotització', 'Contratar Despacho con Esta Cotización', 'Book Customs Clearance with This Quote')}
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-slate-300 text-center leading-normal">
                {tx(
                  'Generació de número d\'expedient immediat amb assignació d\'agent oficial OEA col·legiat.',
                  'Generación de número de expediente inmediato con asignación de agente oficial OEA colegiado.',
                  'Instant dossier creation with an assigned AEO licensed customs broker.'
                )}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
