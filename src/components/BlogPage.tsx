import React, { useState, useMemo } from 'react';
import { 
  BookOpen, Search, Clock, User, ArrowRight, X, 
  CheckCircle2, Sparkles 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BlogArticle {
  id: string;
  categoryKey: 'aeat' | 'taric' | 'pif' | 'incoterms';
  categoryLabel: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  keyTakeaways: string[];
  content: string[];
}

interface BlogPageProps {
  onNavigate: (view: 'home' | 'services' | 'about' | 'contact' | 'blog' | 'dashboard' | 'calculator' | 'rates') => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
  const { lang, tx } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  const categories = useMemo(() => [
    { key: 'all', label: tx('Tots els Articles', 'Todos los Artículos', 'All Articles') },
    { key: 'aeat', label: tx('Normativa AEAT', 'Normativa AEAT', 'AEAT Regulations') },
    { key: 'taric', label: tx('Fiscalitat i TARIC', 'Fiscalidad y TARIC', 'Tax & TARIC') },
    { key: 'pif', label: tx('Inspeccions PIF', 'Inspecciones PIF', 'BCP Inspections') },
    { key: 'incoterms', label: tx('Incoterms i Logística', 'Incoterms y Logística', 'Incoterms & Freight') },
  ], [lang]);

  const articles: BlogArticle[] = useMemo(() => [
    {
      id: 'art-1',
      categoryKey: 'aeat',
      categoryLabel: tx('Normativa AEAT', 'Normativa AEAT', 'AEAT Regulations'),
      title: tx(
        'Com blindar el Canal Verd a l\'AEAT mitjançant pre-auditoria OEA abans de l\'arribada',
        'Cómo blindar el Canal Verde en la AEAT mediante pre-auditoría OEA antes de la llegada',
        'How to Secure Green Channel Clearance at AEAT with Pre-Arrival AEO Auditing'
      ),
      excerpt: tx(
        'Descobreix quins són els errors documentals que activen automàticament els circuits taronja i vermell als ports de Barcelona i València i com evitar-los.',
        'Descubre cuáles son los errores documentales que activan automáticamente los circuitos naranja y rojo en los puertos de Barcelona y Valencia y cómo evitarlos.',
        'Learn which documentary discrepancies automatically trigger Orange or Red Channel holds at Barcelona and Valencia ports—and how to eliminate them.'
      ),
      date: tx('12 Nov 2026', '12 Nov 2026', 'Nov 12, 2026'),
      readTime: tx('5 min lectura', '5 min lectura', '5 min read'),
      author: 'Marta Puig i Reig',
      authorRole: tx('Agent de Duanes Col·legiada #1428', 'Agente de Aduanas Colegiada #1428', 'Licensed Customs Broker #1428'),
      image: 'https://images.unsplash.com/photo-1745147878224-2633491d3c07?auto=format&fit=crop&w=1400&q=85',
      keyTakeaways: [
        tx(
          'La concordància exacta entre el pes brut del Bill of Lading i el Packing List evita el 62% dels requeriments documentals.',
          'La concordancia exacta entre el peso bruto del Bill of Lading y el Packing List evita el 62% de los requerimientos documentales.',
          'Exact gross weight alignment between Bill of Lading and Packing List prevents 62% of documentary holds.'
        ),
        tx(
          'Transmetre el DUA d\'avançada (pre-arribada) permet resoldre incidències abans que el contenidor toqui terminal.',
          'Transmitir el DUA anticipado (pre-llegada) permite resolver incidencias antes de que el contenedor toque terminal.',
          'Submitting a pre-arrival SAD allows customs discrepancies to be cleared before container discharge.'
        ),
        tx(
          'Operar sota un representant OEA-F redueix fins a un 70% els controls físics aleatoris.',
          'Operar bajo un representante OEA-F reduce hasta un 70% los controles físicos aleatorios.',
          'Clearing through an AEO-F certified broker reduces random physical inspections by up to 70%.'
        ),
      ],
      content: [
        tx(
          'Cada dia entren milers de contenidors pels molls del Port de Barcelona. Quan un DUA rep assignació de Canal Taronja o Canal Vermell, l\'empresa importadora pot patir retencions de 48 a 96 hores amb càrrecs diaris d\'ocupació de terminal (demurrage).',
          'Cada día entran miles de contenedores por los muelles del Puerto de Barcelona. Cuando un DUA recibe asignación de Canal Naranja o Canal Rojo, la empresa importadora puede sufrir retenciones de 48 a 96 horas con cargos diarios de ocupación de terminal (demurrage).',
          'Thousands of containers pass through Barcelona terminal gates every day. When a SAD is routed to Orange or Red Channel, importers face 48 to 96 hour holds accompanied by steep daily terminal demurrage charges.'
        ),
        tx(
          'La clau per transformar aquesta incertesa en previsibilitat no rau a reaccionar quan arriba el vaixell, sinó a executar una pre-auditoria algorítmica i humana 72 hores abans de l\'escala. Això inclou validar el número EORI al cens VIES de la Unió Europea, comprovar la coherència entre factura comercial i llista d\'embalatge, i confirmar l\'exactitud del codi TARIC de 10 dígits.',
          'La clave para transformar esta incertidumbre en previsibilidad no reside en reaccionar cuando llega el buque, sino en ejecutar una pre-auditoría algorítmica y humana 72 horas antes de la escala. Esto incluye validar el número EORI en el censo VIES, comprobar la coherencia entre factura comercial y packing list, y confirmar la exactitud del código TARIC de 10 dígitos.',
          'Turning that uncertainty into predictability starts 72 hours prior to port call with algorithmic and broker pre-auditing: verifying EU EORI validity in VIES, matching commercial invoice weights with packing lists, and confirming 10-digit TARIC accuracy.'
        ),
        tx(
          'A DESPATXEM connectem directament via EDI SOAP amb la Finestreta Única Duanera (VUA), anticipant possibles alertes para-aduaneres de SOIVRE o Sanitat Exterior per aconseguir l\'autorització de llevant en menys de dues hores.',
          'En DESPATXEM conectamos directamente vía EDI SOAP con la Ventanilla Única Aduanera (VUA), anticipando posibles alertas para-aduaneras de SOIVRE o Sanidad Exterior para conseguir el levante en menos de dos horas.',
          'At DESPATXEM we connect directly via SOAP EDI to the Spanish Customs Single Window (VUA), anticipating SOIVRE or Port Health holds to secure release in under two hours.'
        ),
      ],
    },
    {
      id: 'art-2',
      categoryKey: 'taric',
      categoryLabel: tx('Fiscalitat i TARIC', 'Fiscalidad y TARIC', 'Tax & TARIC'),
      title: tx(
        'Diferiment d\'IVA a la importació (Model 303): guia pràctica per estalviar tresoreria',
        'Diferimiento de IVA a la importación (Modelo 303): guía práctica para ahorrar tesorería',
        'Import VAT Deferral (Form 303): Practical Guide to Protecting Working Capital'
      ),
      excerpt: tx(
        'T\'expliquem com acollir-te al règim d\'IVA diferit per liquidar l\'impost directament a la declaració mensual sense avançar diners a la duana.',
        'Te explicamos cómo acogerte al régimen de IVA diferido para liquidar el impuesto directamente en la declaración mensual sin adelantar fondos en aduana.',
        'Learn how EU VAT deferral lets you account for import VAT directly on your monthly return without wiring upfront cash to customs.'
      ),
      date: tx('06 Nov 2026', '06 Nov 2026', 'Nov 06, 2026'),
      readTime: tx('4 min lectura', '4 min lectura', '4 min read'),
      author: 'Laia Ferrer i Mas',
      authorRole: tx('Cap d\'Assessoria Fiscal i TARIC', 'Jefa de Asesoría Fiscal y TARIC', 'Head of Customs Tax Advisory'),
      image: 'https://images.unsplash.com/photo-1724597500306-a4cbb7d1324e?auto=format&fit=crop&w=1400&q=85',
      keyTakeaways: [
        tx(
          'Evita el desemborsament del 21% d\'IVA en el moment del llevant del Model 031.',
          'Evita el desembolso del 21% de IVA en el momento del levante del Modelo 031.',
          'Eliminate upfront 21% import VAT disbursement at the time of Form 031 customs release.'
        ),
        tx(
          'Disponible per a empreses inscrites al REDEME (Registre de Devolució Mensual d\'IVA).',
          'Disponible para empresas inscritas en el REDEME (Registro de Devolución Mensual de IVA).',
          'Available to companies enrolled in Spain’s monthly VAT refund register (REDEME).'
        ),
        tx(
          'La sol·licitud s\'ha de presentar durant el mes de novembre per aplicar-se l\'exercici següent.',
          'La solicitud debe presentarse durante el mes de noviembre para aplicarse en el ejercicio siguiente.',
          'Enrollment applications must be filed during November to take effect in the upcoming fiscal year.'
        ),
      ],
      content: [
        tx(
          'Per a qualsevol empresa industrial o comercial que importa béns d\'equip o matèries primeres fora de la Unió Europea, haver d\'avançar el 21% d\'IVA al moment de passar la duana suposa una tensió financera innecessària fins que arriba la compensació trimestral.',
          'Para cualquier empresa industrial o comercial que importa bienes de equipo o materias primas desde fuera de la UE, tener que adelantar el 21% de IVA al pasar la aduana supone una tensión financiera innecesaria hasta la compensación trimestral.',
          'For industrial importers sourcing capital equipment or raw materials outside the EU, paying 21% VAT at the border creates an unnecessary cash-flow drain while awaiting quarterly tax recovery.'
        ),
        tx(
          'El mecanisme d\'IVA diferit a la importació permet que l\'import liquidat al DUA s\'incorpori directament a la quota meritada i deduïble de l\'autoliquidació mensual (Model 303), amb un efecte de caixa absolutament neutre.',
          'El mecanismo de IVA diferido a la importación permite que el importe liquidado en el DUA se incorpore directamente a la cuota devengada y deducible de la autoliquidación mensual (Modelo 303), con un efecto de caja totalmente neutro.',
          'Spain’s deferred import VAT system lets SAD-assessed VAT flow directly onto your monthly Form 303 return as both output and deductible input tax, making cash impact completely neutral.'
        ),
        tx(
          'El nostre departament fiscal s\'encarrega d\'auditar els teus volums d\'importació, tramitar l\'alta censal davant l\'Agència Tributària i configurar la nostra garantia global OEA per agilitzar tots els teus despatxos.',
          'Nuestro departamento fiscal se encarga de auditar tus volúmenes de importación, tramitar el alta censal ante la Agencia Tributaria y configurar nuestra garantía global OEA para agilizar todos tus despachos.',
          'Our tax advisory desk audits your import volumes, files census registration with the Tax Agency, and pairs our AEO global guarantee to speed up every clearance.'
        ),
      ],
    },
    {
      id: 'art-3',
      categoryKey: 'pif',
      categoryLabel: tx('Inspeccions PIF', 'Inspecciones PIF', 'BCP Inspections'),
      title: tx(
        'Controls SOIVRE, Sanitat Exterior i Fitosanitaris al PIF: terminis i documentació clau',
        'Controles SOIVRE, Sanidad Exterior y Fitosanitarios en el PIF: plazos y documentación clave',
        'SOIVRE, Port Health & Phytosanitary BCP Controls: Lead Times & Key Paperwork'
      ),
      excerpt: tx(
        'Com coordinar les inspeccions para-aduaneres en tèxtil, calçat, alimentació i producte sanitari sense col·lapses ni sobrecostos de manipulació.',
        'Cómo coordinar las inspecciones para-aduaneras en textil, calzado, alimentación y producto sanitario sin colapsos ni sobrecostes de manipulación.',
        'How to coordinate mandatory non-customs border inspections on apparel, footwear, food, and pharma without terminal delays or rework.'
      ),
      date: tx('29 Oct 2026', '29 Oct 2026', 'Oct 29, 2026'),
      readTime: tx('6 min lectura', '6 min lectura', '6 min read'),
      author: 'Oriol Vidal i Serra',
      authorRole: tx('Responsable d\'Inspeccions PIF i SOIVRE', 'Responsable de Inspecciones PIF y SOIVRE', 'Head of BCP & SOIVRE Inspections'),
      image: 'https://images.unsplash.com/photo-1759310347467-578dfd846229?auto=format&fit=crop&w=1400&q=85',
      keyTakeaways: [
        tx(
          'Els productes tèxtils i de calçat importats requereixen marcatge de composició i etiquetatge conforme a normativa UE.',
          'Los productos textiles y de calzado importados requieren marcado de composición y etiquetado conforme a normativa UE.',
          'Imported apparel and footwear require EU-compliant fiber composition and labeling markings.'
        ),
        tx(
          'Els certificats fitosanitaris originals o e-Phyto s\'han de vincular a TRACES NT abans de l\'arribada.',
          'Los certificados fitosanitarios originales o e-Phyto deben vincularse a TRACES NT antes de la llegada.',
          'Original or e-Phyto phytosanitary certificates must be linked in EU TRACES NT prior to arrival.'
        ),
        tx(
          'La gestió unificada PUM-VUA permet passar una sola inspecció coordinada.',
          'La gestión unificada PUM-VUA permite pasar una única inspección coordinada.',
          'Unified PUM-VUA filing synchronizes agencies into a single coordinated inspection.'
        ),
      ],
      content: [
        tx(
          'No totes les inspeccions depenen estrictament de l\'inspector de Duanes. Moltes partides aranzelàries activen mesures para-aduaneres obligatòries com el SOIVRE (seguretat industrial i etiquetatge), Farmàcia (AEMPS) o Sanitat Vegetal.',
          'No todas las inspecciones dependen estrictamente del inspector de Aduanas. Muchas partidas arancelarias activan medidas para-aduaneras obligatorias como el SOIVRE (seguridad industrial y etiquetado), Farmacia (AEMPS) o Sanidad Vegetal.',
          'Not every border hold originates from customs valuation. Numerous HS codes trigger mandatory checks by SOIVRE (safety/labeling), AEMPS Pharma Health, or Plant Health.'
        ),
        tx(
          'El principal motiu de demora al Punt d\'Inspecció Fronterera (PIF) és esperar a sol·licitar la reserva de rampa un cop la mercaderia ja és a port. Amb el nostre protocol preventiu, tramitem l\'expedient a TRACES i ESTACICE durant el trànsit marítim.',
          'El principal motivo de demora en el Puesto de Inspección Fronteriza (PIF) es esperar a solicitar la reserva de rampa cuando la mercancía ya está en puerto. Con nuestro protocolo preventivo, tramitamos el expediente en TRACES y ESTACICE durante el tránsito marítimo.',
          'The top driver of BCP port delays is waiting to book inspection bays after vessel arrival. Our proactive protocol files TRACES and ESTACICE dossiers while your ship is still at sea.'
        ),
        tx(
          'A més, el nostre equip presencial a terminal assisteix físicament a l\'obertura de contenidors i presa de mostres per garantir que la mercaderia quedi alliberada en un termini mitjà inferior a 18 hores.',
          'Además, nuestro equipo presencial en terminal asiste físicamente a la apertura de contenedores y toma de muestras para garantizar la liberación de la mercancía en un plazo medio inferior a 18 horas.',
          'In addition, our portside inspectors physically attend container unsealing and sampling, keeping average release times under 18 hours.'
        ),
      ],
    },
    {
      id: 'art-4',
      categoryKey: 'incoterms',
      categoryLabel: tx('Incoterms i Logística', 'Incoterms y Logística', 'Incoterms & Freight'),
      title: tx(
        'Incoterms 2020: per què comprar sota condicions DDP o CIF pot encarir el teu despatx',
        'Incoterms 2020: por qué comprar bajo condiciones DDP o CIF puede encarecer tu despacho',
        'Incoterms 2020: Why Buying Under DDP or CIF Can Inflate Your Clearance Costs'
      ),
      excerpt: tx(
        'Anàlisi comparativa de riscos, assegurances i costos ocults en terminal entre els Incoterms FOB, CIF, EXW i DDP per a importadors europeus.',
        'Análisis comparativo de riesgos, seguros y costes ocultos en terminal entre los Incoterms FOB, CIF, EXW y DDP para importadores europeos.',
        'A practical comparison of risk transfer, marine insurance, and hidden destination charges across FOB, CIF, EXW, and DDP terms.'
      ),
      date: tx('18 Oct 2026', '18 Oct 2026', 'Oct 18, 2026'),
      readTime: tx('5 min lectura', '5 min lectura', '5 min read'),
      author: 'Marta Puig i Reig',
      authorRole: tx('Agent de Duanes Col·legiada #1428', 'Agente de Aduanas Colegiada #1428', 'Licensed Customs Broker #1428'),
      image: 'https://images.unsplash.com/photo-1774698050881-4dc5c07c4d7d?auto=format&fit=crop&w=1400&q=85',
      keyTakeaways: [
        tx(
          'En condicions CIF, el proveïdor a origen sol inflar les despeses locals a destí (THC i desconsolidació).',
          'En condiciones CIF, el proveedor en origen suele inflar los gastos locales en destino (THC y desconsolidación).',
          'Under CIF contracts, origin suppliers often pass inflated local destination charges (THC & deconsolidation).'
        ),
        tx(
          'L\'Incoterm FOB ofereix el millor control sobre el nòlit marítim i els honoraris de despatx a Barcelona o València.',
          'El Incoterm FOB ofrece el mejor control sobre el flete marítimo y los honorarios de despacho en Barcelona o Valencia.',
          'FOB gives importers full control over ocean carrier selection and customs fees at Barcelona or Valencia.'
        ),
        tx(
          'Comprar DDP des de fora de la UE pot generar greus problemes fiscals en no poder deduir l\'IVA d\'importació.',
          'Comprar DDP desde fuera de la UE puede generar serios problemas fiscales al no poder deducir el IVA de importación.',
          'Buying DDP from non-EU suppliers can cause compliance issues when import VAT cannot be cleanly recovered.'
        ),
      ],
      content: [
        tx(
          'Escollir l\'Incoterm adequat en el contracte de compravenda internacional determina no només qui paga el transport, sinó on es transmet el risc i qui controla les taxes de terminal al port de destinació.',
          'Elegir el Incoterm adecuado en el contrato de compraventa internacional determina no solo quién paga el transporte, sino dónde se transmite el riesgo y quién controla las tasas de terminal en el puerto de destino.',
          'Selecting the right Incoterm dictates not only who pays ocean freight, but exactly where risk transfers and who controls destination terminal handling tariffs.'
        ),
        tx(
          'Molts importadors que accepten ofertes CIF aparentment econòmiques descobreixen a l\'arribada factures de despeses locals de l\'agent del proveïdor que tripliquen les tarifes de mercat. Amb FOB o FCA, tu decideixes la naviliera i el teu agent de duanes de confiança.',
          'Muchos importadores que aceptan ofertas CIF aparentemente económicas descubren a la llegada facturas de gastos locales del agente del proveedor que triplican las tarifas de mercado. Con FOB o FCA, tú decides la naviera y tu agente de aduanas de confianza.',
          'Importers accepting seemingly cheap CIF quotes frequently face arrival invoices from origin agents triple normal port rates. Under FOB or FCA, you choose your carrier and trusted customs broker.'
        ),
        tx(
          'Utilitza la nostra Calculadora Aranzelària TARIC per simular en segons l\'impacte exacte del nòlit i el THC sobre la base imposable de l\'IVA.',
          'Utiliza nuestra Calculadora Arancelaria TARIC para simular en segundos el impacto exacto del flete y el THC sobre la base imponible del IVA.',
          'Use our TARIC Duty Calculator to simulate the exact impact of freight and THC on your import VAT base in seconds.'
        ),
      ],
    },
  ], [lang]);

  const activeArticle = useMemo(
    () => articles.find((a) => a.id === activeArticleId) || null,
    [articles, activeArticleId]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return articles.filter((art) => {
      const matchesCat = selectedCategory === 'all' || art.categoryKey === selectedCategory;
      const matchesQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  return (
    <div className="bg-[#EFF4F4]">
      {/* Blog Header Banner */}
      <section className="bg-[#2E4D51] text-white py-12 sm:py-16 border-b border-[#C8AB83]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EEC584]">
              <BookOpen className="w-4 h-4 text-[#EEC584]" />
              <span>{tx('Actualitat Duanera i Guies Tècniques', 'Actualidad Aduanera y Guías Técnicas', 'Customs Insights & Technical Briefs')}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {tx(
                'Blog de Comerç Exterior, Normativa AEAT i Logística',
                'Blog de Comercio Exterior, Normativa AEAT y Logística',
                'Foreign Trade, AEAT Compliance & Logistics Blog'
              )}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {tx(
                'Anàlisis pràctiques redactades pels nostres agents col·legiats per optimitzar aranzels, prevenir retencions PIF i dominar la normativa europea.',
                'Análisis prácticos redactados por nuestros agentes colegiados para optimizar aranceles, prevenir retenciones PIF y dominar la normativa europea.',
                'Practical guides written by our licensed customs brokers to optimize duties, prevent BCP holds, and master EU trade compliance.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    selectedCategory === cat.key
                      ? 'bg-[#2E4D51] text-[#EEC584] border border-[#C8AB83]'
                      : 'bg-white text-[#354C4F] border border-slate-200 hover:border-[#C8AB83]/50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tx('Cercar articles (TARIC, VUA, PIF...)', 'Buscar artículos (TARIC, VUA, PIF...)', 'Search articles (TARIC, VUA, BCP...)')}
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-[#2E4D51] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2E4D51] focus:border-[#C8AB83]"
              />
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticleId(article.id)}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#C8AB83]/60 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#2E4D51]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2E4D51]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 text-[11px] font-bold uppercase tracking-wider text-[#EEC584] bg-[#2E4D51]/90 px-2.5 py-1 rounded border border-[#C8AB83]/40">
                      {article.categoryLabel}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500">
                      <span>{article.date}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#C8AB83]" />
                        {article.readTime}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-extrabold text-[#2E4D51] group-hover:text-[#8A6C44] transition-colors leading-snug">
                      {article.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#354C4F] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#2E4D51] font-semibold">
                    <User className="w-3.5 h-3.5 text-[#C8AB83]" />
                    <span>{article.author}</span>
                  </div>
                  <span className="font-bold text-[#2E4D51] group-hover:text-[#C8AB83] flex items-center gap-1 transition-colors">
                    {tx('Llegir article', 'Leer artículo', 'Read article')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="py-12 text-center bg-white rounded-xl border border-slate-200 text-xs text-slate-500">
              {tx(
                'No s\'ha trobat cap article coincident amb la cerca.',
                'No se ha encontrado ningún artículo coincidente con la búsqueda.',
                'No articles match your search criteria.'
              )}
            </div>
          )}

        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
          onClick={() => setActiveArticleId(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 bg-[#2E4D51] text-white flex items-start justify-between gap-4 border-b border-[#C8AB83]/30">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#EEC584] block mb-1">
                  {activeArticle.categoryLabel} · {activeArticle.date} · {activeArticle.readTime}
                </span>
                <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-snug">
                  {activeArticle.title}
                </h3>
                <div className="text-xs text-slate-300 mt-2">
                  {tx('Per ', 'Por ', 'By ')}
                  <strong className="text-white">{activeArticle.author}</strong> — {activeArticle.authorRole}
                </div>
              </div>
              <button
                onClick={() => setActiveArticleId(null)}
                className="p-1.5 rounded-lg bg-[#55868C] hover:bg-[#477379] text-slate-300 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-[#354C4F] leading-relaxed">
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-[#C8AB83]/40 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2E4D51] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#C8AB83]" />
                  <span>{tx('Punts Clau de l\'Anàlisi', 'Puntos Clave del Análisis', 'Key Takeaways')}</span>
                </div>
                <ul className="space-y-1.5 text-xs">
                  {activeArticle.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C8AB83] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeArticle.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="p-4 sm:px-8 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => {
                  setActiveArticleId(null);
                  onNavigate('calculator');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 bg-[#C8AB83] hover:bg-[#EEC584] text-[#2E4D51] text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {tx('Simular Aranzels TARIC', 'Simular Aranceles TARIC', 'Simulate TARIC Duties')}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActiveArticleId(null)}
                className="px-4 py-2 bg-[#2E4D51] hover:bg-[#55868C] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {tx('Tancar Article', 'Cerrar Artículo', 'Close Article')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
