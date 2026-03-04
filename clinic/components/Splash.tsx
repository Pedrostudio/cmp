
import React, { useState, useEffect, useRef } from 'react';
import logoSplash from '../assets/splash/logo_splash.png';
import splashFundo from '../assets/splash/splash-fundo2.jpg';
import logoPracaLab from '../assets/splash/logo-praca-lab.png';
import logoPracaWork from '../assets/splash/logo-praca-work.png';
import logoPracaSaude from '../assets/splash/logo-praca-saude.png';
import type { ViewType } from '../App';

interface SplashProps {
  onDone: (view?: ViewType) => void;
}

const Splash: React.FC<SplashProps> = ({ onDone }) => {
  const [phase, setPhase] = useState<'loading' | 'main' | 'exiting'>('loading');
  const pendingView = useRef<ViewType | undefined>(undefined);

  useEffect(() => {
    const t = setTimeout(() => setPhase('main'), 2200);
    return () => clearTimeout(t);
  }, []);

  const handleExit = (view?: ViewType) => {
    pendingView.current = view;
    setPhase('exiting');
  };

  return (
    <>
      <style>{`
        @keyframes splashBarFill { to { width: 100%; } }
        @keyframes splashFadeUp  { to { opacity: 1; transform: translateY(0) scale(1); } }
        .spl-logo { opacity:0; transform:translateY(12px) scale(.96); animation:splashFadeUp .7s .2s ease forwards; }
        .spl-bar  { height:100%; width:0; background:linear-gradient(90deg,#00AEEF,#4ECDC4); border-radius:99px; animation:splashBarFill 1.6s .4s ease forwards; }
        .spl-tag  { opacity:0; transform:translateY(10px); animation:splashFadeUp .6s .8s ease forwards; font-size:.7rem; font-weight:600; letter-spacing:.2em; text-transform:uppercase; color:#00AEEF; font-family:'Poppins',sans-serif; }
        .spl-svc  { transition: transform .22s ease, box-shadow .22s ease, filter .22s ease; }
        .spl-svc:hover { transform: translateY(-6px) scale(1.03); box-shadow: 0 20px 40px rgba(0,0,0,.25); filter: brightness(1.12); }
        .btn-spl-ghost:hover { border-color:#00AEEF !important; color:#00AEEF !important; }
      `}</style>

      {/* ── Overlay wrapper ── */}
      <div
        className="fixed inset-0 z-[9999]"
        style={{ transition: 'opacity .55s ease', opacity: phase === 'exiting' ? 0 : 1, pointerEvents: phase === 'exiting' ? 'none' : 'auto' }}
        onTransitionEnd={() => { if (phase === 'exiting') onDone(pendingView.current); }}
      >

        {/* ── Phase 1: loader (white screen) ── */}
        <div
          className="absolute inset-0 bg-white flex flex-col items-center justify-center gap-6"
          style={{ transition: 'opacity .5s ease', opacity: phase === 'loading' ? 1 : 0, pointerEvents: phase === 'loading' ? 'auto' : 'none' }}
        >
          <img className="spl-logo" src={logoSplash} alt="Praça Saúde" style={{ height: 52, width: 'auto' }} />
          <div style={{ width: 160, height: 3, background: '#dceef8', borderRadius: 99, overflow: 'hidden' }}>
            <div className="spl-bar" />
          </div>
          <span className="spl-tag">Ciência · Cuidado · Proximidade</span>
        </div>

        {/* ── Phase 2: glass card on splash background ── */}
        <div
          className="absolute inset-0 flex items-center justify-center p-4 sm:p-8"
          style={{
            backgroundImage: `url(${splashFundo})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'opacity .5s ease',
            opacity: phase === 'main' || phase === 'exiting' ? 1 : 0,
          }}
        >
          {/* Glass card — fixed height on desktop so service cards can fill space */}
          <div
            className="w-full flex flex-col overflow-hidden"
            style={{
              maxWidth: 900,
              height: 'auto',
              background: 'linear-gradient(165deg,rgba(255,255,255,.9) 0%,rgba(200,236,255,.8) 100%)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,.85)',
              borderRadius: '1.5rem',
              boxShadow: '0 30px 80px rgba(0,100,160,.18),inset 0 1px 0 rgba(255,255,255,.9)',
            }}
          >
            {/* Top: logo + CTAs + tagline */}
            <div className="flex flex-col items-center text-center gap-3 sm:gap-5 px-4 sm:px-10 pt-6 sm:pt-14 pb-3 sm:pb-5" style={{ flexShrink: 0 }}>

              {/* Logo + buttons em coluna com largura partilhada */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                <img src={logoSplash} alt="Praça Saúde" style={{ height: 52, width: 'auto', maxWidth: '100%' }} />

              <div className="flex gap-3 flex-wrap justify-center">
                <button
                  onClick={() => handleExit('appointment')}
                  style={{
                    background: '#00AEEF', color: '#fff', border: 'none', cursor: 'pointer',
                    padding: '.6rem 1.5rem', borderRadius: 12, fontWeight: 700, fontSize: '.88rem',
                    display: 'flex', alignItems: 'center', gap: '.4rem',
                    boxShadow: '0 6px 20px rgba(0,174,239,.35)', fontFamily: "'Poppins',sans-serif",
                    transition: 'all .2s',
                  }}
                  onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.background = '#0098d4'; (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.background = '#00AEEF'; (e.currentTarget as HTMLButtonElement).style.transform = 'none'; }}
                >
                  <svg style={{ width: 14, height: 14, flexShrink: 0 }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zm-7 5h5v5h-5z" />
                  </svg>
                  Marcar Consulta
                </button>

                <button
                  className="btn-spl-ghost"
                  onClick={() => handleExit()}
                  style={{
                    background: 'rgba(255,255,255,.65)', color: '#0d2f45', cursor: 'pointer',
                    padding: '.6rem 1.5rem', borderRadius: 12, fontWeight: 700, fontSize: '.88rem',
                    border: '1.5px solid rgba(0,174,239,.4)', backdropFilter: 'blur(8px)',
                    display: 'flex', alignItems: 'center', gap: '.4rem',
                    fontFamily: "'Poppins',sans-serif", transition: 'all .2s',
                  }}
                >
                  Entrar no Site
                  <svg style={{ width: 14, height: 14, flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </button>
              </div>
              </div>{/* fim wrapper logo+buttons */}

              <p style={{ color: '#00AEEF', fontWeight: 500, fontSize: 'clamp(1rem,1.8vw,1.4rem)', fontFamily: "'Poppins',sans-serif", marginTop: '1.25rem', marginBottom: '.25rem' }}>
                Ciência · Cuidado · Proximidade
              </p>
            </div>

            {/* Service cards grid */}
            <div
              className="grid grid-cols-3 gap-2 sm:gap-4 px-4 sm:px-8 pb-4 sm:pb-8 pt-2 sm:pt-4"
            >
              {[
                { bg: '#00AEEF', title: 'Análises\nClínicas', logo: logoPracaLab, alt: 'Praça Lab', view: 'analises-clinicas' as ViewType },
                { bg: '#2E5070', title: 'Medicina\ndo Trabalho', logo: logoPracaWork, alt: 'Praça Work', view: 'medicina-trabalho' as ViewType },
                { bg: '#3A6080', title: 'Consultas\nExames', logo: logoPracaSaude, alt: 'Praça Saúde', view: 'services' as ViewType },
              ].map(({ bg, title, logo, alt, view }) => (
                <div
                  key={alt}
                  className="spl-svc flex flex-col justify-between"
                  onClick={() => handleExit(view)}
                  style={{
                    background: bg, borderRadius: '1rem', padding: 'clamp(.75rem,3vw,1.4rem)',
                    aspectRatio: '1 / 1', cursor: 'pointer',
                  }}
                >
                  <h2 style={{ color: '#fff', fontWeight: 800, fontSize: 'clamp(.65rem,2.5vw,1.25rem)', lineHeight: 1.25, fontFamily: "'Poppins',sans-serif", whiteSpace: 'pre-line' }}>
                    {title}
                  </h2>
                  <img src={logo} alt={alt} style={{ height: 'clamp(16px,3vw,26px)', width: 'auto', objectFit: 'contain', objectPosition: 'left' }} />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default Splash;
