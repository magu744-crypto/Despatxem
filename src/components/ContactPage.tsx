import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  ShieldCheck, Building2, Anchor, Plane, GraduationCap 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ContactPageProps {
  onShowNotification?: (message: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onShowNotification }) => {
  const { tx } = useLanguage();
  const [companyName, setCompanyName] = useState('');
  const [eoriOrNif, setEoriOrNif] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topicKey, setTopicKey] = useState('dua');
  const [message, setMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const offices = [
    {
      city: tx('Barcelona · Seu Central i Port', 'Barcelona · Sede Central y Puerto', 'Barcelona · HQ & Port Office'),
      address: tx(
        'Moll de Ponent, Edifici Tersaco, Despatx 204 · 08039 Barcelona',
        'Muelle de Poniente, Edificio Tersaco, Despacho 204 · 08039 Barcelona',
        'Moll de Ponent, Edifici Tersaco, Office 204 · 08039 Barcelona'
      ),
      phone: '+34 93 223 98 00',
      hours: tx('Dl - Dv: 07:30 – 20:00 · Guàrdia PIF 24/7', 'Lun - Vie: 07:30 – 20:00 · Guardia PIF 24/7', 'Mon - Fri: 07:30 – 20:00 · 24/7 BCP Desk'),
      specialty: tx(
        'Terminals BEST, APM, Zona Franca (ADT) i Aeroport BCN',
        'Terminales BEST, APM, Zona Franca (ADT) y Aeropuerto BCN',
        'BEST, APM Terminals, Free Trade Zone (ADT) & BCN Airport'
      ),
      icon: <Anchor className="w-4 h-4 text-[#EEC584]" />,
    },
    {
      city: tx('València · Delegació Portuària', 'Valencia · Delegación Portuaria', 'Valencia · Port Branch'),
      address: tx(
        'Moll de la Xina s/n, Edifici de Serveis Portuaris · 46024 València',
        'Muelle de la Xina s/n, Edificio de Servicios Portuarios · 46024 Valencia',
        'Muelle de la Xina s/n, Port Services Building · 46024 Valencia'
      ),
      phone: '+34 96 314 22 90',
      hours: tx('Dl - Dv: 08:00 – 19:30', 'Lun - Vie: 08:00 – 19:30', 'Mon - Fri: 08:00 – 19:30'),
      specialty: tx(
        'CSP Iberian Terminal, controls fitosanitaris i agroalimentaris',
        'CSP Iberian Terminal, controles fitosanitarios y agroalimentarios',
        'CSP Iberian Terminal, phytosanitary & agri-food inspections'
      ),
      icon: <Building2 className="w-4 h-4 text-[#EEC584]" />,
    },
    {
      city: tx('Aeroport BCN El Prat · Càrrega Aèria', 'Aeropuerto BCN El Prat · Carga Aérea', 'BCN El Prat Airport · Air Cargo'),
      address: tx(
        'Centre de Càrrega Aèria, Nau 4B · 08820 El Prat de Llobregat',
        'Centro de Carga Aérea, Nave 4B · 08820 El Prat de Llobregat',
        'Air Cargo Center, Bay 4B · 08820 El Prat de Llobregat'
      ),
      phone: '+34 93 298 44 10',
      hours: tx('Servei Urgent 24 hores / 365 dies', 'Servicio Urgente 24 horas / 365 días', 'Urgent Service 24 hours / 365 days'),
      specialty: tx(
        'Mercaderia urgent, farmacèutica AEMPS i recanvis industrials AOG',
        'Mercancía urgente, farmacéutica AEMPS y recambios industriales AOG',
        'Priority cargo, AEMPS pharma cold-chain & AOG industrial spares'
      ),
      icon: <Plane className="w-4 h-4 text-[#EEC584]" />,
    },
  ];

  const topics = [
    { key: 'dua', label: tx('Despatx DUA Importació / Exportació', 'Despacho DUA Importación / Exportación', 'Import / Export SAD Clearance') },
    { key: 'pif', label: tx('Urgència Canal Taronja / Vermell / PIF', 'Urgencia Canal Naranja / Rojo / PIF', 'Urgent Orange / Red Channel / BCP') },
    { key: 'taric', label: tx('Classificació TARIC i Aranzels UE', 'Clasificación TARIC y Aranceles UE', 'TARIC Classification & EU Duties') },
    { key: 'adt', label: tx('Dipòsit Duaner ADT i Zona Franca', 'Depósito Aduanero ADT y Zona Franca', 'ADT Bonded Warehouse & Free Zone') },
    { key: 'b2b', label: tx('Alta d\'Empresa al Portal B2B OEA', 'Alta de Empresa en el Portal B2B OEA', 'Corporate Onboarding for B2B AEO Portal') },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !email.trim() || !message.trim()) return;

    const ticket = `INC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedTicket(ticket);
    if (onShowNotification) {
      onShowNotification(
        tx(
          `Consulta registrada (${ticket}). Un agent OEA et respondrà en menys de 2 hores.`,
          `Consulta registrada (${ticket}). Un agente OEA te responderá en menos de 2 horas.`,
          `Inquiry logged (${ticket}). An AEO broker will respond within 2 hours.`
        )
      );
    }
  };

  return (
    <div className="bg-[#EFF4F4]">
      {/* Header Banner */}
      <section className="bg-[#2E4D51] text-white py-12 sm:py-16 border-b border-[#C8AB83]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EEC584]">
              <Phone className="w-4 h-4 text-[#EEC584]" />
              <span>{tx('Atenció Directa amb Agents Col·legiats', 'Atención Directa con Agentes Colegiados', 'Direct Support from Licensed Brokers')}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {tx('Contacte i Assessorament Duaner', 'Contacto y Asesoramiento Aduanero', 'Contact & Customs Advisory')}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {tx(
                'Tens una mercaderia bloquejada en circuit taronja o vermell, necessites classificar una nova partida TARIC o vols activar el diferiment d\'IVA? Escriu-nos i t\'assignarem un agent especialista de manera immediata.',
                '¿Tienes una mercancía bloqueada en circuito naranja o rojo, necesitas clasificar una nueva partida TARIC o quieres activar el diferimiento de IVA? Escríbenos y te asignaremos un agente especialista de forma inmediata.',
                'Have freight held in an orange or red channel, need to classify a new TARIC code, or want to enable import VAT deferral? Write to us and we will assign a specialist immediately.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Educational / Fictitious Project Notice */}
      <section className="pt-8 sm:pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-[#C8AB83] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs">
            <div className="w-9 h-9 rounded-lg bg-[#2E4D51] text-[#EEC584] flex items-center justify-center shrink-0 mt-0.5">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs sm:text-sm">
              <h2 className="font-extrabold text-[#2E4D51] uppercase tracking-wide text-xs">
                {tx(
                  'Avís: Web Fictícia amb Finalitat Educativa',
                  'Aviso: Web Ficticia con Finalidad Educativa',
                  'Notice: Fictitious Website for Educational Purposes'
                )}
              </h2>
              <p className="text-[#354C4F] leading-relaxed">
                {tx(
                  'Aquesta plataforma web (DESPATXEM) és un projecte completament fictici i creat amb finalitat exclusivament educativa. Totes les adreces, telèfons, correus electrònics, delegacions, tarifes i dades duaneres mostrades són simulades; l\'enviament del formulari genera únicament una confirmació local de demostració sense validesa comercial ni tràmit oficial davant l\'AEAT.',
                  'Esta plataforma web (DESPATXEM) es un proyecto completamente ficticio y creado con finalidad exclusivamente educativa. Todas las direcciones, teléfonos, correos electrónicos, delegaciones, tarifas y datos aduaneros mostrados son simulados; el envío del formulario genera únicamente una confirmación local de demostración sin validez comercial ni trámite oficial ante la AEAT.',
                  'This web platform (DESPATXEM) is a completely fictitious project created exclusively for educational purposes. All addresses, phone numbers, email addresses, offices, rates, and customs data displayed are simulated; submitting the form generates only a local demo confirmation with no commercial validity or official filing before Spanish Customs (AEAT).'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#2E4D51] mb-1">
              {tx('Sol·licitud de Consulta o Pressupost Tancat', 'Solicitud de Consulta o Presupuesto Cerrado', 'Advisory Inquiry or Fixed Quote Request')}
            </h2>
            <p className="text-xs text-[#526A6D] mb-6">
              {tx(
                'Compromís de resposta tècnica per part d\'un agent col·legiat en menys de 120 minuts laborables.',
                'Compromiso de respuesta técnica por parte de un agente colegiado en menos de 120 minutos laborables.',
                'Guaranteed technical response from a licensed customs broker within 120 business minutes.'
              )}
            </p>

            {submittedTicket ? (
              <div className="p-6 rounded-xl bg-[#2E4D51] text-white border border-[#C8AB83]/40 space-y-4">
                <div className="flex items-center gap-2.5 text-[#EEC584] font-bold text-base">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{tx('Sol·licitud enviada correctament', 'Solicitud enviada correctamente', 'Request submitted successfully')}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {tx('Hem registrat la consulta per a ', 'Hemos registrado la consulta para ', 'We have logged the inquiry for ')}
                  <strong className="text-white">{companyName}</strong>
                  {tx(' amb el codi de seguiment ', ' con el código de seguimiento ', ' under tracking ID ')}
                  <strong className="font-mono text-[#EEC584]">{submittedTicket}</strong>.{' '}
                  {tx('Hem enviat còpia de confirmació a ', 'Hemos enviado copia de confirmación a ', 'A confirmation copy was simulated for ')}
                  <strong className="text-white">{email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedTicket(null);
                    setMessage('');
                  }}
                  className="px-4 py-2 bg-[#C8AB83] hover:bg-[#EEC584] text-[#2E4D51] rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  {tx('Enviar una altra consulta', 'Enviar otra consulta', 'Submit another inquiry')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#2E4D51] mb-1.5">
                      {tx('Empresa / Raó Social *', 'Empresa / Razón Social *', 'Company / Legal Name *')}
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={tx('Ex: Bio-Tech Catalunya S.L.', 'Ej: Bio-Tech Catalunya S.L.', 'e.g. Mediterranean Tech S.L.')}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-[#2E4D51] focus:outline-none focus:ring-2 focus:ring-[#2E4D51] focus:border-[#C8AB83]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#2E4D51] mb-1.5">
                      {tx('NIF / Codi EORI (Opcional)', 'NIF / Código EORI (Opcional)', 'Tax ID / EORI Number (Optional)')}
                    </label>
                    <input
                      type="text"
                      value={eoriOrNif}
                      onChange={(e) => setEoriOrNif(e.target.value)}
                      placeholder={tx('Ex: ESB64910291', 'Ej: ESB64910291', 'e.g. ESB64910291')}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 font-mono text-[#2E4D51] focus:outline-none focus:ring-2 focus:ring-[#2E4D51] focus:border-[#C8AB83]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#2E4D51] mb-1.5">
                      {tx('Correu Electrònic Corporatiu *', 'Correo Electrónico Corporativo *', 'Corporate Email *')}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tx('operacions@empresa.cat', 'operaciones@empresa.es', 'trade@company.com')}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-[#2E4D51] focus:outline-none focus:ring-2 focus:ring-[#2E4D51] focus:border-[#C8AB83]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#2E4D51] mb-1.5">
                      {tx('Telèfon de Contacte', 'Teléfono de Contacto', 'Phone Number')}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+34 600 000 000"
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-[#2E4D51] focus:outline-none focus:ring-2 focus:ring-[#2E4D51] focus:border-[#C8AB83]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#2E4D51] mb-1.5">
                    {tx('Àrea de Consulta Duanera', 'Área de Consulta Aduanera', 'Customs Inquiry Area')}
                  </label>
                  <select
                    value={topicKey}
                    onChange={(e) => setTopicKey(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-[#2E4D51] focus:outline-none focus:ring-2 focus:ring-[#2E4D51] focus:border-[#C8AB83]"
                  >
                    {topics.map((tp) => (
                      <option key={tp.key} value={tp.key}>
                        {tp.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#2E4D51] mb-1.5">
                    {tx('Detalls de l\'Operació o Consulta *', 'Detalles de la Operación o Consulta *', 'Shipment or Inquiry Details *')}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={tx(
                      'Indica\'ns origen/destí, tipus de mercaderia, Incoterm o número de contenidor/DUA si ja el tens...',
                      'Indícanos origen/destino, tipo de mercancía, Incoterm o número de contenedor/DUA si ya dispones de él...',
                      'Tell us origin/destination, cargo description, Incoterm, or container/SAD reference if available...'
                    )}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2.5 text-[#2E4D51] focus:outline-none focus:ring-2 focus:ring-[#2E4D51] focus:border-[#C8AB83]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-[#C8AB83] shrink-0" />
                    <span>{tx('Confidencialitat garantida sota secret professional OEA.', 'Confidencialidad garantizada bajo secreto profesional OEA.', 'Confidentiality guaranteed under AEO professional privilege.')}</span>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#C8AB83] hover:bg-[#EEC584] text-[#2E4D51] font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <Send className="w-4 h-4" />
                    {tx('Enviar Sol·licitud', 'Enviar Solicitud', 'Send Request')}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Guard Line + Offices */}
          <div className="lg:col-span-5 space-y-5">
            
            <div className="bg-[#2E4D51] text-white rounded-2xl p-6 border border-[#C8AB83]/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#EEC584] font-bold">
                  {tx('Guàrdia Duanera 24/7', 'Guardia Aduanera 24/7', '24/7 Customs On-Call Desk')}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {tx('Operatiu Ara', 'Operativo Ahora', 'Active Now')}
                </span>
              </div>
              <h3 className="text-lg font-bold">
                {tx('Atenció Urgent a Terminals i Aeroport', 'Atención Urgente en Terminales y Aeropuerto', 'Priority Port & Airport Support')}
              </h3>
              <div className="space-y-2.5 text-xs text-slate-300 pt-1">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#EEC584] shrink-0" />
                  <span className="font-mono font-bold text-white text-sm">+34 93 223 98 00</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#EEC584] shrink-0" />
                  <span className="font-mono text-white">duanes@despatxem.cat</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {offices.map((office, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 p-5 space-y-2 hover:border-[#C8AB83]/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#2E4D51] flex items-center justify-center shrink-0">
                      {office.icon}
                    </div>
                    <h4 className="font-bold text-sm text-[#2E4D51]">
                      {office.city}
                    </h4>
                  </div>
                  <div className="text-xs text-[#354C4F] flex items-start gap-2 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C8AB83] shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </div>
                  <div className="text-xs text-[#526A6D] flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C8AB83] shrink-0" />
                    <span>{office.hours}</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#2E4D51] bg-slate-50 p-2 rounded border border-slate-100 mt-1">
                    {office.specialty}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
