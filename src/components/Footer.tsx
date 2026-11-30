import React, { useState } from 'react';
import { ShieldCheck, Mail, Phone, ExternalLink, Scale, X } from 'lucide-react';
import { AppView } from './Header';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

type LegalModalTab = 'avis' | 'privacitat' | 'condicions' | null;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [legalModal, setLegalModal] = useState<LegalModalTab>(null);
  const { tx } = useLanguage();

  const spanishLegalLinks = [
    {
      label: tx(
        'AEAT · Seu Electrònica de Duanes',
        'AEAT · Sede Electrónica de Aduanas',
        'AEAT · Spanish Customs e-Portal'
      ),
      url: 'https://sede.agenciatributaria.gob.es/Sede/aduanas.html',
      desc: tx(
        'Agència Estatal d’Administració Tributària',
        'Agencia Estatal de Administración Tributaria',
        'Spanish State Tax Administration Agency'
      ),
    },
    {
      label: tx(
        'BOE · Llei 58/2003 General Tributària',
        'BOE · Ley 58/2003 General Tributaria',
        'BOE · General Tax Act 58/2003'
      ),
      url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186',
      desc: tx(
        'Marc tributari i liquidació duanera a Espanya',
        'Marco tributario y liquidación aduanera en España',
        'Spanish tax & customs assessment framework'
      ),
    },
    {
      label: tx(
        'BOE · Llei 34/2002 (LSSI-CE)',
        'BOE · Ley 34/2002 (LSSI-CE)',
        'BOE · E-Commerce & Digital Act 34/2002'
      ),
      url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758',
      desc: tx(
        'Serveis digitals i comerç electrònic',
        'Servicios digitales y comercio electrónico',
        'Information society & digital trade services'
      ),
    },
    {
      label: tx(
        'COACAB · Col·legi d’Agents de Duanes',
        'COACAB · Colegio de Agentes de Aduanas',
        'COACAB · Licensed Customs Brokers Bar'
      ),
      url: 'https://coacab.com',
      desc: tx(
        'Col·legi Oficial de Representants Duaners',
        'Colegio Oficial de Representantes Aduaneros',
        'Official Association of Customs Representatives'
      ),
    },
    {
      label: tx(
        'Consell General de l’Advocacia Espanyola',
        'Consejo General de la Abogacía Española',
        'General Council of Spanish Lawyers'
      ),
      url: 'https://www.abogacia.es',
      desc: tx(
        'Organització col·legial dels despatxos legals',
        'Organización colegial de los despachos legales',
        'Regulatory council for Spanish law firms'
      ),
    },
    {
      label: tx(
        'AEPD · Protecció de Dades',
        'AEPD · Protección de Datos',
        'AEPD · Spanish Data Protection Agency'
      ),
      url: 'https://www.aepd.es',
      desc: tx(
        'Agència Espanyola de Protecció de Dades',
        'Agencia Española de Protección de Datos',
        'Data protection supervisory authority in Spain'
      ),
    },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A192F] text-slate-400 text-xs border-t border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          
          {/* Brand Info */}
          <div className="sm:col-span-2 space-y-4">
            <button
              onClick={() => handleNav('home')}
              className="inline-flex items-center gap-3 bg-[#FAF9F6] px-4 py-2.5 rounded-xl border border-[#C5A059]/40 shadow-xs cursor-pointer group hover:border-[#D4AF37] transition-colors text-left"
              aria-label={tx('DESPATXEM - Inici', 'DESPATXEM - Inicio', 'DESPATXEM - Home')}
            >
              <img
                src="/assets/aistudio/DESPATXEM_simbol_DP_transparent_e815376b.png"
                alt="DESPATXEM"
                className="h-10 sm:h-11 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
              />
              <img
                src="/assets/aistudio/DESPATXEM_nom_i_lema_transparent_c0bef9ba.png"
                alt={tx(
                  'DESPATXEM · Solucions Globals de Comerç Internacional',
                  'DESPATXEM · Soluciones Globales de Comercio Internacional',
                  'DESPATXEM · Global International Trade Solutions'
                )}
                className="h-7 sm:h-8 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </button>
            
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              {tx(
                'Agència de duanes col·legiada i operador logístic de comerç exterior. Especialistes en tramitació de DUA telemàtic davant l\'Agència Tributària, gestió de circuits d\'inspecció i multimodalitat internacional.',
                'Agencia de aduanas colegiada y operador logístico de comercio exterior. Especialistas en tramitación de DUA telemático ante la Agencia Tributaria, gestión de circuitos de inspección y multimodalidad internacional.',
                'Licensed customs brokerage and international trade logistics operator. Specialists in electronic SAD filings with Spanish Customs (AEAT), inspection management, and global multimodal freight.'
              )}
            </p>

            <div className="flex items-center gap-2 text-slate-300 text-xs">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>
                {tx(
                  'OEA-F Certificat UE: ES/AEOF/00004901',
                  'OEA-F Certificado UE: ES/AEOF/00004901',
                  'EU AEO-F Certified: ES/AEOF/00004901'
                )}
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-3">
            <div className="font-semibold text-[#D4AF37] uppercase tracking-wider text-[11px]">
              {tx('Navegació', 'Navegación', 'Navigation')}
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Inici', 'Inicio', 'Home')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Serveis Duaners', 'Servicios Aduaneros', 'Customs Services')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('tracking')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Seguiment d\'Enviaments', 'Seguimiento de Envíos', 'Shipment Tracking')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Qui Som', 'Quiénes Somos', 'About Us')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('blog')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Blog de Comerç Exterior', 'Blog de Comercio Exterior', 'Foreign Trade Blog')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Contacte', 'Contacto', 'Contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Tools & Ports */}
          <div className="space-y-3">
            <div className="font-semibold text-[#D4AF37] uppercase tracking-wider text-[11px]">
              {tx('Eines i Delegacions', 'Herramientas y Delegaciones', 'Tools & Offices')}
            </div>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button
                  onClick={() => handleNav('calculator')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Calculadora TARIC i IVA', 'Calculadora TARIC e IVA', 'TARIC & VAT Calculator')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('rates')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Tarifes en Temps Real', 'Tarifas en Tiempo Real', 'Live Freight Rates')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('dashboard')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {tx('Panell B2B d\'Empreses', 'Panel B2B de Empresas', 'B2B Client Dashboard')}
                </button>
              </li>
              <li className="pt-1 text-slate-500">
                {tx('Port de Barcelona · Moll de Ponent', 'Puerto de Barcelona · Muelle de Poniente', 'Port of Barcelona · Ponent Pier')}
              </li>
              <li className="text-slate-500">
                {tx('Port de València · Aeroport BCN', 'Puerto de Valencia · Aeropuerto BCN', 'Port of Valencia · BCN Airport')}
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <div className="font-semibold text-[#D4AF37] uppercase tracking-wider text-[11px]">
              {tx('Atenció Professional OEA', 'Atención Profesional OEA', 'AEO Professional Desk')}
            </div>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>+34 93 223 98 00</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>duanes@despatxem.cat</span>
              </li>
              <li className="text-[11px] text-slate-500 pt-1">
                {tx(
                  'Servei de Guàrdia 24/7 per a Inspeccions Urgents i Aèries',
                  'Servicio de Guardia 24/7 para Inspecciones Urgentes y Aéreas',
                  '24/7 On-Call Desk for Urgent Border & Air Inspections'
                )}
              </li>
              <li className="pt-1">
                <button
                  onClick={() => handleNav('contact')}
                  className="text-[#D4AF37] hover:underline font-semibold cursor-pointer"
                >
                  {tx('Obrir formulari de contacte →', 'Abrir formulario de contacto →', 'Open contact form →')}
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Official Spanish Legal & Customs Directories Strip */}
        <div className="py-6 mb-6 border-y border-[#152E52]">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37] mb-3.5">
            <Scale className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span>
              {tx(
                'Enllaços Legals i Organismes de Despatxos a Espanya',
                'Enlaces Legales y Organismos de Despachos en España',
                'Official Spanish Legal & Customs Regulatory Links'
              )}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {spanishLegalLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-2 p-2.5 rounded-lg bg-[#0F233F]/70 hover:bg-[#152E52] border border-[#152E52] hover:border-[#C5A059]/40 transition-colors group"
              >
                <div>
                  <div className="font-semibold text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                    {link.label}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {link.desc}
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom copyright and interactive legal triggers */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} <span className="font-bold text-slate-300">DESPATX</span><span className="font-bold text-[#D4AF37]">EM</span>{' '}
            {tx(
              'Logística i Comerç Exterior S.L. Tots els drets reservats.',
              'Logística y Comercio Exterior S.L. Todos los derechos reservados.',
              'Logistics & Foreign Trade S.L. All rights reserved.'
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('avis')}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              {tx('Avís Legal (LSSI-CE)', 'Aviso Legal (LSSI-CE)', 'Legal Notice (LSSI-CE)')}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalModal('privacitat')}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              {tx('Política de Privacitat (RGPD)', 'Política de Privacidad (RGPD)', 'Privacy Policy (GDPR)')}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalModal('condicions')}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              {tx('Condicions de Contractació Duanera', 'Condiciones de Contratación Aduanera', 'Customs Terms & Conditions')}
            </button>
          </div>
        </div>

      </div>

      {/* Legal Information Modal (Spain Jurisdiction) */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white text-slate-900 rounded-2xl shadow-2xl border border-[#C5A059]/40 w-full max-w-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 bg-[#0A192F] text-white flex items-center justify-between gap-4 border-b border-[#C5A059]/30">
              <div className="flex items-center gap-2.5">
                <Scale className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-base font-bold">
                  {legalModal === 'avis' && tx(
                    'Avís Legal i Marc Normatiu a Espanya (Llei 34/2002 LSSI-CE)',
                    'Aviso Legal y Marco Normativo en España (Ley 34/2002 LSSI-CE)',
                    'Legal Notice & Spanish Regulatory Framework (Act 34/2002 LSSI-CE)'
                  )}
                  {legalModal === 'privacitat' && tx(
                    'Política de Privacitat i Protecció de Dades (RGPD / LOPDGDD)',
                    'Política de Privacidad y Protección de Datos (RGPD / LOPDGDD)',
                    'Privacy & Data Protection Policy (GDPR / Spanish LOPDGDD)'
                  )}
                  {legalModal === 'condicions' && tx(
                    'Condicions Generals de Representació i Despatx Duaner',
                    'Condiciones Generales de Representación y Despacho Aduanero',
                    'General Terms of Customs Representation & Clearance'
                  )}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-lg bg-[#152E52] hover:bg-[#1e3d6b] text-slate-300 hover:text-white cursor-pointer"
                aria-label={tx('Tancar modal legal', 'Cerrar ventana legal', 'Close legal modal')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-[#333844] leading-relaxed max-h-[75vh] overflow-y-auto">
              {legalModal === 'avis' && (
                <>
                  <p>
                    {tx(
                      'En compliment de la Llei 34/2002, d\'11 de juliol, de Serveis de la Societat de la Informació i de Comerç Electrònic (LSSI-CE), s\'informa que aquesta plataforma web (DESPATXEM) és un projecte de caràcter fictici amb finalitat exclusivament educativa.',
                      'En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa que esta plataforma web (DESPATXEM) es un proyecto de carácter ficticio con finalidad exclusivamente educativa.',
                      'In compliance with Spanish Law 34/2002 (LSSI-CE) on Information Society Services and Electronic Commerce, please note that this web platform (DESPATXEM) is a fictitious project created solely for educational purposes.'
                    )}
                  </p>
                  <p>
                    {tx(
                      'En l\'àmbit real dels despatxos legals i de representació duanera a Espanya, l\'activitat queda subjecta a la supervisió del Departament de Duanes i Impostos Especials de l\'Agència Tributària (AEAT), la Llei 58/2003 General Tributària i el Codi Duaner de la Unió (Reglament UE 952/2013), així com a la col·legiació professional corresponent davant els col·legis oficials d\'agents de duanes o col·legis d\'advocats.',
                      'En el ámbito real de los despachos legales y de representación aduanera en España, la actividad queda sujeta a la supervisión del Departamento de Aduanas e Impuestos Especiales de la Agencia Tributaria (AEAT), la Ley 58/2003 General Tributaria y el Código Aduanero de la Unión (Reglamento UE 952/2013), así como a la colegiación profesional correspondiente ante los colegios oficiales de agentes de aduanas o colegios de abogados.',
                      'In real Spanish legal and customs representation practice, firms operate under the supervision of the Customs Department of the Spanish Tax Agency (AEAT), General Tax Act 58/2003, and the Union Customs Code (Regulation EU 952/2013), as well as mandatory bar registration with official Customs Brokers Associations or Bar Councils.'
                    )}
                  </p>
                </>
              )}
              {legalModal === 'privacitat' && (
                <>
                  <p>
                    {tx(
                      'D\'acord amb el Reglament General de Protecció de Dades (UE) 2016/679 (RGPD) i la Llei Orgànica 3/2018 (LOPDGDD), qualsevol dada introduïda als formularis d\'aquesta web simulada es processa exclusivament al navegador de l\'usuari amb finalitats docents i no s\'emmagatzema ni es cedeix a tercers.',
                      'De acuerdo con el Reglamento General de Protección de Datos (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), cualquier dato introducido en los formularios de esta web simulada se procesa exclusivamente en el navegador del usuario con fines docentes y no se almacena ni se cede a terceros.',
                      'In accordance with the EU General Data Protection Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD), any data entered into this simulated site\'s forms is processed locally in your browser strictly for educational purposes and is never stored or shared with third parties.'
                    )}
                  </p>
                  <p>
                    {tx(
                      'Per a consultes o reclamacions sobre protecció de dades a l\'Estat espanyol, l\'autoritat competent és l\'Agència Espanyola de Protecció de Dades (AEPD).',
                      'Para consultas o reclamaciones sobre protección de datos en España, la autoridad competente es la Agencia Española de Protección de Datos (AEPD).',
                      'For data protection inquiries or claims in Spain, the supervisory authority is the Spanish Data Protection Agency (AEPD).'
                    )}
                  </p>
                </>
              )}
              {legalModal === 'condicions' && (
                <>
                  <p>
                    {tx(
                      'Les operacions reals de despatx duaner a Espanya requereixen l\'atorgament de Representació Duanera (Directa o Indirecta) d\'acord amb els articles 18 i 19 del Codi Duaner de la Unió i l\'autorització telemàtica de despatx a la Seu Electrònica de l\'AEAT.',
                      'Las operaciones reales de despacho aduanero en España requieren el otorgamiento de Representación Aduanera (Directa o Indirecta) de acuerdo con los artículos 18 y 19 del Código Aduanero de la Unión y la autorización telemática de despacho en la Sede Electrónica de la AEAT.',
                      'Real customs clearance operations in Spain require formal Customs Representation (Direct or Indirect) pursuant to Articles 18 and 19 of the Union Customs Code and electronic dispatch authorization on the AEAT Electronic Office.'
                    )}
                  </p>
                  <p>
                    {tx(
                      'Les tarifes, liquidacions del Model 031 i números de DUA mostrats en aquesta plataforma educativa són simulacions orientatives basades en els aranzels vigents de la Unió Europea.',
                      'Las tarifas, liquidaciones del Modelo 031 y números de DUA mostrados en esta plataforma educativa son simulaciones orientativas basadas en los aranceles vigentes de la Unión Europea.',
                      'Tariffs, Form 031 tax assessments, and SAD numbers shown across this educational platform are illustrative simulations based on current European Union duties.'
                    )}
                  </p>
                </>
              )}

              <div className="pt-3 border-t border-slate-200 space-y-2">
                <div className="font-bold text-[#0A192F] uppercase tracking-wider text-[11px]">
                  {tx(
                    'Fonts Oficials de Consulta Legal a Espanya',
                    'Fuentes Oficiales de Consulta Legal en España',
                    'Official Spanish Legal Reference Portals'
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {spanishLegalLinks.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E8F3FC] hover:bg-[#DFEEFB] text-[#0A192F] font-semibold border border-[#0A192F]/15 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="w-3 h-3 text-[#B38F46]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
