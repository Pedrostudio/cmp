
import React, { useState, useMemo } from 'react';
import {
  Search, Stethoscope, Activity, ChevronRight, Microscope,
  Brain, Heart, Eye, Bone, Baby, Syringe, Scan,
  Send, Phone, Mail, User, Sparkles,
  Zap, Smile, ShieldPlus, Fingerprint, Scissors, ArrowUpRight,
  Filter, ArrowRight, FlaskConical, Droplets, Check, MapPin
} from 'lucide-react';
import medicos2 from '../assets/brand/medicos2.png';

const heroStyles = `
  @keyframes heroBlurIn {
    from { opacity: 0; filter: blur(14px); transform: translateX(28px); }
    to   { opacity: 1; filter: blur(0);    transform: translateX(0); }
  }
  .svhbi-1 { animation: heroBlurIn .65s .05s ease forwards; opacity: 0; }
  .svhbi-2 { animation: heroBlurIn .65s .22s ease forwards; opacity: 0; }
  .svhbi-3 { animation: heroBlurIn .65s .40s ease forwards; opacity: 0; }
  .svhbi-4 { animation: heroBlurIn .65s .55s ease forwards; opacity: 0; }
`;

// --- DADOS ESTRUTURADOS (CLEAN VERSION) ---

// Grupos de Especialidades
const specialtyGroups = [
  {
    title: "Medicina Geral & Preventiva",
    icon: ShieldPlus,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "group-hover:border-emerald-200",
    items: [
      "Clínica Geral", "Medicina Geral e Familiar", "Medicina Interna", 
      "Medicina no Trabalho", "Nutricionista / Dietista"
    ]
  },
  {
    title: "Saúde da Mulher & Criança",
    icon: Baby,
    color: "text-pink-600",
    bg: "bg-pink-50",
    border: "group-hover:border-pink-200",
    items: [
      "Ginecologia", "Obstetrícia", "Pediatria", "Pedopsiquiatria"
    ]
  },
  {
    title: "Mente & Sistema Nervoso",
    icon: Brain,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "group-hover:border-violet-200",
    items: [
      "Neurologia", "Neurocirurgia", "Psiquiatria", "Psicologia"
    ]
  },
  {
    title: "Medicina Dentária",
    icon: Smile,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "group-hover:border-blue-200",
    items: [
      "Consulta de Diagnóstico", "Implantologia", "Ortodontia (Aparelhos)", 
      "Alinhadores Invisíveis", "Dentisteria Estética", "Cirurgia Oral", 
      "Odontopediatria", "Próteses"
    ]
  },
  {
    title: "Dor, Movimento & Reabilitação",
    icon: Bone,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "group-hover:border-orange-200",
    items: [
      "Ortopedia", "Fisiatria / Fisioterapia", "Reumatologia", 
      "Osteopatia", "Podologia", "Acupuntura"
    ]
  },
  {
    title: "Órgãos & Sistemas",
    icon: Heart,
    color: "text-red-600",
    bg: "bg-red-50",
    border: "group-hover:border-red-200",
    items: [
      "Cardiologia", "Pneumologia", "Gastroenterologia", "Endocrinologia",
      "Urologia / Andrologia", "Alergologia", "Hematologia"
    ]
  },
  {
    title: "Pele, Estética & Cirurgia",
    icon: Scissors,
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "group-hover:border-teal-200",
    items: [
      "Dermatologia", "Cirurgia Plástica", "Cirurgia Estética", 
      "Cirurgia Geral", "Cirurgia Vascular"
    ]
  },
  {
    title: "Sentidos & Comunicação",
    icon: Eye,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "group-hover:border-cyan-200",
    items: [
      "Oftalmologia", "Otorrinolaringologia", "Audiologia", "Terapia da Fala"
    ]
  },
  {
    title: "Diagnóstico & Procedimentos",
    icon: Microscope,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "group-hover:border-indigo-200",
    items: [
      "Imagiologia / Radiologia", "Consulta Pré-Endoscópica", "Análises Clínicas"
    ]
  }
];

