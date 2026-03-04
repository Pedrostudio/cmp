
import React, { useState } from 'react';
import { Calendar, ChevronRight, Menu, X, User, CreditCard } from 'lucide-react';
import Logo from './Logo';
import type { ViewType } from '../App';

interface HeaderProps {
  scrolled: boolean;
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Header: React.FC<HeaderProps> = ({ scrolled, currentView, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: ViewType }[] = [
    { label: 'Início', view: 'home' },
    { label: 'Clínicas', view: 'clinics' },
    { label: 'Serviços', view: 'services' },
    { label: 'Médicos', view: 'doctors' },
    { label: 'Cartão CMP', view: 'health-card' }, // Novo Item
    { label: 'Notícias', view: 'news' },
    { label: 'Acordos', view: 'partners' },
    { label: 'Praça Work', view: 'medicina-trabalho' },
    { label: 'Praça Lab', view: 'analises-clinicas' },
  ];

  const handleNavigate = (view: ViewType) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 flex items-center ${
          scrolled || isMobileMenuOpen ? 'bg-white shadow-[0_4px_30px_rgba(0,0,0,0.05)] border-b border-gray-100' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center max-w-[1440px]">
          {/* Logo Clínicas CMP */}
          <button 
            onClick={() => handleNavigate('home')}
            className="flex items-center space-x-3 group outline-none text-left z-50"
          >
            <Logo className="h-10 md:h-12 w-auto transition-transform group-hover:scale-105 duration-300" theme="light" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavigate(item.view)}
                className={`text-[14px] font-semibold transition-all hover:text-[#00AEEF] ${
                  currentView === item.view ? 'nav-link-active' : 'text-gray-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Toggle & Desktop Actions */}
          <div className="flex items-center space-x-2 md:space-x-3">
            {/* Reduced size Marcar Agora */}
            <button 
              onClick={() => handleNavigate('appointment')}
              className="hidden sm:flex cta-gradient text-white px-4 py-2 rounded-full font-bold shadow-lg shadow-blue-100 items-center space-x-1.5 hover:shadow-blue-200 hover:-translate-y-0.5 transition-all text-[13px] xl:text-[14px]"
            >
              <Calendar size={16} />
              <span>Marcar</span>
              <ChevronRight size={14} />
            </button>

            {/* New Patient Portal Button */}
            <button 
              onClick={() => handleNavigate('login')}
              className="hidden sm:flex bg-gray-900 text-white px-4 py-2 rounded-full font-bold shadow-lg items-center space-x-1.5 hover:bg-gray-800 hover:-translate-y-0.5 transition-all text-[13px] xl:text-[14px]"
            >
              <User size={16} />
              <span>Portal Utente</span>
            </button>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 text-gray-600 hover:text-[#00AEEF] transition-colors z-50"
              aria-label="Abrir Menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-white transition-transform duration-500 xl:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full pt-28 px-8 pb-12 overflow-y-auto">
          <div className="space-y-6 flex-grow">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavigate(item.view)}
                className={`block w-full text-left text-2xl font-bold font-poppins transition-colors ${
                  currentView === item.view ? 'text-[#00AEEF]' : 'text-gray-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="space-y-4 pt-8 border-t border-gray-100">
             <button 
                onClick={() => handleNavigate('appointment')}
                className="w-full cta-gradient text-white py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center space-x-3 text-lg"
              >
                <Calendar size={20} />
                <span>Marcar Consulta</span>
              </button>
              <button 
                onClick={() => handleNavigate('login')}
                className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center space-x-3 text-lg"
              >
                <User size={20} />
                <span>Portal do Utente</span>
              </button>
              <div className="text-center text-gray-400 text-sm mt-4">
                A cuidar da sua saúde em Portugal.
              </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
