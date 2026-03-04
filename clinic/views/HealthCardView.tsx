
import React, { useState } from 'react';
import {
  CheckCircle, Percent, Clock, MapPin, Users, Infinity,
  Activity, ArrowRight, User, Mail, Phone, Send, Star, CreditCard
} from 'lucide-react';

const heroStyles = `
  @keyframes hcHeroBlurIn {
    from { opacity: 0; filter: blur(14px); transform: translateX(28px); }
    to   { opacity: 1; filter: blur(0);    transform: translateX(0); }
  }
  .hchbi-1 { animation: hcHeroBlurIn .65s .05s ease forwards; opacity: 0; }
  .hchbi-2 { animation: hcHeroBlurIn .65s .22s ease forwards; opacity: 0; }
  .hchbi-3 { animation: hcHeroBlurIn .65s .40s ease forwards; opacity: 0; }
  .hchbi-4 { animation: hcHeroBlurIn .65s .55s ease forwards; opacity: 0; }
`;
import cartaocmp from '../assets/brand/cartaocmp.png';
import type { ViewType } from '../App';

interface HealthCardViewProps {
  onNavigate: (view: ViewType) => void;
}

const benefits = [
  {
    icon: <Percent size={32} />,
    title: "Preços Competitivos",
    desc: "Acesso a uma tabela de preços própria com valores reduzidos em todos os atos médicos."
  },
  {
    icon: <Clock size={32} />,
    title: "Sem Carência",
    desc: "Utilização imediata após a adesão. Não precisa de esperar para começar a poupar."
  },
  {
    icon: <MapPin size={32} />,
    title: "Em toda a rede",
    desc: "Válido em qualquer Clínica CMP e parceiros aderentes em todo o distrito de Aveiro e Porto."
  },
  {
    icon: <Users size={32} />,
    title: "Sem limite de idade",
    desc: "Disponível para todos os membros da família, desde o recém-nascido ao sénior."
  },
  {
    icon: <Infinity size={32} />,
    title: "Sem limites",
    desc: "Utilize o cartão as vezes que precisar, sem plafonds nem restrições de quantidade."
  },
  {
    icon: <Activity size={32} />,
    title: "Sem exclusões",
    desc: "Aceitamos todas as condições de saúde, mesmo doenças preexistentes ou crónicas."
  }
];

const includedServices = [
  "Consultas Médicas", "Exames de Diagnóstico", "Radiologia", "Análises Clínicas", "Fisioterapia"
];

