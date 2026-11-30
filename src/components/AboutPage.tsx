import React from 'react';
import { CertificationsAndTrust } from './CertificationsAndTrust';
import { useLanguage } from '../context/LanguageContext';
import { 
  Award, Users, Landmark, Cpu, ArrowRight, 
  Globe2, Anchor, Scale 
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (view: 'home' | 'services' | 'about' | 'contact' | 'blog' | 'dashboard' | 'calculator' | 'rates') => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { tx } = useLanguage();

  const teamMembers = [
    {
      name: 'Marta Puig i Reig',
      role: tx(
        'Directora d\'Operacions Duaneres i OEA',
        'Directora de Operaciones Aduaneras y OEA',
        'Director of Customs Operations & AEO'
      ),
      license: tx(
        'Agent de Duanes Col·legiada BCN #1428',
        'Agente de Aduanas Colegiada BCN #1428',
        'Licensed Customs Broker BCN #1428'
      ),
      specialty: tx(
        'Despatxos d\'alta complexitat, representació directa davant l\'AEAT i auditories de conformitat OEA-F.',
        'Despachos de alta complejidad, representación directa ante la AEAT y auditorías de conformidad OEA-F.',
        'High-complexity clearances, direct AEAT customs representation, and AEO-F compliance audits.'
      ),
      experience: tx('19 anys d\'experiència', '19 años de experiencia', '19 years experience'),
    },
    {
      name: 'Oriol Vidal i Serra',
      role: tx(
        'Responsable d\'Inspeccions PIF i SOIVRE',
        'Responsable de Inspecciones PIF y SOIVRE',
        'Head of BCP & SOIVRE Border Inspections'
      ),
      license: tx(
        'Tècnic Superior en Comerç Internacional',
        'Técnico Superior en Comercio Internacional',
        'Senior International Trade Specialist'
      ),
      specialty: tx(
        'Coordinació presencial a terminals BEST i APM per a desbloqueig de circuits taronja i vermell.',
        'Coordinación presencial en terminales BEST y APM para desbloqueo de circuitos naranja y rojo.',
        'On-site coordination at BEST and APM terminals for fast Orange & Red Channel resolution.'
      ),
      experience: tx('14 anys d\'experiència', '14 años de experiencia', '14 years experience'),
    },
    {
      name: 'Laia Ferrer i Mas',
      role: tx(
        'Cap d\'Assessoria Fiscal i Classificació TARIC',
        'Jefa de Asesoría Fiscal y Clasificación TARIC',
        'Head of Customs Tax Advisory & TARIC'
      ),
      license: tx(
        'Economista i Auditora Duanera UE',
        'Economista y Auditora Aduanera UE',
        'Economist & EU Customs Auditor'
      ),
      specialty: tx(
        'Enginyeria aranzelària, acords preferencials EUR.1/REX, diferiment d\'IVA i règims especials ADT.',
        'Ingeniería arancelaria, acuerdos preferenciales EUR.1/REX, diferimiento de IVA y regímenes especiales ADT.',
        'Tariff engineering, EUR.1/REX preferential origin agreements, VAT deferral, and ADT bonded regimes.'
      ),
      experience: tx('12 anys d\'experiència', '12 años de experiencia', '12 years experience'),
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* Corporate Hero Banner */}
      <section className="bg-[#2E4D51] text-white py-14 sm:py-20 border-b border-[#C8AB83]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EEC584]">
                <Landmark className="w-4 h-4 text-[#EEC584]" />
                <span>{tx('Qui Som · Empresa Col·legiada des de 1998', 'Quiénes Somos · Empresa Colegiada desde 1998', 'About Us · Chartered Firm Since 1998')}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance leading-tight">
                {tx(
                  'Agència de Duanes i Comerç Exterior amb ADN Tecnològic',
                  'Agencia de Aduanas y Comercio Exterior con ADN Tecnológico',
                  'Customs Brokerage & Foreign Trade with Tech-First DNA'
                )}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {tx('A ', 'En ', 'At ')}
                <strong className="text-white">DESPATX</strong><strong className="text-[#EEC584]">EM</strong>
                {tx(
                  ' combinem més de dues dècades de rigor jurídic portuari amb un motor digital predictiu. El nostre propòsit és eliminar l\'opacitat dels tràmits internacionals i donar a les empreses control absolut sobre la seva cadena de subministrament.',
                  ' combinamos más de dos décadas de rigor jurídico portuario con un motor digital predictivo. Nuestro propósito es eliminar la opacidad de los trámites internacionales y dar a las empresas control absoluto sobre su cadena de suministro.',
                  ', we combine over two decades of port legal rigor with a predictive digital engine. Our mission is to eliminate opacity in international procedures and give importers full control over their supply chain.'
                )}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#C8AB83]/40 shadow-lg bg-[#55868C]">
                <img
                  src="https://images.unsplash.com/photo-1758518728154-d10275e0515e?auto=format&fit=crop&w=1400&q=85"
                  alt={tx(
                    'Centre d\'operacions de comerç internacional i coordinació portuària DESPATXEM',
                    'Centro de operaciones de comercio internacional y coordinación portuaria DESPATXEM',
                    'DESPATXEM international trade operations center and port coordination'
                  )}
                  className="w-full h-60 sm:h-72 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* 4 Corporate Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            <div className="p-5 rounded-xl bg-[#55868C]/60 border border-[#C8AB83]/25">
              <Scale className="w-5 h-5 text-[#EEC584] mb-3" />
              <div className="font-bold text-sm text-white mb-1">{tx('Seguretat Jurídica', 'Seguridad Jurídica', 'Legal Certainty')}</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {tx(
                  'Representació duanera directa certificada sota el Codi Duaner de la Unió (CAU).',
                  'Representación aduanera directa certificada bajo el Código Aduanero de la Unión (CAU).',
                  'Certified direct customs representation under the EU Union Customs Code (UCC).'
                )}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#55868C]/60 border border-[#C8AB83]/25">
              <Cpu className="w-5 h-5 text-[#EEC584] mb-3" />
              <div className="font-bold text-sm text-white mb-1">{tx('Pre-auditoria Digital', 'Pre-auditoría Digital', 'Digital Pre-Audit')}</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {tx(
                  'Validació automàtica de factures, packing lists i codis TARIC abans de l\'embarcament.',
                  'Validación automática de facturas, packing lists y códigos TARIC antes del embarque.',
                  'Automated verification of invoices, packing lists, and TARIC codes pre-shipment.'
                )}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#55868C]/60 border border-[#C8AB83]/25">
              <Anchor className="w-5 h-5 text-[#EEC584] mb-3" />
              <div className="font-bold text-sm text-white mb-1">{tx('Presència a Moll', 'Presencia en Muelle', 'Quayside Presence')}</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {tx(
                  'Equips propis als ports de Barcelona, València, Algesires i l\'Aeroport del Prat.',
                  'Equipos propios en los puertos de Barcelona, Valencia, Algeciras y el Aeropuerto de El Prat.',
                  'Dedicated on-site teams at Barcelona, Valencia, Algeciras ports, and BCN Airport.'
                )}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#55868C]/60 border border-[#C8AB83]/25">
              <Globe2 className="w-5 h-5 text-[#EEC584] mb-3" />
              <div className="font-bold text-sm text-white mb-1">{tx('Transparència Total', 'Transparencia Total', 'Full Transparency')}</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {tx(
                  'Traçabilitat minut a minut i desglossament exacte del Model 031 sense costos ocults.',
                  'Trazabilidad minuto a minuto y desglose exacto del Modelo 031 sin costes ocultos.',
                  'Minute-by-minute tracking and exact Form 031 duty breakdown with zero hidden fees.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-[#EFF4F4] border-b border-[#2E4D51]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#8A6C44] mb-2 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#C8AB83]" />
                <span>{tx('Equip Directiu i Agents Col·legiats', 'Equipo Directivo y Agentes Colegiados', 'Leadership & Licensed Customs Brokers')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2E4D51] tracking-tight">
                {tx('Especialistes amb llicència oficial al teu servei', 'Especialistas con licencia oficial a tu servicio', 'Chartered trade specialists at your service')}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#526A6D] max-w-md">
              {tx(
                'Cada expedient té assignat un agent titular identificat per garantir resposta immediata davant qualsevol requeriment de l\'AEAT.',
                'Cada expediente tiene asignado un agente titular identificado para garantizar respuesta inmediata ante cualquier requerimiento de la AEAT.',
                'Every customs dossier is assigned a named lead broker for immediate response to any AEAT query.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#C8AB83]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#2E4D51] text-[#EEC584] font-extrabold text-base flex items-center justify-center border border-[#C8AB83]/40">
                      {member.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[#8A6C44]">
                      {member.experience}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#2E4D51]">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#C8AB83] mt-0.5 mb-2">
                    {member.role}
                  </div>
                  <p className="text-xs text-[#354C4F] leading-relaxed mb-4">
                    {member.specialty}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#C8AB83] shrink-0" />
                  <span>{member.license}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CertificationsAndTrust />

      {/* Bottom CTA */}
      <section className="py-14 bg-[#2E4D51] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white">
              {tx('Vols auditar els teus despatxos actuals amb el nostre equip?', '¿Quieres auditar tus despachos actuales con nuestro equipo?', 'Want to audit your current customs flows with our team?')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {tx(
                'Analitzem gratuïtament la teva darrera operació d\'importació per detectar estalvis aranzelaris i reduir retencions.',
                'Analizamos gratuitamente tu última operación de importación para detectar ahorros arancelarios y reducir retenciones.',
                'We offer a complimentary review of your latest import file to uncover duty savings and reduce terminal holds.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3 bg-[#C8AB83] hover:bg-[#EEC584] text-[#2E4D51] rounded-lg text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
            >
              {tx('Contactar amb un Agent', 'Contactar con un Agente', 'Speak with a Broker')}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3 bg-[#55868C] hover:bg-[#477379] text-white border border-[#C8AB83]/40 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              {tx('Veure Catàleg de Serveis', 'Ver Catálogo de Servicios', 'Browse Service Catalog')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
