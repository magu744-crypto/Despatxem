import React, { useState, useEffect } from 'react';
import { CustomsShipment } from '../types/customs';
import { useLanguage } from '../context/LanguageContext';
import {
  localizeShipment,
  localizeOperationType,
  localizePredictedChannel,
  localizeDemurrageRisk,
} from '../data/localizedData';
import { 
  X, CheckCircle2, AlertTriangle, FileText, Send, 
  Download, Eye, UserCheck, ShieldCheck, MapPin
} from 'lucide-react';

interface ShipmentDetailModalProps {
  shipment: CustomsShipment | null;
  onClose: () => void;
  onViewOfficialDua: (shipment: CustomsShipment) => void;
}

export const ShipmentDetailModal: React.FC<ShipmentDetailModalProps> = ({
  shipment,
  onClose,
  onViewOfficialDua,
}) => {
  const { lang, tx, localeCode } = useLanguage();
  const [activeTab, setActiveTab] = useState<'timeline' | 'duties' | 'documents' | 'predictive' | 'chat'>('timeline');
  const [downloadedNotice, setDownloadedNotice] = useState<string | null>(null);

  const initialAgentText = tx(
    'Bon dia. Sóc l\'agent de duanes col·legiat assignat al teu expedient. El DUA està registrat telemàticament. Si tens dubtes amb la documentació o el circuit de l\'AEAT, pots escriure\'m per aquí.',
    'Buenos días. Soy el agente de aduanas colegiado asignado a tu expediente. El DUA está registrado telemáticamente. Si tienes dudas con la documentación o el circuito de la AEAT, puedes escribirme por aquí.',
    'Good day. I am the licensed customs broker assigned to your file. Your SAD is filed electronically. If you have any questions about paperwork or the AEAT channel, message me here.'
  );

  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'agent' | 'user'; text: string; time: string }>>([]);
  const [inputMessage, setInputMessage] = useState('');

  useEffect(() => {
    setChatMessages([
      {
        sender: 'agent',
        text: initialAgentText,
        time: '09:15',
      },
    ]);
  }, [lang, shipment?.id]);

  if (!shipment) return null;

  const localized = localizeShipment(shipment, lang);

  const handleDownloadFile = (filename: string) => {
    setDownloadedNotice(
      tx(
        `S'ha preparat la descàrrega simulada del fitxer oficial: ${filename}`,
        `Se ha preparado la descarga simulada del archivo oficial: ${filename}`,
        `Prepared simulated download of official document: ${filename}`
      )
    );
    setTimeout(() => setDownloadedNotice(null), 3500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    const newMsg = {
      sender: 'user' as const,
      text: userText,
      time: new Date().toLocaleTimeString(localeCode, { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setInputMessage('');

    setTimeout(() => {
      let agentReply = tx(
        'Hem rebut el teu missatge. El nostre equip a terminal està revisant la documentació amb l\'administració duanera per garantir el llevant al més aviat possible.',
        'Hemos recibido tu mensaje. Nuestro equipo en terminal está revisando la documentación con la administración aduanera para garantizar el levante lo antes posible.',
        'We have received your message. Our port team is coordinating with Spanish Customs to secure your cargo release as quickly as possible.'
      );
      if (userText.toLowerCase().includes('taronja') || userText.toLowerCase().includes('naranja') || userText.toLowerCase().includes('orange') || userText.toLowerCase().includes('document')) {
        agentReply = tx(
          'Hem presentat el certificat requerit mitjançant registre telemàtic de l\'AEAT. L\'inspector sol validar en una finestra de 2 a 4 hores laborables.',
          'Hemos presentado el certificado requerido mediante registro telemático de la AEAT. El inspector suele validar en una ventana de 2 a 4 horas laborables.',
          'We submitted the requested certificate via AEAT electronic filing. Customs inspectors normally clear these reviews within 2 to 4 business hours.'
        );
      } else if (userText.toLowerCase().includes('factura') || userText.toLowerCase().includes('invoice') || userText.toLowerCase().includes('dua') || userText.toLowerCase().includes('sad')) {
        agentReply = tx(
          'Pots descarregar el DUA oficial autenticat amb Codi Segur de Verificació (CSV) directament des de la pestanya de Documents Oficials.',
          'Puedes descargar el DUA oficial autenticado con Código Seguro de Verificación (CSV) directamente desde la pestaña de Documentos Oficiales.',
          'You can preview or download the official SAD verified with CSV directly from the Official Documents tab.'
        );
      }
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: agentReply,
          time: new Date().toLocaleTimeString(localeCode, { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-[#2E4D51] text-white flex items-start justify-between gap-4 border-b border-[#C8AB83]/30">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#EEC584] mb-1">
              <span>{tx('EXPEDIENT DUANER:', 'EXPEDIENTE ADUANERO:', 'CUSTOMS DOSSIER:')} {localized.trackingNumber}</span>
              <span>·</span>
              <span>{tx('DUA AEAT:', 'DUA AEAT:', 'AEAT SAD:')} {localized.duaNumber}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
              {localizeOperationType(localized.operationType, lang)} · {localized.origin.city} ({localized.origin.code}) → {localized.destination.city} ({localized.destination.code})
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              {tx('Ref. Client:', 'Ref. Cliente:', 'Client Ref:')} {localized.clientRef} · {localized.incoterm} · {localized.packagesCount} {tx('bults', 'bultos', 'packages')} ({localized.grossWeightKg.toLocaleString(localeCode)} kg)
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#55868C] hover:bg-[#477379] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Customs Circuit Status Banner */}
        <div className={`px-6 py-3 border-b flex flex-wrap items-center justify-between gap-4 text-xs ${
          localized.circuit === 'verd'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
            : localized.circuit === 'taronja'
            ? 'bg-amber-50 border-amber-200 text-amber-900'
            : localized.circuit === 'vermell'
            ? 'bg-rose-50 border-rose-200 text-rose-900'
            : 'bg-slate-100 border-slate-200 text-slate-900'
        }`}>
          <div className="flex items-center gap-2 font-medium">
            <span className={`w-3 h-3 rounded-full shrink-0 ${
              localized.circuit === 'verd' ? 'bg-emerald-500' : localized.circuit === 'taronja' ? 'bg-amber-500' : 'bg-rose-500'
            }`} />
            <span>
              <strong>
                {localized.circuit === 'verd'
                  ? tx('Canal Verd (Llevant Concedit):', 'Canal Verde (Levante Concedido):', 'Green Channel (Released):')
                  : localized.circuit === 'taronja'
                  ? tx('Canal Taronja (Revisió Documental):', 'Canal Naranja (Revisión Documental):', 'Orange Channel (Doc Review):')
                  : tx('Canal Vermell (Inspecció Física):', 'Canal Rojo (Inspección Física):', 'Red Channel (Physical Exam):')}
              </strong>{' '}
              {localized.circuitReason}
            </span>
          </div>

          <button
            onClick={() => onViewOfficialDua(localized)}
            className="px-3 py-1 bg-white hover:bg-slate-50 border border-slate-300 hover:border-[#C8AB83] text-[#2E4D51] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer shadow-2xs flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-[#C8AB83]" />
            {tx('Veure DUA Oficial', 'Ver DUA Oficial', 'View Official SAD')}
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="flex items-center gap-5 sm:gap-6 px-4 sm:px-6 border-b border-slate-200 text-xs font-semibold text-slate-600 bg-slate-50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('timeline')}
            className={`py-3 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'timeline' ? 'border-[#2E4D51] text-[#2E4D51]' : 'border-transparent hover:text-[#2E4D51]'
            }`}
          >
            {tx('Traçabilitat i Fites Duaneres', 'Trazabilidad e Hitos Aduaneros', 'Tracking & Customs Milestones')}
          </button>
          <button
            onClick={() => setActiveTab('duties')}
            className={`py-3 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'duties' ? 'border-[#2E4D51] text-[#2E4D51]' : 'border-transparent hover:text-[#2E4D51]'
            }`}
          >
            {tx('Liquidació Tributària (Model 031)', 'Liquidación Tributaria (Modelo 031)', 'Tax Assessment (Form 031)')}
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`py-3 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'documents' ? 'border-[#2E4D51] text-[#2E4D51]' : 'border-transparent hover:text-[#2E4D51]'
            }`}
          >
            {tx('Documents Oficials', 'Documentos Oficiales', 'Official Documents')} ({localized.documents.length})
          </button>
          <button
            onClick={() => setActiveTab('predictive')}
            className={`py-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'predictive' ? 'border-[#2E4D51] text-[#2E4D51]' : 'border-transparent hover:text-[#2E4D51]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8AB83]" />
            {tx('Anàlisi Predictiva', 'Análisis Predictivo', 'Predictive Audit')} ({localized.predictiveAnalysis.complianceScore}%)
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`py-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'chat' ? 'border-[#2E4D51] text-[#2E4D51]' : 'border-transparent hover:text-[#2E4D51]'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 text-[#C8AB83]" />
            {tx('Agent Assignat', 'Agente Asignado', 'Assigned Broker')} ({localized.assignedAgent.name.split(' ')[0]})
          </button>
        </div>

        {/* Tab Content Viewport */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-800">
          
          {activeTab === 'timeline' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pb-2 border-b border-slate-100">
                <span>{tx('Buc / Transport:', 'Buque / Transporte:', 'Vessel / Transport:')} <strong>{localized.vesselOrFlight}</strong></span>
                <span>{tx('Contenidor / B/L:', 'Contenedor / B/L:', 'Container / B/L:')} <strong className="font-mono">{localized.containerOrBillNumber}</strong></span>
              </div>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {localized.timeline.map((event) => (
                  <div key={event.id} className="relative group">
                    <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full border-2 bg-white flex items-center justify-center ${
                      event.completed
                        ? 'border-emerald-600 text-emerald-600'
                        : event.current
                        ? 'border-amber-500 text-amber-500 ring-4 ring-amber-50'
                        : 'border-slate-300 text-slate-300'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        event.completed ? 'bg-emerald-600' : event.current ? 'bg-amber-500 animate-pulse' : 'bg-transparent'
                      }`} />
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          {event.title}
                        </h4>
                        <span className="text-[11px] font-mono text-slate-500">
                          {event.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mb-2">
                        {event.description}
                      </p>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'duties' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="bg-[#2E4D51] text-white rounded-xl p-5 space-y-4 border border-[#C8AB83]/30">
                  <div className="flex justify-between items-start border-b border-[#55868C] pb-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#EEC584] font-mono block">
                        {tx('Agència Tributària · Duanes', 'Agencia Tributaria · Aduanas', 'Spanish Tax Agency · Customs')}
                      </span>
                      <h4 className="font-bold text-sm text-white">
                        {tx('Liquidació d\'Importació Model 031', 'Liquidación de Importación Modelo 031', 'Import Duty Assessment Form 031')}
                      </h4>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded bg-[#55868C] font-mono text-slate-300">
                      {localized.duties.model031Reference}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>{tx('Valor CIF de Mercaderia:', 'Valor CIF de Mercancía:', 'Cargo CIF Customs Value:')}</span>
                      <span className="font-mono tabular-nums text-white">
                        {localized.duties.cifValue.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>{tx('Codi TARIC:', 'Código TARIC:', 'TARIC Code:')}</span>
                      <span className="font-mono text-[#EEC584]">
                        {localized.taricCode}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>{tx('Aranzel Duaner', 'Arancel Aduanero', 'Customs Duty')} ({localized.duties.dutyRatePercent}%):</span>
                      <span className="font-mono tabular-nums text-white">
                        {localized.duties.dutyAmount.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>{tx('IVA d\'Importació', 'IVA de Importación', 'Import VAT')} ({localized.duties.vatRatePercent}%):</span>
                      <span className="font-mono tabular-nums text-white">
                        {localized.duties.vatAmount.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[#55868C] flex justify-between font-bold text-sm text-white">
                      <span>{tx('Total Tributs AEAT:', 'Total Tributos AEAT:', 'Total AEAT Taxes:')}</span>
                      <span className="font-mono tabular-nums text-[#EEC584]">
                        {(localized.duties.dutyAmount + localized.duties.vatAmount).toLocaleString(localeCode, { minimumFractionDigits: 2 })} €
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 text-[11px] text-slate-400 font-mono">
                    {tx('Estat:', 'Estado:', 'Status:')}{' '}
                    {localized.duties.paid
                      ? tx('LIQUIDAT I DOMICILIAT OEA', 'LIQUIDADO Y DOMICILIADO OEA', 'SETTLED & AEO DEBITED')
                      : tx('PENDENT DE VALIDACIÓ', 'PENDIENTE DE VALIDACIÓN', 'PENDING VALIDATION')}
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                  <h4 className="font-bold text-sm text-[#2E4D51] border-b border-slate-200 pb-3">
                    {tx('Despeses de Despatx i Terminal Portuària', 'Gastos de Despacho y Terminal Portuaria', 'Clearance & Port Terminal Fees')}
                  </h4>

                  <div className="space-y-2.5 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>
                        {tx('Honoraris Agent ', 'Honorarios Agente ', 'Brokerage Fee ')}
                        <strong className="font-bold text-[#2E4D51]">DESPATX</strong><strong className="font-bold text-[#C8AB83]">EM</strong> (DUA):
                      </span>
                      <span className="font-mono font-medium text-[#2E4D51]">
                        {localized.duties.customsFee.toFixed(2)} €
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{tx('Manipulació Terminal (THC Port):', 'Manipulación Terminal (THC Puerto):', 'Terminal Handling (Port THC):')}</span>
                      <span className="font-mono font-medium text-[#2E4D51]">
                        {localized.duties.thcTerminalFee.toFixed(2)} €
                      </span>
                    </div>
                    <div className="pt-3 border-t border-slate-200 flex justify-between font-bold text-sm text-[#2E4D51]">
                      <span>{tx('Total Previsió Operativa:', 'Total Previsión Operativa:', 'Total Operational Disbursement:')}</span>
                      <span className="font-mono tabular-nums text-[#C8AB83]">
                        {localized.duties.totalPayable.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs text-slate-600">
                    <p className="font-semibold text-[#2E4D51] mb-1">
                      {tx('Diferiment d\'IVA a la Importació', 'Diferimiento de IVA a la Importación', 'Import VAT Deferral')}
                    </p>
                    {tx(
                      'Com a empresa OEA autoritzada, pots compensar l\'IVA directament a la declaració mensual del Model 303 sense haver de fer el desemborsament previ a la duana.',
                      'Como empresa OEA autorizada, puedes compensar el IVA directamente en la declaración mensual del Modelo 303 sin desembolso previo en aduana.',
                      'As an eligible AEO client, you can offset import VAT directly on your monthly Form 303 return with zero upfront cash outlay at customs.'
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-3">
              {downloadedNotice && (
                <div className="p-3 rounded-xl bg-[#2E4D51] text-[#EEC584] border border-[#C8AB83]/40 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{downloadedNotice}</span>
                </div>
              )}

              {localized.documents.map((doc) => (
                <div key={doc.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-white border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                      <FileText className="w-5 h-5 text-[#C8AB83]" />
                    </div>
                    <div>
                      <h5 className="font-bold text-xs sm:text-sm text-[#2E4D51]">
                        {doc.name}
                      </h5>
                      <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {doc.filename} · {doc.size} · {tx('Carregat:', 'Cargado:', 'Uploaded:')} {doc.uploadedAt}
                      </div>
                      {doc.referenceCode && (
                        <div className="text-[10px] text-[#C8AB83] font-mono mt-0.5">
                          {doc.referenceCode}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {doc.type === 'DUA' ? (
                      <button
                        onClick={() => onViewOfficialDua(localized)}
                        className="px-3 py-1.5 bg-[#2E4D51] hover:bg-[#55868C] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 border border-[#C8AB83]/40 hover:border-[#C8AB83]"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#EEC584]" />
                        {tx('Obrir DUA', 'Abrir DUA', 'Open SAD')}
                      </button>
                    ) : (
                      <button
                        onClick={() => handleDownloadFile(doc.filename)}
                        className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 hover:border-[#C8AB83] text-slate-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {tx('Descarregar', 'Descargar', 'Download')}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'predictive' && (
            <div className="space-y-5 text-xs">
              <div className="p-4 bg-[#2E4D51] text-white rounded-xl flex items-center justify-between border border-[#C8AB83]/30">
                <div>
                  <span className="text-xs text-[#EEC584] font-mono block">
                    {tx('DIAGNÒSTIC PREVENTIU OEA-F', 'DIAGNÓSTICO PREVENTIVO OEA-F', 'PREVENTIVE AEO-F DIAGNOSTICS')}
                  </span>
                  <h4 className="text-sm font-bold text-white mt-0.5">
                    {tx('Canal Assignat:', 'Canal Asignado:', 'Assigned Channel:')} {localizePredictedChannel(localized.predictiveAnalysis.predictedChannel, lang)}
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-1">
                    {tx('Temps estimat de resolució:', 'Tiempo estimado de resolución:', 'Estimated clearance time:')} {localized.predictiveAnalysis.estimatedClearanceTimeMin} {tx('minuts', 'minutos', 'mins')} · {tx('Risc de demora:', 'Riesgo de demora:', 'Demurrage risk:')} {localizeDemurrageRisk(localized.predictiveAnalysis.potentialDemurrageRisk, lang)}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-extrabold font-mono text-[#EEC584]">
                    {localized.predictiveAnalysis.complianceScore}%
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    {tx('Índex de Conformitat', 'Índice de Conformidad', 'Compliance Score')}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                <h5 className="font-bold text-[#2E4D51] text-xs uppercase tracking-wider">
                  {tx('Regles de Validació Duanera Automàtica (AEAT / VUA)', 'Reglas de Validación Aduanera Automática (AEAT / VUA)', 'Automated Customs Compliance Checks (AEAT / VUA)')}
                </h5>

                <div className="space-y-2">
                  {localized.predictiveAnalysis.checkedRules.map((rule, idx) => (
                    <div key={idx} className="p-3 bg-white rounded-lg border border-slate-200 flex items-start gap-2.5">
                      {rule.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="font-bold text-[#2E4D51]">
                          {rule.rule}
                        </div>
                        <div className="text-[11px] text-slate-600 mt-0.5">
                          {rule.note}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-xl text-slate-600 leading-relaxed text-[11px]">
                <strong className="block mb-1">
                  {tx('Garantia de Transparència ', 'Garantía de Transparencia ', 'Transparency Guarantee ')}
                  <span className="text-[#2E4D51]">DESPATX</span><span className="text-[#C8AB83]">EM</span>:
                </strong>
                {tx(
                  'Tots els documents i missatges EDI intercanviats amb l\'Agència Tributària estan signats electrònicament amb certificat de representació directa homologat. En cas de circuit amb revisió documental o física, l\'agent col·legiat assignat actua immediatament per evitar qualsevol paralització de la mercaderia.',
                  'Todos los documentos y mensajes EDI intercambiados con la Agencia Tributaria están firmados electrónicamente con certificado de representación directa homologado. En caso de circuito con revisión documental o física, el agente colegiado actúa de inmediato para evitar paralizaciones.',
                  'All EDI messages exchanged with Spanish Customs are digitally signed under certified direct representation. Whenever documentary or physical inspection is triggered, your assigned licensed broker intervenes immediately.'
                )}
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="flex flex-col h-[340px] border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              
              <div className="p-3 bg-white border-b border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#2E4D51] text-[#EEC584] font-bold flex items-center justify-center text-xs border border-[#C8AB83]/40">
                    {localized.assignedAgent.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <span className="font-bold text-[#2E4D51] block">{localized.assignedAgent.name}</span>
                    <span className="text-[10px] text-slate-500">{localized.assignedAgent.license}</span>
                  </div>
                </div>
                <div className="text-right text-[11px] text-slate-500">
                  <span>{localized.assignedAgent.phone}</span>
                </div>
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col max-w-[80%] ${
                      msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                    }`}
                  >
                    <div
                      className={`px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#2E4D51] text-white rounded-br-xs border border-[#C8AB83]/30'
                          : 'bg-white border border-slate-200 text-slate-800 shadow-2xs rounded-bl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 mt-1">
                      {msg.time}
                    </span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-2.5 bg-white border-t border-slate-200 flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={tx('Escriu a l\'agent de duanes col·legiat...', 'Escribe al agente de aduanas colegiado...', 'Write to your assigned customs broker...')}
                  className="flex-1 px-3 py-1.5 text-xs bg-slate-100 rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2E4D51]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#C8AB83] hover:bg-[#8A6C44] text-[#2E4D51] text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  {tx('Enviar', 'Enviar', 'Send')}
                </button>
              </form>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>
            {tx(
              'Expedient validat per la Direcció General de Duanes i Impostos Especials.',
              'Expediente validado por la Dirección General de Aduanas e Impuestos Especiales.',
              'Dossier validated under the Directorate-General of Customs & Excise framework.'
            )}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#2E4D51] hover:bg-[#55868C] text-white font-semibold rounded-lg transition-colors cursor-pointer border border-[#C8AB83]/40 hover:border-[#C8AB83]"
          >
            {tx('Tancar', 'Cerrar', 'Close')}
          </button>
        </div>

      </div>
    </div>
  );
};
