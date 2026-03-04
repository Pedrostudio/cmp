
import React, { useEffect, useState } from 'react';
import { X, CreditCard, ArrowRight, CheckCircle2 } from 'lucide-react';

// Move ViewType export to the top to resolve circular dependency issues
export type ViewType = 'home' | 'services' | 'doctors' | 'news' | 'partners' | 'appointment' | 'clinics' | 'login' | 'health-card' | 'medicina-trabalho' | 'analises-clinicas';

import Splash from './components/Splash';
import Header from './components/Header';
import Hero from './components/Hero';
import AppointmentFilter from './components/AppointmentFilter';
import Services from './components/Services';
import VisualMetrics from './components/VisualMetrics';
import Doctors, { Doctor } from './components/Doctors';
import News from './components/News';
import Partners from './components/Partners';
import Footer from './components/Footer';

// Page Views
import ServicesView from './views/ServicesView';
import DoctorsView from './views/DoctorsView';
import NewsView from './views/NewsView';
import PartnersView from './views/PartnersView';
import AppointmentView from './views/AppointmentView';
import ClinicsView from './views/ClinicsView';
import LoginView from './views/LoginView';
import HealthCardView from './views/HealthCardView';
import MedicinaTrabalhoView from './views/MedicinaTrabalhoView';
import AnalisesClinicasView from './views/AnalisesClinicasView';

export interface BookingParams {
  specialty?: string;
  exam?: string;
  location?: string;
  doctor?: string;
}

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [bookingParams, setBookingParams] = useState<BookingParams>({});
  
  // Estado para o Popup Promocional
  const [showPromoPopup, setShowPromoPopup] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Disparar popup após 2 segundos se estiver na home
    const timer = setTimeout(() => {
      const hasSeenPromo = sessionStorage.getItem('cmp_promo_seen');
      if (!hasSeenPromo) {
        setShowPromoPopup(true);
      }
    }, 2000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const handleBookingNavigate = (params?: BookingParams) => {
    if (params) setBookingParams(params);
    setCurrentView('appointment');
  };

  const handleBookDoctor = (doctor: Doctor) => {
    handleBookingNavigate({
      specialty: doctor.specialty,
      location: doctor.locations[0],
      doctor: doctor.name
    });
  };

  const handleClosePromo = () => {
    setShowPromoPopup(false);
    sessionStorage.setItem('cmp_promo_seen', 'true');
  };

  const handleOpenHealthCard = () => {
    handleClosePromo();
    setCurrentView('health-card');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'services':
        return <ServicesView />;
      case 'doctors':
        return <DoctorsView onBook={handleBookDoctor} />;
      case 'news':
        return <NewsView onNavigate={setCurrentView} />;
      case 'partners':
        return <PartnersView />;
      case 'clinics':
        return <ClinicsView />;
      case 'login':
        return <LoginView onNavigate={setCurrentView} />;
      case 'health-card':
        return <HealthCardView onNavigate={setCurrentView} />;
      case 'medicina-trabalho':
        return <MedicinaTrabalhoView />;
      case 'analises-clinicas':
        return <AnalisesClinicasView />;
      case 'appointment':
        return <AppointmentView initialParams={bookingParams} onNavigate={setCurrentView} />;
      default:
        return (
          <div className="animate-view-entry">
            <Hero />
            <AppointmentFilter onNavigate={handleBookingNavigate} />
            <Services limit={4} onMore={() => setCurrentView('services')} />
            <VisualMetrics />
            <Doctors 
              onMore={() => setCurrentView('doctors')} 
              onBook={handleBookDoctor}
            />
            <News onMore={() => setCurrentView('news')} />
            <Partners onMore={() => setCurrentView('partners')} />
          </div>
        );
    }
  };

  // Do not show common header/footer on login page for a cleaner experience
  if (currentView === 'login') {
    return <div className="min-h-screen">{renderContent()}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {showSplash && <Splash onDone={(view) => { setShowSplash(false); if (view) setCurrentView(view); }} />}
      <Header 
        scrolled={scrolled} 
        currentView={currentView} 
        onNavigate={setCurrentView} 
      />
      <main className="flex-grow pt-[80px]">
        {renderContent()}
      </main>
      <Footer onNavigate={setCurrentView} />

      {/* POPUP PROMOCIONAL CARTÃO SAÚDE */}
      {showPromoPopup && currentView === 'home' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative bg-white rounded-[20px] shadow-2xl max-w-[900px] w-full overflow-hidden flex flex-col md:flex-row animate-view-entry">
            <button 
              onClick={handleClosePromo}
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center transition-colors"
            >
              <X size={20} className="text-gray-700" />
            </button>

            {/* Imagem / Lado Esquerdo */}
            <div className="w-full md:w-5/12 bg-[#00AEEF] relative overflow-hidden flex items-end justify-center min-h-[250px] group">
               {/* Imagem Otimizada via Cloudinary (w_800, f_auto, q_auto) */}
               <img 
                 src="https://res.cloudinary.com/dig3rrbzf/image/upload/w_800,f_auto,q_auto/v1771429495/47609d0ccf314cc1b0a9b8467a0705fd_aefbvh.png" 
                 alt="Médico CMP" 
                 className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
               />
               <div className="relative z-10 p-8 text-white w-full bg-gradient-to-t from-[#00AEEF] to-transparent">
                  <div className="inline-block bg-yellow-400 text-[#00AEEF] text-xs font-black uppercase tracking-widest px-3 py-1 rounded-lg mb-2 shadow-sm">
                    Adesão Gratuita
                  </div>
                  <h3 className="text-3xl font-black font-poppins leading-none">Cartão CMP Saúde</h3>
               </div>
            </div>

            {/* Conteúdo / Lado Direito */}
            <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-center bg-white">
               <h2 className="text-2xl font-bold text-gray-900 mb-4 font-poppins">Cuide de si sem limites.</h2>
               <p className="text-gray-500 mb-8 leading-relaxed">
                 Aderir ao Cartão CMP é garantir acesso a cuidados de saúde premium a preços reduzidos, sem período de carência e sem exclusão de doenças.
               </p>
               
               <ul className="space-y-3 mb-8">
                 <li className="flex items-center gap-3 text-sm font-bold text-gray-700">
                    <CheckCircle2 size={18} className="text-green-500" /> Consultas e Exames incluídos
                 </li>
                 <li className="flex items-center gap-3 text-sm font-bold text-gray-700">
                    <CheckCircle2 size={18} className="text-green-500" /> Sem limite de idade
                 </li>
                 <li className="flex items-center gap-3 text-sm font-bold text-gray-700">
                    <CheckCircle2 size={18} className="text-green-500" /> Utilização imediata
                 </li>
               </ul>

               <div className="flex gap-4">
                  <button 
                    onClick={handleOpenHealthCard}
                    className="flex-1 bg-[#00AEEF] hover:bg-[#0090c5] text-white py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-blue-200 transition-all hover:-translate-y-1"
                  >
                    Quero Aderir <ArrowRight size={20} />
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
