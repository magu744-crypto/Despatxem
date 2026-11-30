import React, { useState } from 'react';
import { LayoutDashboard, Menu, X, ChevronRight, Plus, Globe } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';

export type AppView =
  | 'home'
  | 'services'
  | 'tracking'
  | 'about'
  | 'contact'
  | 'blog'
  | 'dashboard'
  | 'calculator'
  | 'rates';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenNewShipment: () => void;
  activeShipmentsCount: number;
}

const LANG_OPTIONS: Array<{ code: Language; short: string; full: string }> = [
  { code: 'ca', short: 'CA', full: 'Català' },
  { code: 'es', short: 'ES', full: 'Castellano' },
  { code: 'en', short: 'EN', full: 'English' },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenNewShipment,
  activeShipmentsCount,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, setLang, tx } = useLanguage();

  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'home', label: tx('Inici', 'Inicio', 'Home') },
    { id: 'services', label: tx('Serveis', 'Servicios', 'Services') },
    { id: 'tracking', label: tx('Seguiment', 'Seguimiento', 'Tracking') },
    { id: 'about', label: tx('Qui Som', 'Quiénes Somos', 'About Us') },
    { id: 'blog', label: tx('Blog', 'Blog', 'Blog') },
    { id: 'contact', label: tx('Contacte', 'Contacto', 'Contact') },
  ];

  const handleNavClick = (view: AppView) => {
    setIsMobileMenuOpen(false);
    onNavigate(view);
  };

  const isServicesActive =
    currentView === 'services' || currentView === 'calculator' || currentView === 'rates';

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#2E4D51]/10 shadow-2xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-18">
        {/* Zone 1: Brand logo, symbol + wordmark lockup */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 sm:gap-2.5 text-left focus:outline-none group cursor-pointer shrink-0 py-1"
          aria-label={tx('DESPATXEM - Inici', 'DESPATXEM - Inicio', 'DESPATXEM - Home')}
        >
          <img
            src="/assets/aistudio/DESPATXEM_simbol_DP_transparent_e815376b.png"
            alt="DESPATXEM"
            className="h-8 sm:h-10 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <img
            src="/assets/aistudio/DESPATXEM_nom_i_lema_transparent_c0bef9ba.png"
            alt={tx(
              'DESPATXEM · Solucions Globals de Comerç Internacional',
              'DESPATXEM · Soluciones Globales de Comercio Internacional',
              'DESPATXEM · Global International Trade Solutions'
            )}
            className="h-6 sm:h-8 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.01]"
          />
        </button>

        {/* Zone 2: Desktop nav links */}
        <nav
          aria-label={tx('Navegació principal', 'Navegación principal', 'Main navigation')}
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#354C4F]"
        >
          {navItems.map((item) => {
            const isActive =
              item.id === 'services' ? isServicesActive : currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#2E4D51] cursor-pointer py-1 ${
                  isActive
                    ? 'text-[#2E4D51] font-bold border-b-2 border-[#C8AB83]'
                    : 'border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary action + Mobile hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Desktop / Tablet Segmented Language Switcher */}
          <div
            role="group"
            aria-label={tx('Selector d’idioma', 'Selector de idioma', 'Language selector')}
            className="hidden sm:flex items-center gap-0.5 p-0.5 rounded-lg bg-[#F4F5F7] border border-[#2E4D51]/15"
          >
            <Globe className="w-3.5 h-3.5 text-[#2E4D51]/70 ml-1.5 mr-1 shrink-0" />
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                title={opt.full}
                aria-pressed={lang === opt.code}
                className={`px-2 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#2E4D51] text-[#EEC584] shadow-2xs'
                    : 'text-[#354C4F] hover:text-[#2E4D51] hover:bg-white/70'
                }`}
              >
                {opt.short}
              </button>
            ))}
          </div>

          {currentView === 'dashboard' ? (
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenNewShipment();
              }}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#2E4D51] bg-[#C8AB83] hover:bg-[#EEC584] rounded-lg transition-all whitespace-nowrap cursor-pointer shadow-xs border border-[#8A6C44]"
            >
              <Plus className="w-3.5 h-3.5" />
              {tx('Nou Despatx DUA', 'Nuevo Despacho DUA', 'New SAD Clearance')}
            </button>
          ) : (
            <button
              onClick={() => handleNavClick('dashboard')}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#2E4D51] bg-[#C8AB83] hover:bg-[#EEC584] rounded-lg transition-all whitespace-nowrap cursor-pointer shadow-xs border border-[#8A6C44]"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>{tx('Panell Client OEA', 'Panel Cliente OEA', 'AEO Client Portal')}</span>
              <span className="px-1.5 py-0.5 rounded bg-[#2E4D51] text-[#EEC584] font-mono text-[10px]">
                {activeShipmentsCount}
              </span>
            </button>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={
              isMobileMenuOpen
                ? tx('Tancar menú', 'Cerrar menú', 'Close menu')
                : tx('Obrir menú de navegació', 'Abrir menú de navegación', 'Open navigation menu')
            }
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden p-2 rounded-lg bg-[#2E4D51] text-[#EEC584] border border-[#C8AB83]/40 hover:bg-[#55868C] transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#2E4D51] text-white border-t border-[#C8AB83]/30 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
          <nav
            aria-label={tx('Navegació mòbil', 'Navegación móvil', 'Mobile navigation')}
            className="max-w-7xl mx-auto px-4 py-4 space-y-1.5"
          >
            {/* Mobile Language Switcher */}
            <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-lg bg-[#3B6267] border border-[#55868C]">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#EEC584]" />
                {tx('Idioma', 'Idioma', 'Language')}
              </span>
              <div className="flex items-center gap-1">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                      lang === opt.code
                        ? 'bg-[#C8AB83] text-[#2E4D51]'
                        : 'text-slate-300 hover:text-white bg-[#55868C]/60'
                    }`}
                  >
                    {opt.full}
                  </button>
                ))}
              </div>
            </div>

            {navItems.map((item) => {
              const isActive =
                item.id === 'services' ? isServicesActive : currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#3B6267] text-[#EEC584] border-l-4 border-[#EEC584]'
                      : 'text-slate-200 hover:bg-[#55868C]/60 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#C8AB83]" />
                </button>
              );
            })}

            {/* Secondary quick tools on mobile */}
            <div className="pt-2 mt-2 border-t border-[#55868C] grid grid-cols-2 gap-2">
              <button
                onClick={() => handleNavClick('calculator')}
                className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                  currentView === 'calculator'
                    ? 'bg-[#3B6267] text-[#EEC584]'
                    : 'bg-[#3B6267]/60 text-slate-200 hover:text-white'
                }`}
              >
                {tx('Calculadora TARIC', 'Calculadora TARIC', 'TARIC Calculator')}
              </button>
              <button
                onClick={() => handleNavClick('rates')}
                className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                  currentView === 'rates'
                    ? 'bg-[#3B6267] text-[#EEC584]'
                    : 'bg-[#3B6267]/60 text-slate-200 hover:text-white'
                }`}
              >
                {tx('Tarifes en Temps Real', 'Tarifas en Tiempo Real', 'Live Freight Rates')}
              </button>
            </div>

            {/* Mobile Primary Action */}
            <div className="pt-3">
              {currentView === 'dashboard' ? (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenNewShipment();
                  }}
                  className="w-full py-2.5 px-4 text-xs font-bold text-[#2E4D51] bg-[#C8AB83] hover:bg-[#EEC584] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {tx('Sol·licitar Nou Despatx DUA', 'Solicitar Nuevo Despacho DUA', 'Request New SAD Clearance')}
                </button>
              ) : (
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className="w-full py-2.5 px-4 text-xs font-bold text-[#2E4D51] bg-[#C8AB83] hover:bg-[#EEC584] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>
                    {tx('Panell Client OEA', 'Panel Cliente OEA', 'AEO Client Portal')} ({activeShipmentsCount})
                  </span>
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
