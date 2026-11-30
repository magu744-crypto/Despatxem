import React, { useState, useEffect } from 'react';
import { INITIAL_SHIPMENTS } from './data/mockCustomsData';
import { CustomsShipment, CustomsServiceItem, RouteRate } from './types/customs';
import { Header, AppView } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceCatalog } from './components/ServiceCatalog';
import { TariffCalculator } from './components/TariffCalculator';
import { RealTimeRatesTable } from './components/RealTimeRatesTable';
import { PredictiveComplianceChecker } from './components/PredictiveComplianceChecker';
import { BureaucracyComparison } from './components/BureaucracyComparison';
import { Dashboard } from './components/Dashboard';
import { ShipmentDetailModal } from './components/ShipmentDetailModal';
import { OfficialDuaModal } from './components/OfficialDuaModal';
import { NewShipmentModal } from './components/NewShipmentModal';
import { CertificationsAndTrust } from './components/CertificationsAndTrust';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { BlogPage } from './components/BlogPage';
import { Footer } from './components/Footer';
import TrackingPage from './app/tracking/page';
import { CheckCircle2, ArrowRight, PackageCheck } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { tx } = useLanguage();
  const [currentView, setCurrentView] = useState<AppView>(() =>
    typeof window !== 'undefined' && window.location.pathname === '/tracking' ? 'tracking' : 'home'
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentView(window.location.pathname === '/tracking' ? 'tracking' : 'home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  const [shipments, setShipments] = useState<CustomsShipment[]>(INITIAL_SHIPMENTS);
  const [selectedShipment, setSelectedShipment] = useState<CustomsShipment | null>(null);
  const [officialDuaShipment, setOfficialDuaShipment] = useState<CustomsShipment | null>(null);
  const [isNewShipmentModalOpen, setIsNewShipmentModalOpen] = useState(false);
  const [initialServiceForModal, setInitialServiceForModal] = useState<any>(null);
  const [toastNotification, setToastNotification] = useState<string | null>(null);

  const showNotification = (message: string) => {
    setToastNotification(message);
    setTimeout(() => {
      setToastNotification(null);
    }, 4500);
  };

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
    if (typeof window !== 'undefined') {
      const targetPath = view === 'tracking' ? '/tracking' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchTracking = (query: string) => {
    const q = query.toLowerCase().trim();
    const found = shipments.find(s => 
      s.trackingNumber.toLowerCase().includes(q) ||
      s.duaNumber.toLowerCase().includes(q) ||
      s.clientRef.toLowerCase().includes(q)
    );

    if (found) {
      setSelectedShipment(found);
      showNotification(
        `${tx('Expedient trobat', 'Expediente encontrado', 'File found')}: ${found.trackingNumber} (${found.duaNumber})`
      );
    } else {
      navigateTo('dashboard');
      showNotification(
        tx(
          `Cercant "${query}" al Panell de Despatxos...`,
          `Buscando "${query}" en el Panel de Despachos...`,
          `Searching "${query}" in Clearance Dashboard...`
        )
      );
    }
  };

  const handleSelectServiceToBook = (service: CustomsServiceItem) => {
    setInitialServiceForModal(service);
    setIsNewShipmentModalOpen(true);
  };

  const handleSelectRouteForQuote = (route: RouteRate) => {
    navigateTo('calculator');
    showNotification(
      `${tx('Ruta seleccionada', 'Ruta seleccionada', 'Selected route')}: ${route.origin} → ${route.destination}`
    );
  };

  const handleBookShipmentFromQuote = (quoteData: any) => {
    setInitialServiceForModal(quoteData);
    setIsNewShipmentModalOpen(true);
  };

  const handleCreateNewShipment = (newShipment: CustomsShipment) => {
    setShipments(prev => [newShipment, ...prev]);
    setSelectedShipment(newShipment);
    navigateTo('dashboard');
    showNotification(
      `${tx('Nou DUA telemàtic generat amb èxit', 'Nuevo DUA telemático generado con éxito', 'New electronic SAD generated')}: ${newShipment.duaNumber}!`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EFF4F4] text-slate-900">
      
      {/* Toast feedback banner */}
      {toastNotification && (
        <div className="fixed top-20 right-4 z-50 bg-[#2E4D51] text-white px-4 py-3 rounded-xl shadow-xl border border-[#C8AB83]/40 flex items-center gap-3 text-xs animate-in slide-in-from-top-2 duration-200 max-w-[calc(100vw-2rem)]">
          <CheckCircle2 className="w-4 h-4 text-[#EEC584] shrink-0" />
          <span>{toastNotification}</span>
        </div>
      )}

      {/* Header with responsive menu and full navigation */}
      <Header
        currentView={currentView}
        onNavigate={navigateTo}
        onOpenNewShipment={() => {
          setInitialServiceForModal(null);
          setIsNewShipmentModalOpen(true);
        }}
        activeShipmentsCount={shipments.length}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              onSearchTracking={handleSearchTracking}
              onNavigateToCalculator={() => navigateTo('calculator')}
              onNavigateToDashboard={() => navigateTo('dashboard')}
            />

            {/* Predictive Compliance Engine */}
            <PredictiveComplianceChecker
              onStartClearanceWithConfig={(cfg) => {
                setInitialServiceForModal(cfg);
                setIsNewShipmentModalOpen(true);
              }}
            />

            {/* Red Tape vs. Predictive Transparency Comparison */}
            <BureaucracyComparison />

            <ServiceCatalog
              onSelectServiceToBook={handleSelectServiceToBook}
            />

            <TariffCalculator
              onBookShipmentFromQuote={handleBookShipmentFromQuote}
            />

            <RealTimeRatesTable
              onSelectRouteForQuote={handleSelectRouteForQuote}
            />

            <CertificationsAndTrust showFictitiousNotice />

            {/* Direct Dashboard Callout Section */}
            <section className="py-16 bg-[#2E4D51] text-white border-t border-[#C8AB83]/20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <span className="text-xs font-mono text-[#EEC584] uppercase tracking-wider block mb-2 font-semibold">
                    {tx('Espai per a Empreses Importadores i Exportadores', 'Espacio para Empresas Importadoras y Exportadoras', 'Portal for Importers & Exporters')}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white text-balance">
                    {tx('Gestiona tots els teus despatxos des del Panell B2B', 'Gestiona todos tus despachos desde el Panel B2B', 'Manage all your customs clearances in the B2B Dashboard')}
                  </h3>
                  <p className="text-sm text-slate-300 max-w-xl mt-2">
                    {tx(
                      'Accés en temps real als canals de l\'AEAT, descàrrega de DUA oficials i assistència directa amb agent de duanes col·legiat.',
                      'Acceso en tiempo real a los canales de la AEAT, descarga de DUA oficiales y asistencia directa con agente de aduanas colegiado.',
                      'Real-time AEAT channel visibility, official SAD downloads, and direct chat with a licensed customs broker.'
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <button
                    onClick={() => navigateTo('dashboard')}
                    className="px-6 py-3 bg-[#C8AB83] hover:bg-[#8A6C44] text-[#2E4D51] rounded-lg text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
                  >
                    {tx('Entrar al Panell B2B', 'Entrar al Panel B2B', 'Open B2B Dashboard')}
                    <ArrowRight className="w-4 h-4 text-[#2E4D51]" />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {currentView === 'services' && (
          <div>
            <section className="bg-[#2E4D51] text-white py-12 sm:py-16 border-b border-[#C8AB83]/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EEC584]">
                    <PackageCheck className="w-4 h-4 text-[#EEC584]" />
                    <span>{tx('Catàleg Integral de Comerç Exterior', 'Catálogo Integral de Comercio Exterior', 'Complete Foreign Trade Catalog')}</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                    {tx('Serveis Duaners, Tràmits PIF i Tarifes Transparents', 'Servicios Aduaneros, Trámites PIF y Tarifas Transparentes', 'Customs Brokerage, BCP Inspections & Transparent Pricing')}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {tx(
                      'Contracta en línia despatxos DUA d\'importació/exportació, inspeccions para-aduaneres, consultoria TARIC i nòlits internacionals amb preu tancat.',
                      'Contrata en línea despachos DUA de importación/exportación, inspecciones para-aduaneras, consultoría TARIC y fletes internacionales con precio cerrado.',
                      'Book online import/export SAD clearances, border controls, TARIC advisory, and international freight with locked-in pricing.'
                    )}
                  </p>
                </div>
              </div>
            </section>
            <ServiceCatalog onSelectServiceToBook={handleSelectServiceToBook} />
            <TariffCalculator onBookShipmentFromQuote={handleBookShipmentFromQuote} />
            <RealTimeRatesTable onSelectRouteForQuote={handleSelectRouteForQuote} />
          </div>
        )}

        {currentView === 'tracking' && (
          <TrackingPage />
        )}

        {currentView === 'about' && (
          <AboutPage onNavigate={navigateTo} />
        )}

        {currentView === 'blog' && (
          <BlogPage onNavigate={navigateTo} />
        )}

        {currentView === 'contact' && (
          <ContactPage onShowNotification={showNotification} />
        )}

        {currentView === 'dashboard' && (
          <Dashboard
            shipments={shipments}
            onOpenNewShipment={() => {
              setInitialServiceForModal(null);
              setIsNewShipmentModalOpen(true);
            }}
            onSelectShipment={(shp) => setSelectedShipment(shp)}
            onViewOfficialDua={(shp) => setOfficialDuaShipment(shp)}
          />
        )}

        {currentView === 'calculator' && (
          <div className="pt-4">
            <TariffCalculator
              onBookShipmentFromQuote={handleBookShipmentFromQuote}
            />
            <RealTimeRatesTable
              onSelectRouteForQuote={handleSelectRouteForQuote}
            />
          </div>
        )}

        {currentView === 'rates' && (
          <div className="pt-4">
            <RealTimeRatesTable
              onSelectRouteForQuote={handleSelectRouteForQuote}
            />
            <ServiceCatalog
              onSelectServiceToBook={handleSelectServiceToBook}
            />
          </div>
        )}
      </main>

      {/* Shipment Detail Modal Drawer */}
      <ShipmentDetailModal
        shipment={selectedShipment}
        onClose={() => setSelectedShipment(null)}
        onViewOfficialDua={(shp) => setOfficialDuaShipment(shp)}
      />

      {/* Official AEAT DUA Modal */}
      <OfficialDuaModal
        shipment={officialDuaShipment}
        onClose={() => setOfficialDuaShipment(null)}
      />

      {/* New Shipment / Booking Modal */}
      <NewShipmentModal
        isOpen={isNewShipmentModalOpen}
        onClose={() => {
          setIsNewShipmentModalOpen(false);
          setInitialServiceForModal(null);
        }}
        onCreateShipment={handleCreateNewShipment}
        initialService={initialServiceForModal}
      />

      {/* Corporate Footer repeated on all pages */}
      <Footer onNavigate={navigateTo} />

    </div>
  );
}