// Lista completa plana para pesquisa
const allSpecialties = specialtyGroups.flatMap(g => g.items);

const examsData = [
  {
    category: "Análises Clínicas",
    description: "Laboratório central para diagnósticos precisos.",
    icon: FlaskConical,
    color: "text-teal-600",
    bg: "bg-teal-50",
    items: [
      "Hemograma Completo", "Perfil Lipídico", "Diabetes",
      "Urina II / Urocultura", "Microbiologia", "Marcadores Tumorais", 
      "Alergias (IgE)", "Tiróide", "Beta HCG"
    ]
  },
  {
    category: "Imagiologia & Ecografia",
    description: "Tecnologia de ponta para ver além do visível.",
    icon: Scan,
    color: "text-blue-600",
    bg: "bg-blue-50",
    items: [
      "Ecografia Geral", "Ecografia Abdominal", "Ecografia Renal",
      "Ecografia da Tiróide", "Ecografia Mamária", "Ecografia Articular",
      "Ecografia Obstétrica", "Mamografia Digital", "Osteodensitometria"
    ]
  },
  {
    category: "Saúde Cardíaca",
    description: "Avaliação do ritmo e estrutura do coração.",
    icon: Heart,
    color: "text-red-600",
    bg: "bg-red-50",
    items: [
      "Eletrocardiograma (E.C.G.)", "Ecocardiograma", "Prova de Esforço",
      "Holter 24h", "M.A.P.A.", "Registo de Eventos"
    ]
  },
  {
    category: "Gastroenterologia",
    description: "Exames endoscópicos com sedação.",
    icon: Microscope,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    items: [
      "Endoscopia Digestiva Alta", "Colonoscopia Total",
      "Polipectomia", "Biópsias Digestivas", "Rectosigmoidoscopia"
    ]
  },
  {
    category: "Neurofisiologia",
    description: "Estudo do sistema nervoso.",
    icon: Brain,
    color: "text-violet-600",
    bg: "bg-violet-50",
    items: ["Eletroencefalograma (EEG)", "Eletromiografia (EMG)"]
  },
  {
    category: "Otorrinolaringologia",
    description: "Avaliação da audição.",
    icon: Stethoscope,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    items: ["Audiograma Tonal e Vocal", "Timpanograma"]
  },
  {
    category: "Pneumologia",
    description: "Avaliação da função respiratória.",
    icon: Zap,
    color: "text-sky-600",
    bg: "bg-sky-50",
    items: ["Espirometria"]
  },
  {
    category: "Análises de Águas",
    description: "Controlo de qualidade hídrica.",
    icon: Droplets,
    color: "text-blue-500",
    bg: "bg-blue-50",
    items: ["Consumo Humano", "Furos e Poços", "Piscina e SPA", "Legionella"]
  }
];

type TabType = 'specialties' | 'exams';

