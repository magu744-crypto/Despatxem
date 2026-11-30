import React from 'react';
import { CustomsShipment } from '../types/customs';
import { X, Printer, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { localizeShipment } from '../data/localizedData';

interface OfficialDuaModalProps {
  shipment: CustomsShipment | null;
  onClose: () => void;
}

export const OfficialDuaModal: React.FC<OfficialDuaModalProps> = ({
  shipment,
  onClose,
}) => {
  const { lang, tx, localeCode } = useLanguage();

  if (!shipment) return null;

  const localized = localizeShipment(shipment, lang);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div 
        className="bg-white rounded-xl shadow-2xl border border-slate-300 w-full max-w-4xl max-h-[94vh] flex flex-col overflow-hidden animate-in fade-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Control Bar */}
        <div className="p-4 bg-[#0A192F] text-white flex items-center justify-between border-b border-[#C5A059]/30">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]"></span>
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#D4AF37]">
              {tx(
                'DUA TELEMÀTIC OFICIAL · AGÈNCIA TRIBUTÀRIA (AEAT)',
                'DUA TELEMÁTICO OFICIAL · AGENCIA TRIBUTARIA (AEAT)',
                'OFFICIAL ELECTRONIC SAD · SPANISH TAX AGENCY (AEAT)'
              )}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-[#152E52] hover:bg-[#1f3d6b] text-[#D4AF37] text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer border border-[#C5A059]/40"
            >
              <Printer className="w-3.5 h-3.5" />
              {tx('Imprimir Exemplar DUA', 'Imprimir Ejemplar DUA', 'Print SAD Copy')}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[#152E52] rounded-md text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Document Sheet */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 font-mono text-[11px] leading-tight text-slate-900 bg-white space-y-4">
          
          <div className="border-2 border-slate-900 p-4 bg-slate-50 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <div className="font-extrabold text-sm uppercase text-slate-950 tracking-wide">
                {tx(
                  'DOCUMENT ÚNIC ADMINISTRATIU (D.U.A.)',
                  'DOCUMENTO ÚNICO ADMINISTRATIVO (D.U.A.)',
                  'SINGLE ADMINISTRATIVE DOCUMENT (S.A.D.)'
                )}
              </div>
              <div className="text-[10px] text-slate-600 mt-0.5">
                {tx(
                  'DEPARTAMENT DE DUANES I IMPOSTOS ESPECIALS · FINESTRETA ÚNICA DUANERA (VUA)',
                  'DEPARTAMENTO DE ADUANAS E IMPUESTOS ESPECIALES · VENTANILLA ÚNICA ADUANERA (VUA)',
                  'DEPARTMENT OF CUSTOMS & EXCISE · CUSTOMS SINGLE WINDOW (VUA)'
                )}
              </div>
              <div className="text-[10px] font-bold text-slate-800 mt-1">
                {tx(
                  'EXEMPLAR NÚM. 8: PER AL DESTINATARI / IMPORTADOR',
                  'EJEMPLAR NÚM. 8: PARA EL DESTINATARIO / IMPORTADOR',
                  'COPY NO. 8: FOR CONSIGNEE / IMPORTER'
                )}
              </div>
            </div>

            <div className="text-right sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-300">
              <div className="font-bold text-xs text-slate-950">
                {tx('NÚMERO DE DECLARACIÓ / MRN:', 'NÚMERO DE DECLARACIÓN / MRN:', 'DECLARATION / MRN NUMBER:')}
              </div>
              <div className="text-sm font-extrabold text-slate-900 bg-white px-2 py-1 border border-slate-400 rounded mt-0.5">
                {localized.duaNumber}
              </div>
              <div className="text-[9px] text-slate-500 mt-1">
                CSV: AEAT-DUA-{localized.id.toUpperCase()}-902184
              </div>
            </div>
          </div>

          <div className="border border-slate-900 grid grid-cols-12 divide-x divide-y divide-slate-900">
            
            <div className="col-span-12 sm:col-span-4 p-2 bg-slate-50">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('1. DECLARACIÓ', '1. DECLARACIÓN', '1. DECLARATION')}
              </span>
              <span className="font-bold text-xs text-slate-950">
                {localized.operationType === 'Importació'
                  ? tx('IM / A (Definitiva)', 'IM / A (Definitiva)', 'IM / A (Release)')
                  : tx('EX / A (Exportació)', 'EX / A (Exportación)', 'EX / A (Export)')}
              </span>
            </div>

            <div className="col-span-12 sm:col-span-8 p-2">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('2. EXPEDIDOR / EXPORTADOR', '2. EXPEDIDOR / EXPORTADOR', '2. CONSIGNOR / EXPORTER')}
              </span>
              <div className="font-semibold text-slate-900">
                SHANGHAI INTERNATIONAL TRADING CORP LTD.
              </div>
              <div className="text-slate-600">
                Zone 4, Pudong Free Trade Zone, Shanghai, {tx('XINA', 'CHINA', 'CHINA')} (CN)
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 p-2">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('8. DESTINATARI / IMPORTADOR', '8. DESTINATARIO / IMPORTADOR', '8. CONSIGNEE / IMPORTER')}
              </span>
              <div className="font-bold text-slate-950">
                BIO-TECH CATALUNYA S.L.
              </div>
              <div className="text-slate-700">
                NIF / EORI: ESB64910291
              </div>
              <div className="text-slate-600">
                Polígon Industrial Pedrosa, 08908 L'Hospitalet de Llobregat, Barcelona
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 p-2 bg-slate-50">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('14. DECLARANT / REPRESENTANT', '14. DECLARANTE / REPRESENTANTE', '14. DECLARANT / REPRESENTATIVE')}
              </span>
              <div className="font-bold text-slate-950">
                {tx('DESPATXEM LOGÍSTICA I COMERÇ EXTERIOR S.L.', 'DESPATXEM LOGÍSTICA Y COMERCIO EXTERIOR S.L.', 'DESPATXEM LOGISTICS & FOREIGN TRADE S.L.')}
              </div>
              <div className="text-slate-700">
                NIF: B-66904128 · {tx('OEA-F CERTIFICAT', 'OEA-F CERTIFICADO', 'AEO-F CERTIFIED')} ES/AEOF/00004901
              </div>
              <div className="text-slate-600">
                {tx('Representació: Directa (Tipus 2)', 'Representación: Directa (Tipo 2)', 'Representation: Direct (Type 2)')} · {tx('Agent:', 'Agente:', 'Broker:')} {localized.assignedAgent.name}
              </div>
            </div>

            <div className="col-span-4 p-2">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('15. PAÍS D\'EXPEDICIÓ', '15. PAÍS DE EXPEDICIÓN', '15. COUNTRY OF DISPATCH')}
              </span>
              <span className="font-bold text-xs">{localized.origin.country} ({localized.origin.code.slice(0, 2)})</span>
            </div>
            <div className="col-span-4 p-2">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('17. PAÍS DE DESTINACIÓ', '17. PAÍS DE DESTINO', '17. COUNTRY OF DESTINATION')}
              </span>
              <span className="font-bold text-xs">{tx('ESPANYA (ES - UE)', 'ESPAÑA (ES - UE)', 'SPAIN (ES - EU)')}</span>
            </div>
            <div className="col-span-4 p-2">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('20. CONDICIONS LLIURAMENT', '20. CONDICIONES ENTREGA', '20. DELIVERY TERMS')}
              </span>
              <span className="font-bold text-xs">{localized.incoterm} ({localized.destination.city})</span>
            </div>

            <div className="col-span-6 p-2">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('18. MITJÀ DE TRANSPORT A L\'ARRIBADA', '18. MEDIO DE TRANSPORTE A LA LLEGADA', '18. MEANS OF TRANSPORT ON ARRIVAL')}
              </span>
              <span className="font-semibold">{localized.vesselOrFlight}</span>
            </div>
            <div className="col-span-6 p-2">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('31. CONTENIDOR / IDENTIFICADOR CÀRREGA', '31. CONTENEDOR / IDENTIFICADOR CARGA', '31. CONTAINER / CARGO ID')}
              </span>
              <span className="font-mono font-bold">{localized.containerOrBillNumber}</span>
            </div>

            <div className="col-span-12 sm:col-span-8 p-3">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('31. BULTS I DESCRIPCIÓ DE LA MERCADERIA', '31. BULTOS Y DESCRIPCIÓN DE LA MERCANCÍA', '31. PACKAGES AND GOODS DESCRIPTION')}
              </span>
              <div className="font-bold text-slate-900 mt-0.5">
                {localized.packagesCount} {tx('BULTS', 'BULTOS', 'PACKAGES')} ({localized.grossWeightKg.toLocaleString(localeCode)} KG {tx('BRUTS', 'BRUTOS', 'GROSS')})
              </div>
              <div className="text-slate-700 mt-1 leading-normal">
                {localized.taricDescription}
              </div>
            </div>

            <div className="col-span-12 sm:col-span-4 p-3 bg-slate-50">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('33. CODI DE LES MERCADERIES (TARIC)', '33. CÓDIGO DE MERCANCÍAS (TARIC)', '33. COMMODITY CODE (TARIC)')}
              </span>
              <div className="text-sm font-extrabold text-slate-950 font-mono mt-1">
                {localized.taricCode}
              </div>
              <div className="text-[10px] text-slate-500 mt-1">
                {tx('Nomenclatura Combinada Unió Europea', 'Nomenclatura Combinada Unión Europea', 'European Union Combined Nomenclature')}
              </div>
            </div>

            <div className="col-span-12 p-3 bg-white">
              <span className="font-bold block text-[9px] text-slate-600 mb-2">
                {tx('47. CÀLCUL DE LES LIQUIDACIONS (TRIBUTS AEAT)', '47. CÁLCULO DE LAS LIQUIDACIONES (TRIBUTOS AEAT)', '47. CALCULATION OF TAXES (AEAT DUTIES)')}
              </span>
              
              <table className="w-full text-left border-collapse border border-slate-300 text-[10px]">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 font-bold">
                    <th className="p-1.5">{tx('Concepte Tributari', 'Concepto Tributario', 'Tax Type')}</th>
                    <th className="p-1.5 text-right">{tx('Base Imposable (€)', 'Base Imponible (€)', 'Tax Base (€)')}</th>
                    <th className="p-1.5 text-right">{tx('Tipus (%)', 'Tipo (%)', 'Rate (%)')}</th>
                    <th className="p-1.5 text-right">{tx('Import Liquidat (€)', 'Importe Liquidado (€)', 'Amount (€)')}</th>
                    <th className="p-1.5 text-center">{tx('Forma de Pagament', 'Forma de Pago', 'Payment Method')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-1.5 font-bold">{tx('A00 - Drets d\'Aranzel Comunitari', 'A00 - Derechos de Arancel Comunitario', 'A00 - EU Customs Duty')}</td>
                    <td className="p-1.5 text-right tabular-nums">{localized.duties.cifValue.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €</td>
                    <td className="p-1.5 text-right tabular-nums">{localized.duties.dutyRatePercent} %</td>
                    <td className="p-1.5 text-right font-bold tabular-nums">{localized.duties.dutyAmount.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €</td>
                    <td className="p-1.5 text-center">{tx('F (Garantia OEA)', 'F (Garantía OEA)', 'F (AEO Guarantee)')}</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 font-bold">{tx('B00 - IVA a la Importació', 'B00 - IVA a la Importación', 'B00 - Import VAT')}</td>
                    <td className="p-1.5 text-right tabular-nums">{(localized.duties.cifValue + localized.duties.dutyAmount + localized.duties.thcTerminalFee).toLocaleString(localeCode, { minimumFractionDigits: 2 })} €</td>
                    <td className="p-1.5 text-right tabular-nums">{localized.duties.vatRatePercent} %</td>
                    <td className="p-1.5 text-right font-bold tabular-nums">{localized.duties.vatAmount.toLocaleString(localeCode, { minimumFractionDigits: 2 })} €</td>
                    <td className="p-1.5 text-center">{tx('Diferit Model 303', 'Diferido Modelo 303', 'Deferred Form 303')}</td>
                  </tr>
                  <tr className="bg-slate-100 font-bold text-slate-950">
                    <td className="p-1.5">{tx('TOTAL DEUTE DUANER LIQUIDAT', 'TOTAL DEUDA ADUANERA LIQUIDADA', 'TOTAL ASSESSED CUSTOMS DEBT')}</td>
                    <td colSpan={2}></td>
                    <td className="p-1.5 text-right tabular-nums text-xs">{(localized.duties.dutyAmount + localized.duties.vatAmount).toLocaleString(localeCode, { minimumFractionDigits: 2 })} €</td>
                    <td className="p-1.5 text-center text-emerald-800">{tx('CONFORME VUA', 'CONFORME VUA', 'VERIFIED VUA')}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="col-span-12 sm:col-span-6 p-3">
              <span className="font-bold block text-[9px] text-slate-600">
                {tx('54. LLOC, DATA I SIGNATURA DEL DECLARANT', '54. LUGAR, FECHA Y FIRMA DEL DECLARANTE', '54. PLACE, DATE & DECLARANT SIGNATURE')}
              </span>
              <div className="text-slate-800 mt-1">
                Barcelona, {localized.clearanceDate || '04/11/2026'}
              </div>
              <div className="font-bold text-slate-900 mt-1">
                {tx('DESPATXEM LOGÍSTICA S.L. - Representació Duanera Directa', 'DESPATXEM LOGÍSTICA S.L. - Representación Aduanera Directa', 'DESPATXEM LOGISTICS S.L. - Direct Customs Representation')}
              </div>
              <div className="text-[10px] text-slate-500 mt-1">
                {tx('Signat electrònicament amb certificat FNMT de representació', 'Firmado electrónicamente con certificado FNMT de representación', 'Digitally signed with accredited FNMT representation certificate')}
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 p-3 bg-slate-50 flex flex-col justify-between">
              <div>
                <span className="font-bold block text-[9px] text-slate-600">
                  {tx('C. DUANA DE DESPATX I RESULTAT DEL CONTROL', 'C. ADUANA DE DESPACHO Y RESULTADO DEL CONTROL', 'C. OFFICE OF CLEARANCE & CONTROL RESULT')}
                </span>
                <div className="mt-1 font-bold text-xs flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    localized.circuit === 'verd' ? 'bg-emerald-600' : localized.circuit === 'taronja' ? 'bg-amber-600' : 'bg-rose-600'
                  }`} />
                  <span className="text-slate-950">
                    {tx('CIRCUIT', 'CIRCUITO', 'CHANNEL')} {localized.circuit.toUpperCase()}:{' '}
                    {localized.circuit === 'verd'
                      ? tx('AUTORITZACIÓ DE LLEVANT', 'AUTORIZACIÓN DE LEVANTE', 'RELEASE AUTHORIZED')
                      : tx('CONTROL EN CURS', 'CONTROL EN CURSO', 'INSPECTION IN PROGRESS')}
                  </span>
                </div>
              </div>
              <div className="text-[9px] text-slate-500 font-mono mt-3">
                {tx('Codi Segur de Verificació:', 'Código Seguro de Verificación:', 'Secure Verification Code:')} CSV-AEAT-2026-X8849-BARCELONA
              </div>
            </div>

          </div>

          <div className="p-3 bg-slate-100 rounded border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] text-slate-600">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
              {tx(
                'Document electrònic transmès via servei web EDI SOAP amb el servidor central de l\'Agència Tributària.',
                'Documento electrónico transmitido vía servicio web EDI SOAP con el servidor central de la Agencia Tributaria.',
                'Electronic document transmitted via SOAP EDI web service to Spanish Tax Agency central servers.'
              )}
            </span>
            <span className="font-bold text-[#0A192F]">
              {tx(
                'Validesa Jurídica segons Codi Duaner de la Unió (CAU)',
                'Validez Jurídica según Código Aduanero de la Unión (CAU)',
                'Legal Validity under EU Union Customs Code (UCC)'
              )}
            </span>
          </div>

        </div>

        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#0A192F] hover:bg-[#152E52] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer border border-[#C5A059]/40 hover:border-[#C5A059]"
          >
            {tx('Tancar Visualitzador', 'Cerrar Visor', 'Close Viewer')}
          </button>
        </div>

      </div>
    </div>
  );
};
