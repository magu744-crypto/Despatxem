import React, { useState } from 'react';
import { XCircle, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const BureaucracyComparison: React.FC = () => {
  const [selectedDimension, setSelectedDimension] = useState<number>(0);
  const { tx } = useLanguage();

  const comparisons = [
    {
      title: tx(
        'Validació i Presentació del DUA',
        'Validación y Presentación del DUA',
        'SAD Validation & Electronic Filing'
      ),
      traditional: {
        problem: tx(
          'Gestió en paper o tràmits manuals desconnectats. Es presenta el DUA un cop el vaixell ja ha descarregat, generant cues a terminal.',
          'Gestión en papel o trámites manuales desconectados. Se presenta el DUA una vez el buque ya ha descargado, generando colas en terminal.',
          'Paper-based or disconnected manual filings submitted only after vessel discharge, creating port terminal bottlenecks.'
        ),
        time: tx('3 a 5 dies hàbils', '3 a 5 días hábiles', '3 to 5 business days'),
        risk: tx(
          'Paralització a moll i costos imprevistos de demora (demurrage).',
          'Paralización en muelle y costes imprevistos de demora (demurrage).',
          'Quayside cargo holds and unexpected demurrage/detention charges.'
        ),
      },
      despatxem: {
        solution: tx(
          'Despatx d\'Avançada Telemàtic abans de l\'arribada. Pre-auditoria de documents i transmissió EDI directa a la Finestreta Única.',
          'Despacho Anticipado Telemático antes de la llegada. Pre-auditoría documental y transmisión EDI directa a la Ventanilla Única.',
          'Pre-arrival electronic customs clearance. Automated document audit and direct EDI filing to the Customs Single Window.'
        ),
        time: tx('< 45 minuts (Llevant automàtic)', '< 45 minutos (Levante automático)', '< 45 mins (Automated release)'),
        benefit: tx(
          'El contenidor surt directament del vaixell al camió sense esperes a la terminal.',
          'El contenedor sale directamente del buque al camión sin esperas en la terminal.',
          'Containers transfer directly from vessel to truck with zero terminal waiting time.'
        ),
      },
    },
    {
      title: tx(
        'Transparència en Aranzels i Model 031',
        'Transparencia en Aranceles y Modelo 031',
        'Duty Transparency & Form 031'
      ),
      traditional: {
        problem: tx(
          'Incertesa fiscal. L\'empresa no sap la quantia exacta de tributs (aranzels, antidumping, IVA) fins que arriba la factura de liquidació.',
          'Incertidumbre fiscal. La empresa desconoce la cuantía exacta de tributos (aranceles, antidumping, IVA) hasta que llega la factura.',
          'Fiscal uncertainty. Importers discover exact duty, anti-dumping and VAT totals only when the final invoice arrives.'
        ),
        time: tx('Liquidació a posteriori', 'Liquidación a posteriori', 'Post-arrival settlement'),
        risk: tx(
          'Tensions de tresoreria i despeses administratives de gestió ocultes.',
          'Tensiones de tesorería y gastos administrativos de gestión ocultos.',
          'Cash-flow strain and hidden administrative disbursement surcharges.'
        ),
      },
      despatxem: {
        solution: tx(
          'Motor de Càlcul Matemàtic a l\'Euro en temps real. Desglossament transparent de cada tribut oficial i diferiment d\'IVA d\'importació.',
          'Motor de Cálculo Matemático al Euro en tiempo real. Desglose transparente de cada tributo oficial y diferimiento de IVA de importación.',
          'Real-time landed cost calculation down to the euro, full tax breakdown, and import VAT deferral support.'
        ),
        time: tx('Càlcul immediat pre-embarcament', 'Cálculo inmediato pre-embarque', 'Instant pre-shipment quote'),
        benefit: tx(
          'Certesa pressupostària total abans de pagar al proveïdor estranger.',
          'Certeza presupuestaria total antes de pagar al proveedor extranjero.',
          'Complete budget certainty before wiring funds to your overseas supplier.'
        ),
      },
    },
    {
      title: tx(
        'Gestió d\'Inspeccions (Circuits Taronja i Vermell)',
        'Gestión de Inspecciones (Circuitos Naranja y Rojo)',
        'Inspection Handling (Orange & Red Channels)'
      ),
      traditional: {
        problem: tx(
          'Caixa negra. L\'agència de duanes avisa d\'una retenció per correu sense explicar la causa ni els passos necessaris per desbloquejar-la.',
          'Caja negra. La agencia de aduanas avisa de una retención por correo sin explicar la causa ni los pasos necesarios para desbloquearla.',
          'Black box process. Traditional brokers notify holds via email without root cause analysis or clearance roadmap.'
        ),
        time: tx('5 a 8 dies d\'aturada a terminal', '5 a 8 días de parada en terminal', '5 to 8 days terminal hold'),
        risk: tx(
          'Pèrdua de comandes de clients per manca d\'estoc i trencament de cadena.',
          'Pérdida de pedidos de clientes por falta de stock y rotura de cadena.',
          'Lost customer orders due to stock-outs and supply chain disruption.'
        ),
      },
      despatxem: {
        solution: tx(
          'Diagnòstic en temps real amb agent col·legiat assignat. Presència física a rampa PIF per a l\'obertura i resolució d\'esmenes en 24h.',
          'Diagnóstico en tiempo real con agente colegiado asignado. Presencia física en rampa PIF para apertura y resolución de subsanaciones en 24h.',
          'Real-time diagnostics with an assigned licensed broker, physical BCP ramp attendance, and 24h query resolution.'
        ),
        time: tx('Resolució el mateix dia hàbil', 'Resolución el mismo día hábil', 'Same business day resolution'),
        benefit: tx(
          'Comunicació transparent per xat amb l\'agent i traçabilitat fotogràfica.',
          'Comunicación transparente por chat con el agente y trazabilidad fotográfica.',
          'Direct live chat with your broker and full photographic inspection trail.'
        ),
      },
    },
    {
      title: tx(
        'Arxiu Documental i Auditories Tributàries',
        'Archivo Documental y Auditorías Tributarias',
        'Document Vault & Tax Audits'
      ),
      traditional: {
        problem: tx(
          'Dispersió de PDF per correu electrònic. Risc de sanció en auditories de l\'Agència Tributària per manca del DUA amb CSV oficial.',
          'Dispersión de PDF por correo electrónico. Riesgo de sanción en auditorías de la Agencia Tributaria por falta del DUA con CSV oficial.',
          'Scattered email PDFs and high compliance risk during tax audits when official SAD verification codes go missing.'
        ),
        time: tx('Recerca manual d\'expedients antics', 'Búsqueda manual de expedientes antiguos', 'Manual archive retrieval'),
        risk: tx(
          'Sancions per defecte formal davant inspeccions retroactives.',
          'Sanciones por defecto formal ante inspecciones retroactivas.',
          'Formal compliance penalties during retroactive customs inspections.'
        ),
      },
      despatxem: {
        solution: tx(
          'Custòdia digital automatitzada en núvol durant 5 anys. Tots els DUA, certificats EUR.1 i Models 031 descarregables amb un sol clic.',
          'Custodia digital automatizada en la nube durante 5 años. Todos los DUA, certificados EUR.1 y Modelos 031 descargables con un clic.',
          'Automated 5-year cloud custody. Every SAD, EUR.1 certificate and Form 031 downloadable in one click.'
        ),
        time: tx('Accés 24/7 instantani', 'Acceso 24/7 instantáneo', 'Instant 24/7 access'),
        benefit: tx(
          'Blindatge legal i tranquil·litat davant qualsevol requeriment de la duana.',
          'Blindaje legal y tranquilidad ante cualquier requerimiento de la aduana.',
          'Complete legal audit readiness for any customs authority request.'
        ),
      },
    },
  ];

  const current = comparisons[selectedDimension];

  return (
    <section className="py-16 sm:py-20 bg-[#DFEEFB] border-b border-[#0A192F]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#B38F46] mb-2 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C5A059]"></span>
            <span>{tx('Paradigma Digital vs. Gestió Tradicional', 'Paradigma Digital vs. Gestión Tradicional', 'Digital Paradigm vs. Legacy Brokerage')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F] text-balance mb-4">
            {tx(
              'Com transformem la burocràcia opaca en agilitat predictiva',
              'Cómo transformamos la burocracia opaca en agilidad predictiva',
              'How we turn opaque bureaucracy into predictive speed'
            )}
          </h2>
          <p className="text-sm text-[#333844] leading-relaxed">
            {tx(
              'El comerç exterior tradicional està ple de friccions, terminis imprecisos i costos imprevistos. A ',
              'El comercio exterior tradicional está lleno de fricciones, plazos imprecisos y costes imprevistos. En ',
              'Traditional foreign trade is full of friction, unpredictable timelines, and hidden fees. At '
            )}
            <strong className="font-extrabold text-[#0A192F]">DESPATX</strong><strong className="font-extrabold text-[#C5A059]">EM</strong>
            {tx(
              ' substituïm la incertesa per dades en temps real i tecnologia duanera transparent.',
              ' sustituimos la incertidumbre por datos en tiempo real y tecnología aduanera transparente.',
              ', we replace uncertainty with real-time telemetry and transparent customs technology.'
            )}
          </p>
        </div>

        {/* Dimension Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
          {comparisons.map((c, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDimension(idx)}
              className={`p-3 rounded-xl text-left border transition-all cursor-pointer text-xs font-bold ${
                selectedDimension === idx
                  ? 'bg-[#0A192F] text-[#D4AF37] border-[#C5A059] shadow-sm'
                  : 'bg-white text-[#333844] border-[#222630]/15 hover:bg-[#EAECEF]'
              }`}
            >
              <div className="text-[10px] text-[#C5A059] mb-0.5 font-mono">
                {tx(`Pilar 0${idx + 1}`, `Pilar 0${idx + 1}`, `Pillar 0${idx + 1}`)}
              </div>
              <div className="truncate">
                {c.title}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Dimension Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* Traditional */}
          <div className="bg-white rounded-2xl border border-[#222630]/20 p-6 sm:p-8 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#222630]/10 mb-4">
                <span className="text-xs font-bold text-[#8B2635] uppercase tracking-wider flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-[#8B2635]" />
                  {tx('Model Burocràtic Tradicional', 'Modelo Burocrático Tradicional', 'Legacy Paper Brokerage')}
                </span>
                <span className="text-[11px] text-[#5A6372] font-mono">
                  {tx('Sense digitalització', 'Sin digitalización', 'Manual workflow')}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#0A192F] mb-2">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#333844] leading-relaxed mb-6">
                {current.traditional.problem}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#222630]/10 text-xs">
              <div className="flex items-center justify-between text-[#333844]">
                <span className="text-[#5A6372] font-medium">
                  {tx('Temps habitual:', 'Tiempo habitual:', 'Typical turnaround:')}
                </span>
                <span className="font-mono text-[#8B2635] font-bold">{current.traditional.time}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF0F2] border border-[#F3D5DB] text-[#6E1C29] text-xs leading-normal">
                <strong>{tx('Risc empresarial:', 'Riesgo empresarial:', 'Business risk:')}</strong> {current.traditional.risk}
              </div>
            </div>
          </div>

          {/* DESPATXEM */}
          <div className="bg-[#0A192F] text-white rounded-2xl border border-[#C5A059]/40 p-6 sm:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#C5A059]/20 mb-4">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#D4AF37]" />
                  {tx('Model ', 'Modelo ', 'Predictive ')}
                  <span className="text-white">DESPATX</span><span className="text-[#D4AF37]">EM</span>
                  {tx(' Predictiu', ' Predictivo', ' Model')}
                </span>
                <span className="text-[11px] text-[#C5A059] font-mono font-bold">
                  {tx('Certificat OEA-F', 'Certificado OEA-F', 'AEO-F Certified')}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                {current.despatxem.solution}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#C5A059]/20 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400 font-medium">
                  {tx('Temps garantit:', 'Tiempo garantizado:', 'Guaranteed SLA:')}
                </span>
                <span className="font-mono text-[#D4AF37] font-bold">{current.despatxem.time}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#152E52] border border-[#C5A059]/30 text-[#E5C07B] text-xs leading-normal">
                <strong className="text-white">{tx('Avantatge competitiu:', 'Ventaja competitiva:', 'Competitive edge:')}</strong> {current.despatxem.benefit}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
