import React, { useState, useRef, useEffect, useMemo } from 'react';
import { getTaricDatabase, getCountryLabel } from '../data/localizedData';
import { useLanguage } from '../context/LanguageContext';
import { 
  Sparkles, CheckCircle2, AlertTriangle, ShieldCheck, 
  ArrowRight, Search, ChevronDown, Check, Globe, Laptop, 
  Smartphone, Cog, Shirt, Apple, Pill, Car, Package, Zap
} from 'lucide-react';

interface PredictiveComplianceCheckerProps {
  onStartClearanceWithConfig?: (config: any) => void;
}

interface CountryMeta {
  id: string;
  name: string;
  code: string;
  flag: string;
  region: string;
  tradeAgreement: string;
  ports: string;
  transitDays: string;
  riskKey: 'very_low' | 'low' | 'moderate';
  riskLevelLabel: string;
}

export const PredictiveComplianceChecker: React.FC<PredictiveComplianceCheckerProps> = ({
  onStartClearanceWithConfig,
}) => {
  const { lang, tx } = useLanguage();
  const taricDb = useMemo(() => getTaricDatabase(lang), [lang]);

  const countriesList: CountryMeta[] = useMemo(() => [
    {
      id: 'Xina',
      name: getCountryLabel('Xina', lang),
      code: 'CN',
      flag: '🇨🇳',
      region: tx('Àsia Oriental', 'Asia Oriental', 'East Asia'),
      tradeAgreement: tx('Clàusula NMF (OMC) · Alta intensitat duanera', 'Cláusula NMF (OMC) · Alta intensidad aduanera', 'WTO MFN Clause · High customs scrutiny'),
      ports: 'Yangshan, Ningbo, Shenzhen',
      transitDays: tx('22-26 dies', '22-26 días', '22-26 days'),
      riskKey: 'moderate',
      riskLevelLabel: tx('Moderat', 'Moderado', 'Moderate'),
    },
    {
      id: 'Estats Units',
      name: getCountryLabel('Estats Units', lang),
      code: 'US',
      flag: '🇺🇸',
      region: tx('Amèrica del Nord', 'América del Norte', 'North America'),
      tradeAgreement: tx('Normativa transatlàntica · Validació FDA/USDA', 'Normativa transatlántica · Validación FDA/USDA', 'Transatlantic rules · FDA/USDA check'),
      ports: 'New York, Savannah, Houston',
      transitDays: tx('10-14 dies', '10-14 días', '10-14 days'),
      riskKey: 'low',
      riskLevelLabel: tx('Baix', 'Bajo', 'Low'),
    },
    {
      id: 'Índia',
      name: getCountryLabel('Índia', lang),
      code: 'IN',
      flag: '🇮🇳',
      region: tx('Àsia Meridional', 'Asia Meridional', 'South Asia'),
      tradeAgreement: tx('Sistema SPG · Requisits tèxtils i químics', 'Sistema SPG · Requisitos textiles y químicos', 'EU GSP Scheme · Textile & chemical rules'),
      ports: 'Nhava Sheva (JNPT), Mundra',
      transitDays: tx('16-20 dies', '16-20 días', '16-20 days'),
      riskKey: 'moderate',
      riskLevelLabel: tx('Moderat', 'Moderado', 'Moderate'),
    },
    {
      id: 'Turquia',
      name: getCountryLabel('Turquia', lang),
      code: 'TR',
      flag: '🇹🇷',
      region: tx('Mediterrani Oriental', 'Mediterráneo Oriental', 'Eastern Med'),
      tradeAgreement: tx('Unió Duanera A.TR (0% aranzel industrial)', 'Unión Aduanera A.TR (0% arancel industrial)', 'A.TR Customs Union (0% industrial duty)'),
      ports: 'Ambarli Istanbul, Izmir, Mersin',
      transitDays: tx('4-6 dies', '4-6 días', '4-6 days'),
      riskKey: 'low',
      riskLevelLabel: tx('Baix', 'Bajo', 'Low'),
    },
    {
      id: 'Regne Unit',
      name: getCountryLabel('Regne Unit', lang),
      code: 'GB',
      flag: '🇬🇧',
      region: tx('Europa No-UE', 'Europa No-UE', 'Non-EU Europe'),
      tradeAgreement: tx('Acord TCA post-Brexit · Declaració REX', 'Acuerdo TCA post-Brexit · Declaración REX', 'Post-Brexit EU-UK TCA · REX Statement'),
      ports: 'Felixstowe, Southampton, Dover',
      transitDays: tx('2-4 dies', '2-4 días', '2-4 days'),
      riskKey: 'low',
      riskLevelLabel: tx('Baix', 'Bajo', 'Low'),
    },
    {
      id: 'Japó',
      name: getCountryLabel('Japó', lang),
      code: 'JP',
      flag: '🇯🇵',
      region: tx('Àsia Oriental', 'Asia Oriental', 'East Asia'),
      tradeAgreement: tx('Acord Associació Econòmica UE-Japó (EPA)', 'Acuerdo Asociación Económica UE-Japón (EPA)', 'EU-Japan Economic Partnership (EPA)'),
      ports: 'Yokohama, Tokyo, Kobe',
      transitDays: tx('24-28 dies', '24-28 días', '24-28 days'),
      riskKey: 'very_low',
      riskLevelLabel: tx('Molt Baix', 'Muy Bajo', 'Very Low'),
    },
    {
      id: 'Corea del Sud',
      name: getCountryLabel('Corea del Sud', lang),
      code: 'KR',
      flag: '🇰🇷',
      region: tx('Àsia Oriental', 'Asia Oriental', 'East Asia'),
      tradeAgreement: tx('TLC UE-Corea · Preferència telemàtica', 'TLC UE-Corea · Preferencia telemática', 'EU-South Korea FTA · E-preference'),
      ports: 'Busan, Incheon, Gwangyang',
      transitDays: tx('22-25 dies', '22-25 días', '22-25 days'),
      riskKey: 'very_low',
      riskLevelLabel: tx('Molt Baix', 'Muy Bajo', 'Very Low'),
    },
    {
      id: 'Vietnam',
      name: getCountryLabel('Vietnam', lang),
      code: 'VN',
      flag: '🇻🇳',
      region: tx('Sud-est Asiàtic', 'Sudeste Asiático', 'Southeast Asia'),
      tradeAgreement: tx('Acord EVFTA amb desgravació aranzelària', 'Acuerdo EVFTA con desgravación arancelaria', 'EU-Vietnam FTA tariff reduction'),
      ports: 'Cai Mep, Ho Chi Minh, Hai Phong',
      transitDays: tx('20-24 dies', '20-24 días', '20-24 days'),
      riskKey: 'moderate',
      riskLevelLabel: tx('Moderat', 'Moderado', 'Moderate'),
    },
  ], [lang]);

  const presetScenarios = useMemo(() => [
    {
      label: tx('Electrònica Xina', 'Electrónica China', 'China Electronics'),
      badge: tx('Canal Verd 98%', 'Canal Verde 98%', 'Green Channel 98%'),
      country: 'Xina',
      taric: '8471.30.00.00',
    },
    {
      label: tx('Maquinària EUA', 'Maquinaria EE.UU.', 'USA Machinery'),
      badge: tx('Aranzel 1,7%', 'Arancel 1,7%', '1.7% Duty'),
      country: 'Estats Units',
      taric: '8428.39.90.00',
    },
    {
      label: tx('Tèxtil Índia', 'Textil India', 'India Textiles'),
      badge: tx('Requereix SOIVRE', 'Requiere SOIVRE', 'Requires SOIVRE'),
      country: 'Índia',
      taric: '6109.10.00.10',
    },
    {
      label: tx('Fruits Secs Turquia', 'Frutos Secos Turquía', 'Turkey Tree Nuts'),
      badge: tx('Control PIF Fito', 'Control PIF Fito', 'BCP Phyto Check'),
      country: 'Turquia',
      taric: '0802.12.90.00',
    },
    {
      label: tx('Farmàcia Japó', 'Farmacia Japón', 'Japan Pharma'),
      badge: tx('Sanitat AEMPS', 'Sanidad AEMPS', 'AEMPS Health'),
      country: 'Japó',
      taric: '3004.90.00.00',
    },
  ], [lang]);

  const [originCountry, setOriginCountry] = useState('Xina');
  const [selectedTaric, setSelectedTaric] = useState(taricDb[0].code);
  const [hasCommercialInvoice, setHasCommercialInvoice] = useState(true);
  const [hasPackingList, setHasPackingList] = useState(true);
  const [hasBillOfLading, setHasBillOfLading] = useState(true);
  const [hasOriginCertificate, setHasOriginCertificate] = useState(true);
  const [hasCeDeclaration, setHasCeDeclaration] = useState(true);
  const [hasLaboratoryAnalysis, setHasLaboratoryAnalysis] = useState(false);

  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [isTaricOpen, setIsTaricOpen] = useState(false);
  const [taricSearch, setTaricSearch] = useState('');

  const countryRef = useRef<HTMLDivElement>(null);
  const taricRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (countryRef.current && !countryRef.current.contains(event.target as Node)) {
        setIsCountryOpen(false);
      }
      if (taricRef.current && !taricRef.current.contains(event.target as Node)) {
        setIsTaricOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentCountry = useMemo(() => {
    return countriesList.find(c => c.id === originCountry) || countriesList[0];
  }, [originCountry, countriesList]);

  const currentTaric = useMemo(() => {
    return taricDb.find(t => t.code === selectedTaric) || taricDb[0];
  }, [selectedTaric, taricDb]);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.toLowerCase().trim();
    if (!q) return countriesList;
    return countriesList.filter(c => 
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q) ||
      c.ports.toLowerCase().includes(q)
    );
  }, [countrySearch, countriesList]);

  const filteredTarics = useMemo(() => {
    const q = taricSearch.toLowerCase().trim();
    if (!q) return taricDb;
    return taricDb.filter(t => 
      t.code.toLowerCase().includes(q) ||
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      (t.inspectionType && t.inspectionType.toLowerCase().includes(q))
    );
  }, [taricSearch, taricDb]);

  let complianceScore = 65;
  if (hasCommercialInvoice) complianceScore += 10;
  if (hasPackingList) complianceScore += 8;
  if (hasBillOfLading) complianceScore += 7;
  if (hasOriginCertificate) complianceScore += 5;
  if (hasCeDeclaration) complianceScore += 5;
  if (currentTaric.requiresInspection) {
    if (hasLaboratoryAnalysis) complianceScore += 5;
    else complianceScore -= 12;
  }
  complianceScore = Math.min(99, Math.max(45, complianceScore));

  const predictedChannel = 
    complianceScore >= 90
      ? tx('Canal Verd (Llevant Immediat)', 'Canal Verde (Levante Inmediato)', 'Green Channel (Immediate Release)')
      : complianceScore >= 75
      ? tx('Canal Taronja (Revisió Documental Prèvia)', 'Canal Naranja (Revisión Documental Previa)', 'Orange Channel (Prior Doc Review)')
      : tx('Canal Vermell (Inspecció Física PIF Recomanada)', 'Canal Rojo (Inspección Física PIF Recomendada)', 'Red Channel (Physical BCP Exam Likely)');

  const greenProbability = Math.min(97, Math.max(15, complianceScore - 3));
  const orangeProbability = Math.max(2, Math.min(45, 100 - greenProbability - (complianceScore < 70 ? 25 : 5)));
  const redProbability = Math.max(1, 100 - greenProbability - orangeProbability);

  const applyScenario = (countryId: string, taricCode: string) => {
    setOriginCountry(countryId);
    setSelectedTaric(taricCode);
    const taricObj = taricDb.find(t => t.code === taricCode);
    if (taricObj?.requiresInspection) {
      setHasLaboratoryAnalysis(true);
    }
  };

  const renderTaricIcon = (code: string) => {
    if (code.startsWith('8471')) return <Laptop className="w-4 h-4 text-[#EEC584]" />;
    if (code.startsWith('8517')) return <Smartphone className="w-4 h-4 text-[#EEC584]" />;
    if (code.startsWith('8428')) return <Cog className="w-4 h-4 text-[#EEC584]" />;
    if (code.startsWith('6109')) return <Shirt className="w-4 h-4 text-[#EEC584]" />;
    if (code.startsWith('6403')) return <Package className="w-4 h-4 text-[#EEC584]" />;
    if (code.startsWith('0802')) return <Apple className="w-4 h-4 text-[#EEC584]" />;
    if (code.startsWith('3004')) return <Pill className="w-4 h-4 text-[#EEC584]" />;
    if (code.startsWith('8708')) return <Car className="w-4 h-4 text-[#EEC584]" />;
    return <Package className="w-4 h-4 text-[#EEC584]" />;
  };

  const getRiskPillClass = (riskKey: CountryMeta['riskKey']) => {
    if (riskKey === 'very_low') return 'bg-emerald-950/60 text-emerald-400 border-emerald-800';
    if (riskKey === 'low') return 'bg-[#2E4D51] text-[#EEC584] border-[#C8AB83]/40';
    return 'bg-amber-950/60 text-amber-300 border-amber-800';
  };

  return (
    <section id="predictiu" className="py-16 sm:py-20 bg-[#2E4D51] text-white border-b border-[#36575C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EEC584] mb-3">
            <Sparkles className="w-4 h-4 text-[#EEC584]" />
            <span>{tx('Motor Duaner Predictiu de Conformitat', 'Motor Aduanero Predictivo de Conformidad', 'Predictive Customs Compliance Engine')}</span>
            <span aria-hidden="true" className="text-[#C8AB83]">·</span>
            <span>{tx('Algoritme de Prevenció de Riscos AEAT', 'Algoritmo de Prevención de Riesgos AEAT', 'AEAT Risk Prevention Algorithm')}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance leading-tight mb-4">
            {tx(
              'Transformem la incertesa burocràtica en un procés transparent i predictible',
              'Transformamos la incertidumbre burocrática en un proceso transparente y predecible',
              'Turning bureaucratic uncertainty into a transparent, predictable workflow'
            )}
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {tx(
              'Abans que la mercaderia surti de la fàbrica d\'origen o arribi a port, el nostre motor predictiu audita els documents comercials, detecta possibles requeriments d\'inspecció i calcula les probabilitats de canal per garantir un despatx net i fluid.',
              'Antes de que la mercancía salga de la fábrica de origen o llegue a puerto, nuestro motor predictivo audita los documentos comerciales, detecta posibles requerimientos de inspección y calcula las probabilidades de canal para garantizar un despacho ágil.',
              'Before cargo leaves origin or reaches port, our predictive engine audits commercial documents, flags border control requirements, and forecasts AEAT channel probabilities for seamless clearance.'
            )}
          </p>
        </div>

        {/* Quick Scenario Presets */}
        <div className="mb-8 p-3.5 bg-[#55868C]/40 rounded-xl border border-[#C8AB83]/20 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#EEC584] shrink-0">
            <Zap className="w-3.5 h-3.5 text-[#EEC584]" />
            <span>{tx('Casos ràpids d\'auditoria:', 'Casos rápidos de auditoría:', 'Quick audit presets:')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {presetScenarios.map((sc, sIdx) => {
              const isCurrent = originCountry === sc.country && selectedTaric === sc.taric;
              return (
                <button
                  key={sIdx}
                  type="button"
                  onClick={() => applyScenario(sc.country, sc.taric)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#C8AB83] text-[#2E4D51] font-bold shadow-xs scale-102 border border-[#EEC584]'
                      : 'bg-[#2E4D51]/80 text-slate-300 hover:text-white border border-[#36575C] hover:border-[#C8AB83]/50'
                  }`}
                >
                  <span>{sc.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isCurrent ? 'bg-[#2E4D51]/20 text-[#2E4D51]' : 'bg-[#2E4D51] text-[#EEC584]'
                  }`}>
                    {sc.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Interactive Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          <div className="lg:col-span-7 bg-[#55868C]/60 rounded-2xl p-6 sm:p-8 border border-[#C8AB83]/20 shadow-md space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#C8AB83]/15">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EEC584]">
                {tx('Paràmetres de l\'Expedició', 'Parámetros de la Expedición', 'Shipment Parameters')}
              </span>
              <span className="text-xs text-[#EEC584] font-mono">
                {tx('Model OEA-F V26.4', 'Modelo OEA-F V26.4', 'AEO-F Model V26.4')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* COUNTRY DROPDOWN */}
              <div className="relative" ref={countryRef}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#C8AB83]" />
                    <span>{tx('País d\'Origen', 'País de Origen', 'Country of Origin')}</span>
                  </label>
                  <span className="text-[10px] font-mono text-[#EEC584]">
                    {tx('Codi ISO:', 'Código ISO:', 'ISO Code:')} {currentCountry.code}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsCountryOpen(!isCountryOpen);
                    setIsTaricOpen(false);
                  }}
                  className={`w-full p-3 bg-[#2E4D51] rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 shadow-xs group ${
                    isCountryOpen 
                      ? 'border-[#EEC584] ring-2 ring-[#EEC584]/30 bg-[#253F43]' 
                      : 'border-[#C8AB83]/40 hover:border-[#EEC584] hover:bg-[#253F43]'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span className="text-2xl shrink-0 filter drop-shadow-xs">
                      {currentCountry.flag}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white group-hover:text-[#EEC584] transition-colors">
                          {currentCountry.name}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-[#2E4D51] text-[#EEC584] border border-[#C8AB83]/30 rounded">
                          {currentCountry.code}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 truncate mt-0.5">
                        {currentCountry.ports.split(',')[0]} · {currentCountry.transitDays}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded border ${getRiskPillClass(currentCountry.riskKey)}`}>
                      {currentCountry.riskLevelLabel}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-[#EEC584] transition-transform duration-200 ${
                      isCountryOpen ? 'rotate-180' : ''
                    }`} />
                  </div>
                </button>

                {isCountryOpen && (
                  <div className="absolute z-50 left-0 right-0 mt-2 bg-[#2E4D51] border-2 border-[#C8AB83]/60 rounded-xl shadow-2xl backdrop-blur-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                    <div className="p-2.5 border-b border-[#36575C] bg-[#55868C]/70">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          placeholder={tx('Cercar país o port d\'origen...', 'Buscar país o puerto de origen...', 'Search country or origin port...')}
                          className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#2E4D51] border border-[#C8AB83]/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-[#EEC584]"
                          autoFocus
                        />
                      </div>
                    </div>

                    <div className="max-h-60 overflow-y-auto divide-y divide-[#36575C]/60 p-1">
                      {filteredCountries.map((c) => {
                        const isSelected = c.id === originCountry;
                        return (
                          <div
                            key={c.code}
                            onClick={() => {
                              setOriginCountry(c.id);
                              setIsCountryOpen(false);
                              setCountrySearch('');
                            }}
                            className={`p-2.5 rounded-lg transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'bg-[#55868C] border-l-4 border-[#EEC584]'
                                : 'hover:bg-[#55868C]/60 hover:border-l-4 hover:border-[#C8AB83]/50'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-xl shrink-0">{c.flag}</span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className={`text-xs font-bold ${isSelected ? 'text-[#EEC584]' : 'text-white'}`}>
                                    {c.name}
                                  </span>
                                  <span className="text-[10px] font-mono text-slate-400">
                                    ({c.code})
                                  </span>
                                  <span className="text-[10px] text-slate-400">
                                    · {c.region}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-300 truncate mt-0.5">
                                  {c.tradeAgreement}
                                </div>
                                <div className="text-[10px] text-[#C8AB83] font-mono mt-0.5">
                                  {c.ports} ({c.transitDays})
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${getRiskPillClass(c.riskKey)}`}>
                                {c.riskLevelLabel}
                              </span>
                              {isSelected && <Check className="w-4 h-4 text-[#EEC584]" />}
                            </div>
                          </div>
                        );
                      })}

                      {filteredCountries.length === 0 && (
                        <div className="py-6 text-center text-xs text-slate-400">
                          {tx('No s\'ha trobat cap país coincident.', 'No se ha encontrado ningún país coincidente.', 'No matching countries found.')}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* TARIC DROPDOWN */}
              <div className="relative" ref={taricRef}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                    <Laptop className="w-3.5 h-3.5 text-[#C8AB83]" />
                    <span>{tx('Partida Aranzelària (TARIC)', 'Partida Arancelaria (TARIC)', 'Tariff Code (TARIC)')}</span>
                  </label>
                  <span className="text-[10px] font-mono text-[#EEC584]">
                    {tx('Aranzel:', 'Arancel:', 'Duty:')} {currentTaric.dutyRate}%
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsTaricOpen(!isTaricOpen);
                    setIsCountryOpen(false);
                  }}
                  className={`w-full p-3 bg-[#2E4D51] rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 shadow-xs group ${
                    isTaricOpen 
                      ? 'border-[#EEC584] ring-2 ring-[#EEC584]/30 bg-[#253F43]' 
                      : 'border-[#C8AB83]/40 hover:border-[#EEC584] hover:bg-[#253F43]'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-9 h-9 rounded-lg bg-[#55868C] border border-[#C8AB83]/40 flex items-center justify-center shrink-0">
                      {renderTaricIcon(currentTaric.code)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-[#EEC584]">
                          {currentTaric.code}
                        </span>
                        {currentTaric.requiresInspection && (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 bg-amber-950 text-amber-300 border border-amber-800 rounded">
                            {tx('CONTROL PIF', 'CONTROL PIF', 'BCP CHECK')}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-white font-medium truncate mt-0.5 group-hover:text-[#EEC584] transition-colors">
                        {currentTaric.name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        {tx('Aranzel', 'Arancel', 'Duty')} {currentTaric.dutyRate}% · {tx('IVA', 'IVA', 'VAT')} {currentTaric.vatRate}%
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <ChevronDown className={`w-4 h-4 text-[#EEC584] transition-transform duration-200 ${
                      isTaricOpen ? 'rotate-180' : ''
                    }`} />
                  </div>
                </button>

                {isTaricOpen && (
                  <div className="absolute z-50 left-0 right-0 mt-2 bg-[#2E4D51] border-2 border-[#C8AB83]/60 rounded-xl shadow-2xl backdrop-blur-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 sm:-left-24 sm:w-[130%]">
                    <div className="p-2.5 border-b border-[#36575C] bg-[#55868C]/70">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={taricSearch}
                          onChange={(e) => setTaricSearch(e.target.value)}
                          placeholder={tx('Cercar codi TARIC (ex: 8471) o descripció...', 'Buscar código TARIC (ej: 8471) o descripción...', 'Search TARIC code (e.g. 8471) or keyword...')}
                          className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#2E4D51] border border-[#C8AB83]/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-[#EEC584]"
                          autoFocus
                        />
                      </div>
                    </div>

                    <div className="max-h-64 overflow-y-auto divide-y divide-[#36575C]/60 p-1">
                      {filteredTarics.map((t) => {
                        const isSelected = t.code === selectedTaric;
                        return (
                          <div
                            key={t.code}
                            onClick={() => {
                              setSelectedTaric(t.code);
                              setIsTaricOpen(false);
                              setTaricSearch('');
                            }}
                            className={`p-2.5 rounded-lg transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'bg-[#55868C] border-l-4 border-[#EEC584]'
                                : 'hover:bg-[#55868C]/60 hover:border-l-4 hover:border-[#C8AB83]/50'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-8 h-8 rounded-lg bg-[#2E4D51] border border-[#C8AB83]/30 flex items-center justify-center shrink-0">
                                {renderTaricIcon(t.code)}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-[#EEC584]">
                                    {t.code}
                                  </span>
                                  <span className="text-[10px] text-slate-400">
                                    · {t.category}
                                  </span>
                                </div>
                                <div className="text-xs text-white font-medium truncate mt-0.5">
                                  {t.name}
                                </div>
                                <div className="flex items-center gap-2 text-[10px] text-slate-300 mt-0.5">
                                  <span className="font-mono text-emerald-400 font-semibold">
                                    {tx('Aranzel:', 'Arancel:', 'Duty:')} {t.dutyRate}%
                                  </span>
                                  <span>·</span>
                                  <span className="font-mono text-slate-300">
                                    {tx('IVA:', 'IVA:', 'VAT:')} {t.vatRate}%
                                  </span>
                                  {t.requiresInspection && (
                                    <>
                                      <span>·</span>
                                      <span className="text-amber-300 font-semibold">
                                        {t.inspectionType?.split('(')[0] || tx('Revisió PIF', 'Revisión PIF', 'BCP Control')}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="shrink-0 pl-2">
                              {isSelected ? (
                                <Check className="w-4 h-4 text-[#EEC584]" />
                              ) : (
                                <span className="text-[10px] text-slate-500 font-mono">
                                  {tx('Seleccionar', 'Seleccionar', 'Select')}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}

                      {filteredTarics.length === 0 && (
                        <div className="py-6 text-center text-xs text-slate-400">
                          {tx('No s\'ha trobat cap partida TARIC coincident.', 'No se ha encontrado ninguna partida TARIC coincidente.', 'No matching TARIC codes found.')}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Checklist of Pre-Validation Documents */}
            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-2.5">
                {tx(
                  'Llista de Verificació Documental Prèvia (Auditoria Automàtica):',
                  'Lista de Verificación Documental Previa (Auditoría Automática):',
                  'Prior Document Verification Checklist (Automated Audit):'
                )}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                
                <button
                  type="button"
                  onClick={() => setHasCommercialInvoice(!hasCommercialInvoice)}
                  className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    hasCommercialInvoice
                      ? 'bg-[#2E4D51] border-[#C8AB83]/60 text-white'
                      : 'bg-[#243D40]/80 border-[#354C4F] text-slate-400'
                  }`}
                >
                  <span>{tx('Factura Comercial amb Incoterm i NIF', 'Factura Comercial con Incoterm y NIF', 'Commercial Invoice with Incoterm & Tax ID')}</span>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${hasCommercialInvoice ? 'text-[#EEC584]' : 'text-slate-600'}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setHasPackingList(!hasPackingList)}
                  className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    hasPackingList
                      ? 'bg-[#2E4D51] border-[#C8AB83]/60 text-white'
                      : 'bg-[#243D40]/80 border-[#354C4F] text-slate-400'
                  }`}
                >
                  <span>{tx('Packing List amb Pes Brut/Net Coincident', 'Packing List con Peso Bruto/Neto Coincidente', 'Packing List with Matching Gross/Net Weight')}</span>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${hasPackingList ? 'text-[#EEC584]' : 'text-slate-600'}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setHasBillOfLading(!hasBillOfLading)}
                  className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    hasBillOfLading
                      ? 'bg-[#2E4D51] border-[#C8AB83]/60 text-white'
                      : 'bg-[#243D40]/80 border-[#354C4F] text-slate-400'
                  }`}
                >
                  <span>{tx('Títol de Transport Original (B/L o AWB)', 'Título de Transporte Original (B/L o AWB)', 'Original Transport Document (B/L or AWB)')}</span>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${hasBillOfLading ? 'text-[#EEC584]' : 'text-slate-600'}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setHasOriginCertificate(!hasOriginCertificate)}
                  className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    hasOriginCertificate
                      ? 'bg-[#2E4D51] border-[#C8AB83]/60 text-white'
                      : 'bg-[#243D40]/80 border-[#354C4F] text-slate-400'
                  }`}
                >
                  <span>{tx('Certificat d\'Origen Preferencial (EUR.1 / ATR)', 'Certificado de Origen Preferencial (EUR.1 / ATR)', 'Preferential Origin Certificate (EUR.1 / ATR)')}</span>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${hasOriginCertificate ? 'text-[#EEC584]' : 'text-slate-600'}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setHasCeDeclaration(!hasCeDeclaration)}
                  className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    hasCeDeclaration
                      ? 'bg-[#2E4D51] border-[#C8AB83]/60 text-white'
                      : 'bg-[#243D40]/80 border-[#354C4F] text-slate-400'
                  }`}
                >
                  <span>{tx('Declaració CE de Conformitat Tècnica', 'Declaración CE de Conformidad Técnica', 'EU Declaration of Technical Conformity (CE)')}</span>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${hasCeDeclaration ? 'text-[#EEC584]' : 'text-slate-600'}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setHasLaboratoryAnalysis(!hasLaboratoryAnalysis)}
                  className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    hasLaboratoryAnalysis
                      ? 'bg-[#2E4D51] border-[#C8AB83]/60 text-white'
                      : 'bg-[#243D40]/80 border-[#354C4F] text-slate-400'
                  }`}
                >
                  <span>{tx('Anàlisi de Laboratori / Fitosanitari Previ', 'Análisis de Laboratorio / Fitosanitario Previo', 'Prior Lab Analysis / Phytosanitary Cert.')}</span>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${hasLaboratoryAnalysis ? 'text-[#EEC584]' : 'text-slate-600'}`} />
                </button>

              </div>
            </div>

            {currentTaric.requiresInspection && (
              <div className="p-3 bg-[#243D40] border border-[#C8AB83]/40 rounded-xl flex items-start gap-3 text-xs text-[#EEC584]">
                <AlertTriangle className="w-4 h-4 text-[#EEC584] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#EEC584] font-semibold mb-0.5">
                    {tx('Alerta Predictiva de Tràmit Para-aduaner:', 'Alerta Predictiva de Trámite Para-aduanero:', 'Predictive Border Inspection Alert:')} {currentTaric.inspectionType}
                  </strong>
                  {tx(
                    'Per evitar bloquejos a terminal, l\'equip de DESPATXEM sol·licita la cita d\'inspecció a la plataforma PUM/SIFITO 48h abans de l\'atracament del vaixell.',
                    'Para evitar bloqueos en terminal, el equipo de DESPATXEM solicita la cita de inspección en la plataforma PUM/SIFITO 48h antes del atraque del buque.',
                    'To prevent port holds, the DESPATXEM team schedules border inspection slots 48h ahead of vessel berthing.'
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Predictive Results */}
          <div className="lg:col-span-5 bg-[#243D40] rounded-2xl p-6 sm:p-8 border border-[#354C4F] flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between border-b border-[#354C4F] pb-4 mb-6">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#A0A8B4] font-mono block">
                    {tx('Índex de Predicció', 'Índice de Predicción', 'Prediction Index')}
                  </span>
                  <span className="text-lg font-bold text-white">
                    {tx('Diagnòstic de Canal AEAT', 'Diagnóstico de Canal AEAT', 'AEAT Channel Forecast')}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-extrabold font-mono text-[#EEC584] tabular-nums">
                    {complianceScore}%
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    {tx('Índex de Fluïdesa', 'Índice de Fluidez', 'Fluidity Score')}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-emerald-400 font-medium">
                      {tx('Probabilitat Canal Verd (Llevant directe)', 'Probabilidad Canal Verde (Levante directo)', 'Green Channel Probability (Instant release)')}
                    </span>
                    <span className="font-mono text-white font-bold">{greenProbability}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#2E4D51] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${greenProbability}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#EEC584] font-medium">
                      {tx('Risc Canal Taronja (Revisió documental)', 'Riesgo Canal Naranja (Revisión documental)', 'Orange Channel Risk (Doc audit)')}
                    </span>
                    <span className="font-mono text-white font-bold">{orangeProbability}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#2E4D51] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#EEC584] rounded-full transition-all duration-500"
                      style={{ width: `${orangeProbability}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-rose-400 font-medium">
                      {tx('Risc Canal Vermell (Inspecció física moll)', 'Riesgo Canal Rojo (Inspección física muelle)', 'Red Channel Risk (Physical inspection)')}
                    </span>
                    <span className="font-mono text-white font-bold">{redProbability}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#2E4D51] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-rose-500 rounded-full transition-all duration-500"
                      style={{ width: `${redProbability}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#2E4D51] border border-[#C8AB83]/30 rounded-xl space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#EEC584] font-bold">
                  <ShieldCheck className="w-4 h-4 text-[#EEC584] shrink-0" />
                  <span>{tx('Pronòstic Predictiu:', 'Pronóstico Predictivo:', 'Predictive Outlook:')} {predictedChannel}</span>
                </div>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {complianceScore >= 90
                    ? tx(
                        'Tota la informació clau és concordant. El nostre sistema transmetrà el DUA com a OEA-F i obtindràs l\'autorització de sortida sense demores a terminal.',
                        'Toda la información clave es concordante. Nuestro sistema transmitirá el DUA como OEA-F y obtendrás la autorización de salida sin demoras en terminal.',
                        'All key shipping data aligns cleanly. We will transmit your SAD under AEO-F status for delay-free port release.'
                      )
                    : complianceScore >= 75
                    ? tx(
                        'Recomanem revisar la concordància de la factura abans de transmetre. L\'equip de DESPATXEM pre-validarà el fitxer per evitar requeriments.',
                        'Recomendamos revisar la concordancia de la factura antes de transmitir. El equipo de DESPATXEM pre-validará el expediente para evitar requerimientos.',
                        'We recommend double-checking invoice consistency before filing. DESPATXEM will pre-audit your dossier to prevent queries.'
                      )
                    : tx(
                        'Atenció: Risc de demora per discrepància o falta de certificats. El nostre agent col·legiat contactarà amb el proveïdor a origen per esmenar-ho.',
                        'Atención: Riesgo de demora por discrepancia o falta de certificados. Nuestro agente colegiado contactará con el proveedor en origen para subsanarlo.',
                        'Warning: Hold risk due to missing certificates or mismatch. Your assigned broker will coordinate directly with the origin supplier.'
                      )}
                </p>
                <div className="text-[10px] text-slate-400 font-mono pt-1">
                  {tx('Temps estimat d\'autorització:', 'Tiempo estimado de autorización:', 'Estimated clearance SLA:')}{' '}
                  <strong className="text-[#EEC584]">
                    {complianceScore >= 90
                      ? tx('< 45 minuts', '< 45 minutos', '< 45 mins')
                      : tx('< 3 hores', '< 3 horas', '< 3 hours')}
                  </strong>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#354C4F]">
              <button
                type="button"
                onClick={() => {
                  if (onStartClearanceWithConfig) {
                    onStartClearanceWithConfig({
                      originCountry: currentCountry.id,
                      taricCode: selectedTaric,
                      complianceScore,
                      predictedChannel,
                    });
                  }
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#C8AB83] hover:bg-[#EEC584] text-[#2E4D51] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md border border-[#8A6C44]"
              >
                {tx('Tramitar DUA amb Pre-auditoria OEA', 'Tramitar DUA con Pre-auditoría OEA', 'File SAD with AEO Pre-Audit')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