const ServicesView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('specialties');
  const [searchTerm, setSearchTerm] = useState("");
  
  // Form State
  const [form, setForm] = useState({
    name: '',
    contact: '',
    email: '',
    specialty: '',
    gdpr: false
  });

  // Lógica de Filtragem Especialidades
  const filteredGroups = useMemo(() => {
    if (!searchTerm) return specialtyGroups;
    
    return specialtyGroups.map(group => ({
      ...group,
      items: group.items.filter(item => 
        item.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter(group => group.items.length > 0);
  }, [searchTerm]);

  // Lógica de Filtragem Exames
  const filteredExams = useMemo(() => {
    return examsData.map(cat => ({
      ...cat,
      items: cat.items.filter(item => item.toLowerCase().includes(searchTerm.toLowerCase()))
    })).filter(cat => cat.items.length > 0 || cat.category.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);


  return (
    <div className="animate-view-entry bg-[#F9FAFB] min-h-screen font-inter">

      {/* Sticky mobile tab indicator */}
      <div className="md:hidden sticky top-16 z-40 bg-white border-b border-gray-100 shadow-sm px-4 py-2 flex items-center gap-2">
        {activeTab === 'specialties' ? (
          <>
            <Stethoscope size={15} className="text-[#00AEEF]" />
            <span className="text-sm font-bold text-[#00AEEF]">Consultas</span>
          </>
        ) : (
          <>
            <Activity size={15} className="text-[#00AEEF]" />
            <span className="text-sm font-bold text-[#00AEEF]">Exames</span>
          </>
        )}
      </div>

      {/* HERO */}
      <style>{heroStyles}</style>
      <section className="relative overflow-hidden pb-28 lg:pb-44" style={{background: 'radial-gradient(ellipse at 10% 0%, rgba(0,174,239,0.22) 0%, transparent 50%), radial-gradient(ellipse at 90% 0%, rgba(200,122,40,0.14) 0%, transparent 45%), radial-gradient(ellipse at 50% 100%, rgba(0,120,200,0.12) 0%, transparent 55%), #daeef8'}}>
        <div className="absolute top-0 right-0 w-[50vh] h-[50vh] lg:w-[800px] lg:h-[800px] bg-[#00AEEF]/20 rounded-full blur-[90px] lg:blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[40vh] h-[40vh] lg:w-[600px] lg:h-[600px] bg-[#C87A28]/10 rounded-full blur-[70px] -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10 pt-12 lg:pt-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-8 z-20">
              <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-blue-100 shadow-sm">
                <div className="w-5 h-5 rounded-full bg-[#00AEEF] flex items-center justify-center text-white shrink-0">
                  <Activity size={10} />
                </div>
                <span className="text-[#00AEEF] font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">Serviços Clínicos</span>
              </div>
              <div className="space-y-4 max-w-2xl">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-poppins leading-[1.2] tracking-tight">
                  <span className="text-gray-900">Consultas</span>
                  <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C4FF] via-[#20A8E0] to-[#E07A00]">& Exames</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Da prevenção ao diagnóstico avançado. Consulte a nossa oferta abrangente com rigor e tecnologia de ponta.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                <button className="bg-[#00AEEF] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-[#0090c5] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base">
                  <span>Ver Serviços</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:border-[#00AEEF] hover:text-[#00AEEF] hover:shadow-md transition-all flex items-center justify-center gap-2 text-base">
                  <Phone size={16} /><span>Marcar Consulta</span>
                </button>
              </div>
              <div className="flex items-center gap-6 pt-2 justify-center lg:justify-start">
                {[{ val: '50+', label: 'Especialidades' }, { val: '24h', label: 'Resultados' }, { val: '15+', label: 'Clínicas' }].map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <div className="text-lg font-black font-poppins text-[#00AEEF]">{s.val}</div>
                    <div className="text-xs text-gray-500 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0 px-4 sm:px-0">
              <div className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">
                <img src={medicos2} alt="Serviços CMP" className="svhbi-1 w-full h-auto object-contain drop-shadow-2xl" />
                <div className="svhbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-4 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[150px] sm:max-w-[170px]">
                  <div className="w-10 h-10 rounded-full border-[3px] border-[#00AEEF] flex items-center justify-center text-[#00AEEF] font-bold bg-blue-50 shrink-0 text-xs">50+</div>
                  <div>
                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Oferta</p>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">Especialidades</p>
                  </div>
                </div>
                <div className="svhbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span></span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Disponível</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#00AEEF]/10 flex items-center justify-center shrink-0">
                      <Stethoscope size={16} className="text-[#00AEEF]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">Cardiologia</p>
                      <p className="text-[9px] text-gray-500 font-medium">Consulta + Exame</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden"><div className="bg-[#00AEEF] h-full w-[80%] rounded-full"></div></div>
                </div>
                <div className="svhbi-4 absolute -bottom-5 -right-5 sm:-bottom-8 sm:-right-8 bg-white rounded-full p-3 sm:p-4 shadow-lg animate-spin-slow hidden sm:block">
                  <Activity className="text-[#00AEEF]" size={24} />
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* TABS & SEARCH (Blue Highlighted Filter) */}
      <div className="container mx-auto px-6 max-w-[1440px] relative z-30 mt-8 mb-16">
         <div className="bg-[#00AEEF] rounded-[16px] shadow-[0_30px_60px_-15px_rgba(0,174,239,0.3)] p-3 md:p-4 flex flex-col md:flex-row items-stretch gap-4 max-w-4xl mx-auto border border-[#00AEEF]">
            
            {/* TABS Toggle */}
            <div className="flex bg-black/20 p-1.5 rounded-2xl w-full md:w-auto shrink-0 backdrop-blur-sm">
               <button 
                 onClick={() => setActiveTab('specialties')}
                 className={`flex-1 md:flex-none px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                   activeTab === 'specialties' 
                     ? 'bg-white text-[#00AEEF] shadow-lg' 
                     : 'text-white/80 hover:text-white hover:bg-white/10'
                 }`}
               >
                 <Stethoscope size={18} /> Consultas
               </button>
               <button 
                 onClick={() => setActiveTab('exams')}
                 className={`flex-1 md:flex-none px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                   activeTab === 'exams' 
                     ? 'bg-white text-[#00AEEF] shadow-lg' 
                     : 'text-white/80 hover:text-white hover:bg-white/10'
                 }`}
               >
                 <Activity size={18} /> Exames
               </button>
            </div>

            {/* Search Input */}
            <div className="relative flex-grow w-full group">
               <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] transition-colors">
                  <Search size={22} />
               </div>
               <input 
                  type="text" 
                  placeholder={activeTab === 'specialties' ? "Pesquisar especialidade..." : "Pesquisar exame..."}
                  className="w-full pl-14 pr-4 py-4 bg-white rounded-2xl outline-none text-gray-900 text-base font-bold placeholder-gray-400 h-full min-h-[64px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
               />
               {searchTerm && (
                  <button onClick={() => setSearchTerm('')} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-red-500">
                     <Filter size={18} className="rotate-45" />
                  </button>
               )}
            </div>
         </div>
      </div>

      {/* CONTENT AREA */}
      <div className="container mx-auto px-6 max-w-[1440px] pb-24">
        
        {/* VIEW: ESPECIALIDADES (CLEAN GRID with Larger Text) */}
        {activeTab === 'specialties' && (
          <div className="animate-fade-in space-y-12">
             {filteredGroups.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {filteredGroups.map((group, idx) => (
                   <div 
                     key={idx} 
                     className={`bg-white rounded-[12px] p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 group hover:border-gray-300 cursor-default flex flex-col h-full hover:-translate-y-1`}
                   >
                     <div className="flex items-center gap-5 mb-8">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${group.bg} ${group.color}`}>
                           <group.icon size={28} strokeWidth={2} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 font-poppins leading-tight group-hover:text-[#00AEEF] transition-colors">
                           {group.title}
                        </h3>
                     </div>
                     
                     <div className="flex-grow space-y-4 mb-6">
                        {group.items.map((spec, i) => (
                           <div key={i} className="flex items-center gap-3 text-gray-600 text-base font-medium hover:text-gray-900 transition-colors py-1">
                              <div className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-[#00AEEF] transition-colors shrink-0"></div>
                              <span>{spec}</span>
                           </div>
                        ))}
                     </div>

                     <div className="pt-6 border-t border-gray-50 mt-auto">
                        <button className="text-sm font-bold text-[#00AEEF] uppercase tracking-widest flex items-center gap-2 group/btn hover:underline">
                           Ver Médicos <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                     </div>
                   </div>
                 ))}
               </div>
             ) : (
                <div className="text-center py-24 bg-white rounded-[16px] border-2 border-dashed border-gray-200">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300"><Search size={32}/></div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Sem resultados</h3>
                  <p className="text-base text-gray-500">Tente pesquisar por outro termo.</p>
                </div>
             )}
          </div>
        )}

        {/* VIEW: EXAMES (CLEAN MASONRY with Larger Text) */}
        {activeTab === 'exams' && (
          <div className="animate-fade-in">
            {filteredExams.length > 0 ? (
              <div className="columns-1 md:columns-2 xl:columns-3 gap-8 space-y-8">
                {filteredExams.map((category, idx) => (
                  <div 
                    key={idx} 
                    className="break-inside-avoid bg-white rounded-[12px] p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between mb-8">
                       <div className="flex items-center gap-5">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${category.bg} ${category.color}`}>
                             <category.icon size={24} />
                          </div>
                          <div>
                             <h3 className="text-lg font-bold text-gray-900 leading-tight">{category.category}</h3>
                             <p className="text-sm text-gray-400 mt-1 font-medium">{category.description}</p>
                          </div>
                       </div>
                    </div>

                    <ul className="space-y-3">
                      {category.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-4 text-base text-gray-600 py-1.5 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 rounded-lg px-2 -mx-2 transition-colors">
                           <Check size={16} className={`mt-1.5 shrink-0 ${category.color} opacity-60`} />
                           <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
                <div className="text-center py-24 bg-white rounded-[16px] border-2 border-dashed border-gray-200">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300"><Search size={32}/></div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Nenhum exame encontrado</h3>
                  <p className="text-base text-gray-500">Tente ajustar a sua pesquisa.</p>
                </div>
            )}
          </div>
        )}

      </div>

      {/* FORMULÁRIO DE CONTACTO RAPIDO */}
      <section className="bg-white border-t border-gray-200 py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-[1000px] relative z-10">
          
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 mb-4">Precisa de ajuda com a marcação?</h2>
             <p className="text-gray-500 text-lg max-w-2xl mx-auto">Deixe o seu contacto e a nossa equipa administrativa liga-lhe para agendar o serviço pretendido.</p>
          </div>

          <div className="bg-[#F8F9FA] rounded-[20px] p-8 md:p-14 border border-gray-100 shadow-xl">
             <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Nome</label>
                      <input 
                        type="text" 
                        className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-[#00AEEF] focus:ring-4 focus:ring-[#00AEEF]/10 transition-all text-base font-medium"
                        placeholder="Seu nome"
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Contacto</label>
                      <input 
                        type="tel" 
                        className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-[#00AEEF] focus:ring-4 focus:ring-[#00AEEF]/10 transition-all text-base font-medium"
                        placeholder="Seu telemóvel"
                        value={form.contact}
                        onChange={e => setForm({...form, contact: e.target.value})}
                      />
                   </div>
                </div>
                
                <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Especialidade ou Exame</label>
                   <select 
                      className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-[#00AEEF] focus:ring-4 focus:ring-[#00AEEF]/10 transition-all text-base font-medium text-gray-700 cursor-pointer"
                      value={form.specialty}
                      onChange={e => setForm({...form, specialty: e.target.value})}
                   >
                      <option value="">Selecione uma opção (Opcional)</option>
                      {allSpecialties.map(s => <option key={s} value={s}>{s}</option>)}
                   </select>
                </div>

                <div className="flex items-start gap-3 pt-2 px-1">
                   <input 
                     type="checkbox" 
                     className="mt-1 w-5 h-5 text-[#00AEEF] rounded border-gray-300 focus:ring-[#00AEEF] cursor-pointer"
                     checked={form.gdpr}
                     onChange={e => setForm({...form, gdpr: e.target.checked})}
                   />
                   <label className="text-sm text-gray-500 leading-relaxed">
                     Aceito ser contactado pelas Clínicas CMP para efeitos de marcação e concordo com a política de privacidade.
                   </label>
                </div>

                <button className="w-full py-5 bg-[#00AEEF] hover:bg-[#0090c5] text-white font-black rounded-2xl shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm hover:-translate-y-1">
                   <Phone size={20} /> Pedir Contacto
                </button>
             </form>
          </div>

        </div>
      </section>

    </div>
  );
};

export default ServicesView;
