import React from 'react';
import { ShieldCheck, Cpu, ExternalLink, Scale, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CertificationsAndTrustProps {
  showFictitiousNotice?: boolean;
}

export const CertificationsAndTrust: React.FC<CertificationsAndTrustProps> = ({
  showFictitiousNotice = false,
}) => {
  const { tx } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-[#E4ECEC] border-b border-[#2E4D51]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top: Certifications & Tech Integration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#8A6C44]">
              {tx('Seguretat Jurídica i Solvència Duanera', 'Seguridad Jurídica y Solvencia Aduanera', 'Legal Certainty & Customs Solvency')}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#2E4D51] text-balance">
              {tx(
                'Operador Econòmic Autoritzat (OEA-F) amb Integració EDI Directa',
                'Operador Económico Autorizado (OEA-F) con Integración EDI Directa',
                'Authorised Economic Operator (AEO-F) with Direct EDI Integration'
              )}
            </h2>
            <p className="text-sm text-[#354C4F] leading-relaxed">
              {tx(
                'El certificat OEA-F (Simplificacions duaneres i Seguretat) atorgat per la Unió Europea ens posiciona com a soci de màxima confiança davant l\'AEAT, reduint la taxa de controls físics i atorgant prioritat absoluta en despatxos.',
                'El certificado OEA-F (Simplificaciones aduaneras y Seguridad) otorgado por la Unión Europea nos posiciona como socio de máxima confianza ante la AEAT, reduciendo la tasa de controles físicos y otorgando prioridad absoluta en despachos.',
                'EU Full AEO-F certification (Customs Simplifications & Security) positions us as a trusted partner before Spanish Customs (AEAT), minimizing physical holds and granting priority lane processing.'
              )}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#2E4D51]/10 shadow-2xs">
                <ShieldCheck className="w-5 h-5 text-[#C8AB83] mb-2" />
                <h4 className="font-bold text-xs text-[#2E4D51] mb-1">
                  {tx('Garantia Global OEA', 'Garantía Global OEA', 'AEO Global Guarantee')}
                </h4>
                <p className="text-[11px] text-slate-600 leading-normal">
                  {tx(
                    'Fiança dipositada davant la Direcció General de Duanes per alliberar la teva càrrega de forma immediata.',
                    'Fianza depositada ante la Dirección General de Aduanas para liberar tu carga de forma inmediata.',
                    'Surety bond lodged with Spanish Customs HQ to release your freight immediately.'
                  )}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#2E4D51]/10 shadow-2xs">
                <Cpu className="w-5 h-5 text-[#C8AB83] mb-2" />
                <h4 className="font-bold text-xs text-[#2E4D51] mb-1">
                  {tx('EDI SOAP / XML Directe', 'EDI SOAP / XML Directo', 'Direct SOAP / XML EDI')}
                </h4>
                <p className="text-[11px] text-slate-600 leading-normal">
                  {tx(
                    'Connexió automatitzada amb els sistemes centrals de l\'Agència Tributària, Portic i Valenciaport.',
                    'Conexión automatizada con los sistemas centrales de la Agencia Tributaria, Portic y Valenciaport.',
                    'Automated API link to Spanish Tax Agency (AEAT), Portic, and Valenciaport PCS.'
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#2E4D51] text-white rounded-2xl p-8 sm:p-10 space-y-6 border border-[#C8AB83]/30">
            <span className="text-xs font-mono text-[#EEC584] uppercase tracking-wider">
              {tx('Xarxa Portuària i Aeroportuària Homologada', 'Red Portuaria y Aeroportuaria Homologada', 'Certified Port & Airport Network')}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {tx('Presència pròpia als punts neuràlgics del comerç exterior', 'Presencia propia en los puntos neurálgicos del comercio exterior', 'On-site presence at Spain’s key foreign trade gateways')}
            </h3>

            <div className="space-y-4 text-xs">
              <div className="pb-3 border-b border-[#55868C] flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-200 block">{tx('Port de Barcelona (ESBCN)', 'Puerto de Barcelona (ESBCN)', 'Port of Barcelona (ESBCN)')}</span>
                  <span className="text-slate-400">Terminal BEST (Hutchison) & Terminal APM Barcelona</span>
                </div>
                <span className="font-mono text-[#EEC584]">{tx('Canal Verd < 45 min', 'Canal Verde < 45 min', 'Green Channel < 45 min')}</span>
              </div>

              <div className="pb-3 border-b border-[#55868C] flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-200 block">{tx('Port de València (ESVLC)', 'Puerto de Valencia (ESVLC)', 'Port of Valencia (ESVLC)')}</span>
                  <span className="text-slate-400">CSP Iberian Terminal & APM Terminals</span>
                </div>
                <span className="font-mono text-[#EEC584]">{tx('PIF Especialitzat', 'PIF Especializado', 'Dedicated BCP Team')}</span>
              </div>

              <div className="pb-3 border-b border-[#55868C] flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-200 block">{tx('Aeroport BCN Josep Tarradellas', 'Aeropuerto BCN Josep Tarradellas', 'Barcelona El Prat Airport (BCN)')}</span>
                  <span className="text-slate-400">{tx('Centre de Càrrega Aèria El Prat (PUM Farmàcia)', 'Centro de Carga Aérea El Prat (PUM Farmacia)', 'Air Cargo Center (AEMPS Pharma Hub)')}</span>
                </div>
                <span className="font-mono text-[#EEC584]">{tx('Servei 24/7 Urgències', 'Servicio 24/7 Urgencias', '24/7 Priority Desk')}</span>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <span className="font-bold text-slate-200 block">{tx('Port d\'Algesires (ESALG)', 'Puerto de Algeciras (ESALG)', 'Port of Algeciras (ESALG)')}</span>
                  <span className="text-slate-400">{tx('Connexió Estret de Gibraltar i Àfrica del Nord', 'Conexión Estrecho de Gibraltar y Norte de África', 'Strait of Gibraltar & North Africa Gateway')}</span>
                </div>
                <span className="font-mono text-[#EEC584]">{tx('Línies Ro-Ro Tànger', 'Líneas Ro-Ro Tánger', 'Tangier Ro-Ro Lanes')}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Concrete Case Studies */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#55868C] mb-1">
                {tx('Evidència i Resultats Empresarials', 'Evidencia y Resultados Empresariales', 'Proven Client Impact')}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2E4D51]">
                {tx('Com ajudem les empreses industrials i exportadores', 'Cómo ayudamos a las empresas industriales y exportadoras', 'How we empower industrial importers and exporters')}
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              {tx('Auditories i mètriques validades 2025-2026', 'Auditorías y métricas validadas 2025-2026', 'Audited operational metrics 2025–2026')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-[#C8AB83]/40 transition-colors flex flex-col justify-between">
              <div>
                <div className="text-2xl font-extrabold text-[#2E4D51] font-mono mb-1">
                  {tx('-65% Temps', '-65% Tiempo', '-65% Lead Time')}
                </div>
                <div className="text-xs font-semibold text-[#8A6C44] mb-3">
                  {tx('Empresa de Components Electrònics · Sant Cugat', 'Empresa de Componentes Electrónicos · Sant Cugat', 'Electronics Manufacturer · Sant Cugat')}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {tx(
                    'Implementació de despatx d\'avançada abans de l\'arribada del vaixell i codificació TARIC exacta sota conveni ITA, eliminant demores a terminal.',
                    'Implementación de despacho anticipado antes de la llegada del buque y codificación TARIC exacta bajo acuerdo ITA, eliminando demoras.',
                    'Implemented pre-arrival SAD clearance and exact ITA TARIC coding, completely eliminating terminal demurrage fees.'
                  )}
                </p>
              </div>
              <div className="text-[11px] text-slate-500 font-mono border-t border-slate-200 pt-3">
                {tx('Volum: 180 TEUs / any des de Shenzhen', 'Volumen: 180 TEUs / año desde Shenzhen', 'Volume: 180 TEUs/year from Shenzhen')}
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-[#C8AB83]/40 transition-colors flex flex-col justify-between">
              <div>
                <div className="text-2xl font-extrabold text-[#2E4D51] font-mono mb-1">
                  {tx('18 Hores PIF', '18 Horas PIF', '18 Hours BCP')}
                </div>
                <div className="text-xs font-semibold text-[#8A6C44] mb-3">
                  {tx('Grup d\'Alimentació i Fruits Secs · Reus', 'Grupo de Alimentación y Frutos Secos · Reus', 'Food & Tree Nut Importer · Reus')}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {tx(
                    'Coordinació anticipada de certificats fitosanitaris i presa de mostres presencial al Port de València, reduint la retenció de 5 dies a 18 hores.',
                    'Coordinación anticipada de certificados fitosanitarios y toma de muestras presencial en el Puerto de Valencia, reduciendo retenciones de 5 días a 18 h.',
                    'Advance phytosanitary coordination and on-site sampling in Valencia reduced hold times from 5 days down to 18 hours.'
                  )}
                </p>
              </div>
              <div className="text-[11px] text-slate-500 font-mono border-t border-slate-200 pt-3">
                {tx('Volum: 45 contenidors refrigerats', 'Volumen: 45 contenedores refrigerados', 'Volume: 45 reefer containers')}
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-[#C8AB83]/40 transition-colors flex flex-col justify-between">
              <div>
                <div className="text-2xl font-extrabold text-[#2E4D51] font-mono mb-1">
                  420.000 €
                </div>
                <div className="text-xs font-semibold text-[#8A6C44] mb-3">
                  {tx('Fabricant de Maquinària Industrial · Terrassa', 'Fabricante de Maquinaria Industrial · Terrassa', 'Industrial Machinery Builder · Terrassa')}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {tx(
                    'Autorització de diferiment d\'IVA a la importació i acolliment a dipòsit duaner ADT, optimitzant la liquiditat i tresoreria de l\'empresa.',
                    'Autorización de diferimiento de IVA a la importación y régimen de depósito aduanero ADT, optimizando la liquidez de la empresa.',
                    'Import VAT deferral authorization combined with bonded ADT warehousing unlocked major working-capital savings.'
                  )}
                </p>
              </div>
              <div className="text-[11px] text-slate-500 font-mono border-t border-slate-200 pt-3">
                {tx('Estalvi de tresoreria financera recurrent', 'Ahorro de tesorería financiera recurrente', 'Recurring working capital optimization')}
              </div>
            </div>

          </div>
        </div>

        {/* Educational / Fictitious Website Notice on Home Page (before legal framework & laws) */}
        {showFictitiousNotice && (
          <div className="bg-white border-2 border-[#C8AB83] rounded-2xl p-5 sm:p-6 flex items-start gap-4 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#2E4D51] text-[#EEC584] flex items-center justify-center shrink-0 mt-0.5">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 text-xs sm:text-sm">
              <h3 className="font-extrabold text-[#2E4D51] uppercase tracking-wide text-xs">
                {tx(
                  'Avís: Web Fictícia amb Finalitat Educativa',
                  'Aviso: Web Ficticia con Finalidad Educativa',
                  'Notice: Fictitious Website for Educational Purposes'
                )}
              </h3>
              <p className="text-[#354C4F] leading-relaxed">
                {tx(
                  'Aquesta plataforma web (DESPATXEM) és un projecte completament fictici i creat amb finalitat exclusivament educativa. Totes les adreces, telèfons, correus electrònics, delegacions, tarifes, càlculs i dades duaneres mostrades són simulades i de demostració, sense validesa comercial ni tràmit oficial davant l\'Agència Tributària (AEAT).',
                  'Esta plataforma web (DESPATXEM) es un proyecto completamente ficticio y creado con finalidad exclusivamente educativa. Todas las direcciones, teléfonos, correos electrónicos, delegaciones, tarifas, cálculos y datos aduaneros mostrados son simulados y de demostración, sin validez comercial ni trámite oficial ante la Agencia Tributaria (AEAT).',
                  'This web platform (DESPATXEM) is a completely fictitious project created exclusively for educational purposes. All addresses, phone numbers, email addresses, offices, rates, calculations, and customs data displayed are simulated for demonstration only, with no commercial validity or official filing before Spanish Customs (AEAT).'
                )}
              </p>
            </div>
          </div>
        )}

        {/* Official Legal & Institutional Links in Spain */}
        <div className="bg-white rounded-2xl border border-[#2E4D51]/15 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#2E4D51] text-[#EEC584] flex items-center justify-center shrink-0">
                <Scale className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#2E4D51]">
                  {tx(
                    'Marc Legal i Portals Oficials de Despatxos a Espanya',
                    'Marco Legal y Portales Oficiales de Despachos en España',
                    'Spanish Legal Framework & Official Regulatory Portals'
                  )}
                </h3>
                <p className="text-xs text-slate-600">
                  {tx(
                    'Accés directe a la legislació tributària, duanera i col·legis professionals reguladors a l\'Estat espanyol.',
                    'Acceso directo a la legislación tributaria, aduanera y colegios profesionales reguladores en España.',
                    'Direct links to Spanish tax & customs statutes and official regulatory bar councils.'
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <a
              href="https://sede.agenciatributaria.gob.es/Sede/aduanas.html"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#EFF4F4]/60 hover:bg-[#EFF4F4] border border-[#2E4D51]/10 hover:border-[#C8AB83] transition-all flex items-start justify-between gap-2 group"
            >
              <div>
                <div className="font-bold text-[#2E4D51] group-hover:text-[#8A6C44] transition-colors">
                  {tx('AEAT · Duanes i Impostos Especials', 'AEAT · Aduanas e Impuestos Especiales', 'AEAT · Spanish Customs & Excise')}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  {tx(
                    'Seu Electrònica oficial per a DUA i autoritzacions de despatx.',
                    'Sede Electrónica oficial para DUA y autorizaciones de despacho.',
                    'Official electronic portal for SAD filings and clearance authorizations.'
                  )}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#C8AB83] shrink-0 mt-0.5" />
            </a>

            <a
              href="https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#EFF4F4]/60 hover:bg-[#EFF4F4] border border-[#2E4D51]/10 hover:border-[#C8AB83] transition-all flex items-start justify-between gap-2 group"
            >
              <div>
                <div className="font-bold text-[#2E4D51] group-hover:text-[#8A6C44] transition-colors">
                  {tx('BOE · Llei 58/2003 General Tributària', 'BOE · Ley 58/2003 General Tributaria', 'BOE · General Tax Act 58/2003')}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  {tx(
                    'Text consolidat regulador del deute duaner i procediments fiscals.',
                    'Texto consolidado regulador de la deuda aduanera y procedimientos fiscales.',
                    'Consolidated statutory framework for customs debt and tax assessments.'
                  )}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#C8AB83] shrink-0 mt-0.5" />
            </a>

            <a
              href="https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#EFF4F4]/60 hover:bg-[#EFF4F4] border border-[#2E4D51]/10 hover:border-[#C8AB83] transition-all flex items-start justify-between gap-2 group"
            >
              <div>
                <div className="font-bold text-[#2E4D51] group-hover:text-[#8A6C44] transition-colors">
                  {tx('BOE · Llei 34/2002 (LSSI-CE)', 'BOE · Ley 34/2002 (LSSI-CE)', 'BOE · Digital Trade Act 34/2002')}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  {tx(
                    'Marc legal espanyol de serveis digitals i contractació electrònica.',
                    'Marco legal español de servicios digitales y contratación electrónica.',
                    'Spanish legal framework for digital services and electronic contracting.'
                  )}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#C8AB83] shrink-0 mt-0.5" />
            </a>

            <a
              href="https://coacab.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#EFF4F4]/60 hover:bg-[#EFF4F4] border border-[#2E4D51]/10 hover:border-[#C8AB83] transition-all flex items-start justify-between gap-2 group"
            >
              <div>
                <div className="font-bold text-[#2E4D51] group-hover:text-[#8A6C44] transition-colors">
                  {tx('COACAB · Agents de Duanes Barcelona', 'COACAB · Agentes de Aduanas Barcelona', 'COACAB · Barcelona Customs Brokers Bar')}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  {tx(
                    'Col·legi Oficial de Representants Duaners i Comerç Exterior.',
                    'Colegio Oficial de Representantes Aduaneros y Comercio Exterior.',
                    'Official Association of Licensed Customs Representatives.'
                  )}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#C8AB83] shrink-0 mt-0.5" />
            </a>

            <a
              href="https://www.abogacia.es"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#EFF4F4]/60 hover:bg-[#EFF4F4] border border-[#2E4D51]/10 hover:border-[#C8AB83] transition-all flex items-start justify-between gap-2 group"
            >
              <div>
                <div className="font-bold text-[#2E4D51] group-hover:text-[#8A6C44] transition-colors">
                  {tx('Consell General de l’Advocacia Espanyola', 'Consejo General de la Abogacía Española', 'General Council of Spanish Lawyers')}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  {tx(
                    'Cens de despatxos legals, normativa col·legial i assistència jurídica.',
                    'Censo de despachos legales, normativa colegial y asistencia jurídica.',
                    'Spanish Bar Council directory, professional rules & legal practice.'
                  )}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#C8AB83] shrink-0 mt-0.5" />
            </a>

            <a
              href="https://www.aepd.es"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#EFF4F4]/60 hover:bg-[#EFF4F4] border border-[#2E4D51]/10 hover:border-[#C8AB83] transition-all flex items-start justify-between gap-2 group"
            >
              <div>
                <div className="font-bold text-[#2E4D51] group-hover:text-[#8A6C44] transition-colors">
                  {tx('AEPD · Agència Protecció de Dades', 'AEPD · Agencia Protección de Datos', 'AEPD · Data Protection Agency')}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  {tx(
                    'Compliment RGPD i LOPDGDD per a empreses i despatxos a Espanya.',
                    'Cumplimiento RGPD y LOPDGDD para empresas y despachos en España.',
                    'GDPR & Spanish LOPDGDD data protection compliance for firms.'
                  )}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#C8AB83] shrink-0 mt-0.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
