import React, { useState } from 'react';
import { getCustomsServices } from '../data/localizedData';
import { CustomsServiceItem } from '../types/customs';
import { Check, ArrowRight, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServiceCatalogProps {
  onSelectServiceToBook: (service: CustomsServiceItem) => void;
}

export const ServiceCatalog: React.FC<ServiceCatalogProps> = ({
  onSelectServiceToBook,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { lang, tx } = useLanguage();

  const categories = [
    { id: 'all', label: tx('Tots els Serveis', 'Todos los Servicios', 'All Services') },
    { id: 'despatx', label: tx('Despatxos DUA', 'Despachos DUA', 'SAD Clearances') },
    { id: 'certificats', label: tx('Inspeccions i PIF', 'Inspecciones y PIF', 'BCP Inspections') },
    { id: 'multimodal', label: tx('Multimodal i Magatzem', 'Multimodal y Almacén', 'Freight & Bonded') },
    { id: 'consultoria', label: tx('Auditoria TARIC', 'Auditoría TARIC', 'TARIC Audits') },
  ];

  const localizedServices = getCustomsServices(lang);

  const filteredServices = activeCategory === 'all'
    ? localizedServices
    : localizedServices.filter(s => s.category === activeCategory);

  const getCategoryBadgeLabel = (category: CustomsServiceItem['category']) => {
    if (category === 'despatx') return tx('Tramitació DUA', 'Tramitación DUA', 'SAD Filing');
    if (category === 'certificats') return tx('Control Para-aduaner', 'Control Para-aduanero', 'Border Control');
    if (category === 'multimodal') return tx('Logística i Magatzem', 'Logística y Almacén', 'Logistics & Storage');
    return tx('Consultoria Fiscal', 'Consultoría Fiscal', 'Tax & Duty Advisory');
  };

  return (
    <section id="serveis" className="py-16 sm:py-20 bg-[#EFF4F4] border-b border-[#2E4D51]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#8A6C44] mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C8AB83]"></span>
              <span>
                {tx('Contractació Directa de Serveis Duaners', 'Contratación Directa de Servicios Aduaneros', 'Direct Customs Brokerage Booking')}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2E4D51] text-balance">
              {tx(
                'Tarifes transparents per a la teva operativa de comerç exterior',
                'Tarifas transparentes para tu operativa de comercio exterior',
                'Transparent pricing for your international trade operations'
              )}
            </h2>
          </div>
          <p className="text-sm text-[#354C4F] max-w-md">
            {tx(
              'Sense despeses ocultes ni sorpreses en la liquidació tributària. Facturació directa amb assignació d\'agent de duanes col·legiat.',
              'Sin gastos ocultos ni sorpresas en la liquidación tributaria. Facturación directa con asignación de agente de aduanas colegiado.',
              'Zero hidden charges or tax assessment surprises. Direct billing with a licensed customs broker assigned.'
            )}
          </p>
        </div>

        {/* Interactive Category Segmented Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-white border border-[#2E4D51]/15 rounded-xl max-w-full sm:max-w-fit mb-10 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#2E4D51] text-[#EEC584] shadow-xs border border-[#C8AB83]'
                  : 'text-[#526A6D] hover:text-[#2E4D51]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-xl border p-6 flex flex-col justify-between transition-shadow hover:shadow-md ${
                service.popular ? 'border-[#C8AB83] shadow-sm relative ring-1 ring-[#C8AB83]' : 'border-[#36575C]/15'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#526A6D] mb-3">
                  <span className="font-bold text-[#2E4D51]">
                    {getCategoryBadgeLabel(service.category)}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[#8A6C44] font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#C8AB83]" />
                    {service.turnaroundTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#2E4D51] mb-1.5">
                  {service.title}
                </h3>
                <p className="text-xs text-[#526A6D] mb-4 leading-relaxed">
                  {service.subtitle}
                </p>

                <div className="py-3 my-3 border-y border-[#36575C]/10 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[#2E4D51] font-mono tabular-nums">
                    {service.price} €
                  </span>
                  <span className="text-xs text-[#526A6D]">
                    {service.unit}
                  </span>
                </div>

                <p className="text-xs text-[#354C4F] mb-5 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#354C4F]">
                      <Check className="w-3.5 h-3.5 text-[#C8AB83] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onSelectServiceToBook(service)}
                className={`w-full py-2.5 px-4 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  service.popular
                    ? 'bg-[#2E4D51] text-[#EEC584] hover:bg-[#55868C] hover:text-white border border-[#C8AB83] shadow-xs'
                    : 'bg-[#F4F5F7] text-[#2E4D51] hover:bg-[#EAECEF] border border-[#36575C]/15'
                }`}
              >
                {tx('Contractar Servei', 'Contratar Servicio', 'Book Service')}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Highlight Feature Banner */}
        <div className="mt-14 rounded-2xl border border-[#36575C]/20 bg-[#2E4D51] text-white overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-center">
            <div className="text-xs font-bold uppercase tracking-wider text-[#EEC584] mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#EEC584]"></span>
              <span>{tx('Terminal de Despatx Digitalitzada', 'Terminal de Despacho Digitalizada', 'Digitized Customs Clearance Hub')}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              {tx(
                'Integració amb Punts d\'Inspecció Fronterera (PIF) i Escaneig de Contenidors',
                'Integración con Puntos de Inspección Fronteriza (PIF) y Escaneo de Contenedores',
                'Seamless Border Control Post (BCP) & Container Scanning Integration'
              )}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {tx(
                'El nostre equip presencial gestiona les cites d\'inspecció física (Circuit Vermell) i documental (Circuit Taronja) directament als molls dels ports de Barcelona, València i Algesires, reduint els temps de paralització en més d\'un 70%.',
                'Nuestro equipo presencial gestiona las citas de inspección física (Circuito Rojo) y documental (Circuito Naranja) directamente en los muelles de los puertos de Barcelona, Valencia y Algeciras, reduciendo los tiempos de paralización en más de un 70%.',
                'Our on-site dockside team handles Red Channel physical exams and Orange Channel documentary checks across Barcelona, Valencia, and Algeciras, cutting terminal hold times by over 70%.'
              )}
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-[#C8AB83]/20 pt-5 text-xs text-slate-300">
              <div>
                <span className="font-bold text-[#EEC584] block mb-0.5">
                  {tx('Representació Presencial', 'Representación Presencial', 'On-Site Representation')}
                </span>
                {tx(
                  'Assistència directa en l\'obertura i extracció de mostres oficials.',
                  'Asistencia directa en la apertura y extracción de muestras oficiales.',
                  'Direct attendance during container opening and official sampling.'
                )}
              </div>
              <div>
                <span className="font-bold text-[#EEC584] block mb-0.5">
                  {tx('Garantia Global OEA', 'Garantía Global OEA', 'AEO Global Guarantee')}
                </span>
                {tx(
                  'Dipòsit d\'avals davant la Direcció General de Duanes per aixecar mercaderia sense espera de pagament previ.',
                  'Depósito de avales ante la Dirección General de Aduanas para retirar mercancía sin esperar el pago previo.',
                  'Customs surety bonds lodged with Customs HQ to release cargo without payment delays.'
                )}
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1759310347467-578dfd846229?auto=format&fit=crop&w=1400&q=85"
              alt={tx(
                'Centre logístic i dipòsit duaner d\'inspecció de mercaderies internacionals',
                'Centro logístico y depósito aduanero de inspección de mercancías internacionales',
                'International freight logistics hub and bonded inspection warehouse'
              )}
              className="w-full h-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