const HealthCardView: React.FC<HealthCardViewProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(formData.name && formData.contact && formData.email) {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="animate-view-entry bg-[#F9FAFB] min-h-screen">
      
      {/* HERO — estilo Homepage */}
      <style>{heroStyles}</style>
      <section
        className="relative overflow-hidden pb-28 lg:pb-44"
        style={{ background: 'radial-gradient(ellipse at 10% 0%, rgba(0,174,239,0.22) 0%, rgba(0,174,239,0.06) 50%, transparent 70%), radial-gradient(ellipse at 90% 100%, rgba(200,122,40,0.13) 0%, transparent 60%), #daeef8' }}
      >
        <div className="absolute top-0 right-0 w-[50vh] h-[50vh] lg:w-[800px] lg:h-[800px] bg-[#00AEEF]/20 rounded-full blur-[90px] lg:blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[40vh] h-[40vh] lg:w-[600px] lg:h-[600px] bg-[#C87A28]/10 rounded-full blur-[70px] -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10 pt-12 lg:pt-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">

            {/* LEFT */}
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-8 z-20">
              <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-blue-100 shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#00AEEF] flex items-center justify-center text-white shrink-0">
                  <CreditCard size={10} />
                </div>
                <span className="text-[#00AEEF] font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">Cartão CMP Saúde</span>
              </div>

              <div className="space-y-4 max-w-2xl">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-poppins leading-[1.2] tracking-tight">
                  <span className="text-gray-900">Cartão de Saúde</span>
                  <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C4FF] via-[#20A8E0] to-[#E07A00]">sem limites.</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Acesso direto a cuidados médicos de excelência a preços convencionados. Simples, transparente e para toda a família — com adesão gratuita e utilização imediata.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {includedServices.map((service, idx) => (
                  <span key={idx} className="bg-white/80 backdrop-blur-md border border-[#00AEEF]/20 text-[#0077b6] px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                    {service}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                <button
                  onClick={() => document.getElementById('adesao-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-[#00AEEF] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-[#0090c5] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base"
                >
                  <span>Pedir Cartão Agora</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:border-[#00AEEF] hover:text-[#00AEEF] hover:shadow-md transition-all flex items-center justify-center gap-2 text-base">
                  <Phone size={16} /><span>256 830 700</span>
                </button>
              </div>

              <div className="flex items-center gap-6 pt-2 justify-center lg:justify-start">
                {[
                  { val: 'Grátis', label: 'Adesão' },
                  { val: '0%', label: 'Carência' },
                  { val: '15+', label: 'Clínicas' },
                ].map(s => (
                  <div key={s.val} className="text-center lg:text-left">
                    <div className="text-lg font-black font-poppins text-[#00AEEF]">{s.val}</div>
                    <div className="text-xs text-gray-500 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0 px-4 sm:px-0">
              <div className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">
                <img
                  src={cartaocmp}
                  alt="Médico CMP com Cartão Saúde"
                  className="hchbi-1 w-full h-auto object-contain drop-shadow-2xl"
                />
                <div className="hchbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-4 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[150px] sm:max-w-[170px]">
                  <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center shrink-0">
                    <Star size={18} className="text-yellow-400" fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Adesão</p>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">Gratuita</p>
                  </div>
                </div>
                <div className="hchbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span></span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Disponível</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                      <CheckCircle size={18} className="text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">Sem Carência</p>
                      <p className="text-[9px] text-gray-500 font-medium">Uso imediato</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden"><div className="bg-[#00AEEF] h-full w-[90%] rounded-full"></div></div>
                </div>

                <div className="hchbi-4 absolute -bottom-5 -right-5 sm:-bottom-8 sm:-right-8 bg-white rounded-full p-3 sm:p-4 shadow-lg animate-spin-slow hidden sm:block">
                  <Activity className="text-[#00AEEF]" size={24} />
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10"></div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: BENEFITS GRID */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-[1440px]">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black font-poppins text-gray-900 mb-6">
              Porquê o <span className="text-[#00AEEF]">Cartão CMP?</span>
            </h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto">
              Criámos uma solução que remove barreiras entre si e os cuidados de saúde que necessita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-[#F8F9FA] rounded-[16px] p-8 text-center hover:shadow-xl transition-all hover:-translate-y-2 group border border-transparent hover:border-[#00AEEF]/20">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-[#00AEEF] shadow-md group-hover:scale-110 transition-transform group-hover:bg-[#00AEEF] group-hover:text-white">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 font-poppins">{benefit.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FORM */}
      <section id="adesao-form" className="py-24 bg-[#E6F6FC] relative">
        <div className="container mx-auto px-6 max-w-[1000px]">
          <div className="bg-white rounded-[20px] shadow-2xl overflow-hidden flex flex-col md:flex-row">
            
            {/* Form Side */}
            <div className="w-full p-10 md:p-16">
              {!submitted ? (
                <>
                  <div className="mb-10">
                    <span className="text-[#00AEEF] font-black uppercase tracking-widest text-xs mb-2 block">Junte-se à família CMP</span>
                    <h2 className="text-3xl md:text-4xl font-black font-poppins text-gray-900 mb-4">Adesão Gratuita</h2>
                    <p className="text-gray-500">Preencha os seus dados para receber o seu cartão digital.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1">Nome Completo <span className="text-red-500">*</span></label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] transition-colors" size={20} />
                        <input 
                          required
                          type="text" 
                          placeholder="Introduza a sua resposta"
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-[#00AEEF] focus:bg-white transition-all font-bold text-gray-800 placeholder-gray-400"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1">Contacto <span className="text-red-500">*</span></label>
                      <div className="relative group">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] transition-colors" size={20} />
                        <input 
                          required
                          type="tel" 
                          placeholder="Introduza a sua resposta"
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-[#00AEEF] focus:bg-white transition-all font-bold text-gray-800 placeholder-gray-400"
                          value={formData.contact}
                          onChange={(e) => setFormData({...formData, contact: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1">E-Mail <span className="text-red-500">*</span></label>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] transition-colors" size={20} />
                        <input 
                          required
                          type="email" 
                          placeholder="Introduza um e-mail"
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-[#00AEEF] focus:bg-white transition-all font-bold text-gray-800 placeholder-gray-400"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="pt-4">
                      <button className="w-full bg-[#003781] hover:bg-[#002860] text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 text-lg">
                        <Send size={20} /> Seguinte
                      </button>
                      <p className="text-xs text-gray-400 mt-4 text-center">Nunca revele a sua palavra-passe. <a href="#" className="underline hover:text-gray-600">Denunciar abuso</a></p>
                    </div>
                  </form>
                </>
              ) : (
                <div className="text-center py-20 flex flex-col items-center justify-center h-full animate-fade-in">
                   <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-8 shadow-inner animate-bounce">
                      <CheckCircle size={48} strokeWidth={3} />
                   </div>
                   <h2 className="text-3xl font-black font-poppins text-gray-900 mb-4">Pedido Enviado!</h2>
                   <p className="text-gray-500 text-lg max-w-md mx-auto mb-8">
                     Obrigado, <b>{formData.name}</b>. Recebemos o seu pedido de adesão. Entraremos em contacto brevemente para finalizar o processo.
                   </p>
                   <button onClick={() => onNavigate('home')} className="text-[#00AEEF] font-bold uppercase tracking-widest hover:underline">
                      Voltar à Página Inicial
                   </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default HealthCardView;
