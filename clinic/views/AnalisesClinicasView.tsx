
import React, { useState } from 'react';
import {
  Droplets, FlaskConical, ShieldCheck, Microscope,
  CheckCircle2, ChevronDown, Phone, ArrowRight,
  MapPin, Clock, Smartphone, Activity, Users,
  Wifi, Heart, Home, AlertTriangle, ClipboardList
} from 'lucide-react';
import fundo2 from '../assets/v1/fundo2.jpg';
import fundo5 from '../assets/v1/fundo5.jpg';
import fundo4 from '../assets/v1/fundo4.jpg';
import fundo6 from '../assets/v1/fundo6.jpg';
import lab2 from '../assets/v1/lab2.png';
import logoPracaLab from '../assets/splash/logo-praca-lab.png';

const heroStyles = `
  @keyframes acHeroBlurIn {
    from { opacity: 0; filter: blur(14px); transform: translateX(28px); }
    to   { opacity: 1; filter: blur(0);    transform: translateX(0); }
  }
  .achbi-1 { animation: acHeroBlurIn .65s .05s ease forwards; opacity: 0; }
  .achbi-2 { animation: acHeroBlurIn .65s .22s ease forwards; opacity: 0; }
  .achbi-3 { animation: acHeroBlurIn .65s .40s ease forwards; opacity: 0; }
  .achbi-4 { animation: acHeroBlurIn .65s .55s ease forwards; opacity: 0; }
`;

// ─── DADOS ─────────────────────────────────────────────────────────────────────

const labAreas = [
  {
    icon: Droplets,
    color: "text-red-600",
    bg: "bg-red-50",
    borderAccent: "border-red-200",
    title: "Hematologia",
    description: "Estudo dos componentes sanguíneos — glóbulos vermelhos, brancos e plaquetas — e dos órgãos hematopoiéticos como a medula óssea, baço e linfonodos.",
    items: [
      "Hemograma completo com fórmula leucocitária",
      "Avaliação da coagulação sanguínea",
      "Velocidade de sedimentação (VS)",
      "Estudo da medula óssea e do baço",
    ]
  },
  {
    icon: FlaskConical,
    color: "text-blue-600",
    bg: "bg-blue-50",
    borderAccent: "border-blue-200",
    title: "Bioquímica",
    description: "Análise das interações químico-biológicas ao nível celular, incluindo exames de sangue, análise celular e estudos de ADN.",
    items: [
      "Glicémia, colesterol total e triglicéridos",
      "Função hepática e renal (ALT, AST, creatinina)",
      "Hormônios tiroideus (TSH, T3, T4)",
      "Marcadores cardíacos e tumorais",
    ]
  },
  {
    icon: ShieldCheck,
    color: "text-violet-600",
    bg: "bg-violet-50",
    borderAccent: "border-violet-200",
    title: "Serologia",
    description: "Exame científico do soro sanguíneo com foco no diagnóstico de anticorpos e antigénios para identificação de infeções e doenças autoimunes.",
    items: [
      "Serologia para Hepatites A, B e C",
      "Pesquisa de anticorpos anti-HIV",
      "Diagnóstico de doenças autoimunes",
      "Compatibilidade e tipagem sanguínea",
    ]
  },
  {
    icon: Microscope,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    borderAccent: "border-emerald-200",
    title: "Bacteriologia & Imunologia",
    description: "Estudo morfológico, genético e bioquímico de bactérias e análise das respostas imunitárias a infeções e agentes patogénicos.",
    items: [
      "Culturas bacterianas e antibiogramas",
      "Exames microbiológicos de urina e secreções",
      "PCR e diagnóstico molecular",
      "Testes de imunodeficiência e alergologia",
    ]
  }
];

const features = [
  {
    icon: Home,
    color: "text-blue-600",
    bg: "bg-blue-50",
    title: "Colheita ao Domicílio",
    description: "Os nossos técnicos deslocam-se à sua casa ou local de trabalho para realizar a colheita com toda a comodidade e segurança."
  },
  {
    icon: Smartphone,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    title: "Notificação por SMS",
    description: "Receba uma mensagem automática assim que os seus resultados estiverem disponíveis para consulta online."
  },
  {
    icon: Clock,
    color: "text-orange-500",
    bg: "bg-orange-50",
    title: "Serviço de Urgência",
    description: "Análises urgentes processadas com prioridade máxima e resultados disponíveis no menor tempo possível."
  },
  {
    icon: Users,
    color: "text-violet-600",
    bg: "bg-violet-50",
    title: "Sem Marcação Prévia",
    description: "Dirija-se a qualquer um dos nossos postos de colheita durante o horário de atendimento, sem necessidade de marcação."
  },
  {
    icon: Wifi,
    color: "text-sky-600",
    bg: "bg-sky-50",
    title: "Resultados Online",
    description: "Aceda aos seus resultados de forma segura a partir de qualquer dispositivo, a qualquer hora do dia."
  },
  {
    icon: Heart,
    color: "text-rose-500",
    bg: "bg-rose-50",
    title: "Colheita Indolor para Crianças",
    description: "Técnicos especializados no atendimento pediátrico garantem uma experiência tranquila e sem ansiedade para os mais novos."
  }
];

const locations = [
  { name: "São João da Madeira", badge: "Sede" },
  { name: "Santa Maria da Feira", badge: null },
  { name: "Ovar", badge: null },
  { name: "Vale de Cambra", badge: null },
  { name: "Arouca", badge: null },
  { name: "Espinho", badge: null },
  { name: "Oliveira de Azeméis", badge: null },
  { name: "São João de Ver", badge: null },
  { name: "Fiães", badge: null },
  { name: "Cedofeita", badge: null },
  { name: "Aveiro", badge: null },
  { name: "Águeda", badge: null },
  { name: "Estarreja", badge: null },
  { name: "Albergaria-a-Velha", badge: null },
  { name: "Murtosa", badge: null },
  { name: "Vila Nova de Gaia", badge: null },
];

const faqs = [
  {
    q: "Preciso de estar em jejum para realizar análises?",
    a: "Para a maioria dos exames de rotina (glicemia, colesterol, triglicéridos) é necessário um jejum de 8 a 12 horas. Para outros tipos de análises pode não ser necessário — consulte sempre a requisição médica ou contacte-nos antes de se deslocar."
  },
  {
    q: "A toma de medicamentos pode interferir nos resultados?",
    a: "Sim, alguns medicamentos podem alterar os resultados das análises. Não suspenda a sua medicação sem indicação médica, mas informe sempre o técnico de colheita de todos os medicamentos que está a tomar."
  },
  {
    q: "O ciclo menstrual pode afetar os resultados?",
    a: "Determinados exames hormonais e alguns parâmetros do hemograma podem ser afetados pelo ciclo menstrual. Consulte o seu médico sobre o melhor momento para realizar estas análises específicas."
  },
  {
    q: "Consumir álcool antes afeta os resultados?",
    a: "Sim. O consumo de álcool, mesmo em pequenas quantidades, pode interferir nos valores das enzimas hepáticas e dos triglicéridos. Recomendamos evitar bebidas alcoólicas nas 24 a 48 horas anteriores à colheita."
  },
  {
    q: "Fumar antes da colheita altera os resultados?",
    a: "O tabaco pode alterar alguns parâmetros como hemoglobina e leucócitos. Recomendamos que evite fumar nas 2 horas que antecedem a colheita de sangue."
  },
  {
    q: "Como devo recolher corretamente uma amostra de urina?",
    a: "Utilize um recipiente estéril e recolha a amostra de jato médio (desprezando o início e o fim da micção). Entregue a amostra no laboratório no prazo máximo de 2 horas após a colheita, conservada em local fresco e ao abrigo da luz."
  }
];

// ─── COMPONENTE ────────────────────────────────────────────────────────────────

const AnalisesClinicasView: React.FC = () => {
  const [form, setForm] = useState({
    nome: '',
    nif: '',
    telefone: '',
    email: '',
    mensagem: '',
    gdpr: false
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);


  return (
    <div className="animate-view-entry bg-[#F9FAFB] min-h-screen font-inter">

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <style>{heroStyles}</style>
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url(${fundo6})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient overlay azul */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(135deg, rgba(0,174,239,0.72) 0%, rgba(0,120,200,0.55) 40%, rgba(0,80,160,0.38) 70%, rgba(200,122,40,0.18) 100%)' }}
        />

        <div className="relative pt-12 pb-28 lg:pt-16 lg:pb-52 min-h-[auto] lg:min-h-[800px] flex items-center">

          {/* Background blobs */}
          <div className="absolute top-0 right-0 w-[50vh] h-[50vh] lg:w-[800px] lg:h-[800px] bg-[#00AEEF]/20 rounded-full blur-[90px] lg:blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[40vh] h-[40vh] lg:w-[600px] lg:h-[600px] bg-white/10 rounded-full blur-[70px] lg:blur-[90px] -translate-x-1/3 translate-y-1/3 pointer-events-none" />

          <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10 w-full flex items-center">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 w-full">

              {/* Lado esquerdo: texto */}
              <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-8 z-20">

                {/* Logo Praça Lab */}
                <img src={logoPracaLab} alt="Praça Lab" className="h-10 w-auto animate-fade-in" />

                {/* Título */}
                <div className="space-y-4 max-w-2xl">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-poppins text-white leading-[1.2] tracking-tight drop-shadow-md">
                    Análises Clínicas <br className="hidden md:block" />
                    <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#7EEAFF] via-[#B8F0FF] to-[#FFD08A]">Rápidas e Seguras</span>
                  </h1>
                  <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-lg mx-auto lg:mx-0">
                    Instalações e equipamentos próprios para realizar as suas análises clínicas com rigor, rapidez e total segurança — nos nossos laboratórios ou na sua casa.
                  </p>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                  <button className="bg-white text-[#00AEEF] px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base">
                    <span>Encontrar Posto</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="bg-white/15 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-2xl font-bold hover:bg-white/25 transition-all flex items-center justify-center gap-3 text-base">
                    <Phone size={17} />
                    <span>256 830 700</span>
                  </button>
                </div>

                {/* Social proof */}
                <div className="flex items-center gap-4 pt-2 justify-center lg:justify-start">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-[3px] border-white/40 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="paciente" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-[3px] border-white/40 bg-white/20 text-white flex items-center justify-center text-[10px] font-bold backdrop-blur-sm">+1k</div>
                  </div>
                  <p className="text-sm font-medium text-white/70 text-left">
                    <span className="font-bold text-white block sm:inline">Pacientes atendidos</span> todos os meses.
                  </p>
                </div>
              </div>

              {/* Lado direito: imagem + cards flutuantes */}
              <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0 px-4 sm:px-0">
                <div className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">

                  {/* Imagem principal */}
                  <img
                    src={lab2}
                    alt="Técnico de Laboratório CMP"
                    className="achbi-1 w-full h-auto object-contain drop-shadow-2xl"
                  />

                  {/* Card flutuante topo-direito — 16 postos */}
                  <div className="achbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-6 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[150px] sm:max-w-[175px]">
                    <div className="w-10 h-10 rounded-full border-[3px] border-[#00AEEF] flex items-center justify-center text-[#00AEEF] font-bold bg-blue-50 shrink-0 text-sm">
                      16
                    </div>
                    <div>
                      <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Postos de</p>
                      <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">Colheita</p>
                    </div>
                  </div>

                  {/* Card flutuante inferior-esquerdo — técnica */}
                  <div className="achbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                      </span>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Disponível</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src="https://i.pravatar.cc/100?img=47" alt="Técnica Laboratório" className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100" />
                      <div>
                        <p className="text-sm font-bold text-gray-900 leading-tight">Ana Ferreira</p>
                        <p className="text-[9px] text-gray-500 font-medium">Técnica de Lab.</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                      <div className="bg-[#00AEEF] h-full w-[78%] rounded-full" />
                    </div>
                  </div>

                  {/* Spinning activity icon */}
                  <div className="achbi-4 absolute -bottom-5 -right-5 sm:-bottom-8 sm:-right-8 bg-white rounded-full p-3 sm:p-4 shadow-lg animate-spin-slow hidden sm:block">
                    <Activity className="text-[#00AEEF]" size={24} />
                  </div>

                </div>

                {/* Blur de fundo */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10" />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── INTRO STATS CARD (floating) ─────────────────────────────────────── */}
      <div className="container mx-auto px-6 max-w-[1440px] relative z-30 -mt-16 mb-20">
        <div className="ob bg-white rounded-[20px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] border border-gray-100 p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-xl md:text-2xl font-black font-poppins text-gray-900 mb-3 leading-snug">
              Laboratório próprio ao serviço <span className="text-[#00AEEF]">da sua saúde</span>
            </h2>
            <p className="text-gray-500 leading-relaxed text-sm">
              As Clínicas CMP possuem instalações e equipamentos de laboratório próprios, onde efetuam as suas Análises Clínicas rapidamente e em segurança. O nosso laboratório opera em quatro setores especializados: Hematologia, Bioquímica, Serologia e Bacteriologia & Imunologia.
            </p>
            <p className="text-gray-500 leading-relaxed text-sm mt-3">
              Dispomos de uma rede de 16 postos de colheita no Distrito de Aveiro, com colheita ao domicílio, notificação por SMS e acesso online aos resultados — para que cuidar da sua saúde seja sempre simples e cómodo.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { val: "16", label: "Postos de Colheita" },
              { val: "48h", label: "Resultados Disponíveis" },
              { val: "SMS", label: "Notificação Automática" },
              { val: "Online", label: "Acesso aos Resultados" }
            ].map((stat, i) => (
              <div key={i} className="bg-[#F0FAFF] rounded-[14px] p-5 text-center border border-[#00AEEF]/10">
                <div className="text-2xl font-black font-poppins text-[#00AEEF] mb-1">{stat.val}</div>
                <div className="text-xs font-semibold text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ÁREAS LABORATORIAIS ──────────────────────────────────────────────── */}
      <div className="container mx-auto px-6 max-w-[1440px] mb-24">
        <div className="ob text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#00AEEF]/10 text-[#00AEEF] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <ClipboardList size={14} /> Setores Laboratoriais
          </div>
          <h2 className="text-2xl md:text-3xl font-black font-poppins text-gray-900 mb-3">As nossas 4 áreas de análise</h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">Um laboratório completo e certificado para diagnóstico rigoroso em todos os domínios da patologia clínica.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {labAreas.map((area, idx) => (
            <div
              key={idx}
              className="ob bg-white rounded-[16px] p-8 border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
              data-delay={idx * 120}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${area.bg} ${area.color}`}>
                <area.icon size={28} strokeWidth={2} />
              </div>
              <h3 className="text-base font-bold font-poppins text-gray-900 mb-3 group-hover:text-[#00AEEF] transition-colors leading-snug">
                {area.title}
              </h3>
              <p className="text-sm text-gray-400 mb-6 leading-relaxed">{area.description}</p>
              <ul className="space-y-3 flex-grow">
                {area.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${area.color} opacity-70`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── COMODIDADES DO SERVIÇO (dark section) ────────────────────────────── */}
      <div className="py-24 relative overflow-hidden" style={{ backgroundImage: `url(${fundo2})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(10,30,60,0.90) 0%, rgba(0,60,100,0.90) 50%, rgba(5,20,50,0.90) 100%)' }} />
        <div className="absolute right-0 top-1/2 w-[500px] h-[500px] bg-[#00AEEF]/10 rounded-full blur-[80px] pointer-events-none -translate-y-1/2" />
        <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-[#C87A28]/5 rounded-full blur-[60px] pointer-events-none" />
        <div className="container mx-auto px-6 max-w-[1440px] relative z-10">
          <div className="ob text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              <Activity size={14} className="text-[#00AEEF]" /> Comodidades do Serviço
            </div>
            <h2 className="text-xl md:text-2xl font-black font-poppins text-white mb-3 leading-tight">
              Análises <span className="text-[#00AEEF]">cómodas</span> e adaptadas a si
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              Pensamos em cada detalhe para que o acesso ao laboratório seja simples, rápido e confortável para toda a família.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <div key={i} className="ob bg-white/5 border border-white/10 rounded-[16px] p-6 hover:bg-white/10 transition-all group" data-delay={i * 80}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feat.bg} ${feat.color}`}>
                  <feat.icon size={24} strokeWidth={2} />
                </div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#00AEEF] transition-colors">{feat.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── REDE DE POSTOS DE COLHEITA (fundo5) ─────────────────────────────── */}
      <div
        className="py-24 relative"
        style={{
          backgroundImage: `url(${fundo5})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-6 max-w-[1440px] relative z-10">
          <div className="ob text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#00AEEF]/10 text-[#00AEEF] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              <MapPin size={14} /> Rede de Postos
            </div>
            <h2 className="text-2xl md:text-3xl font-black font-poppins text-gray-900 mb-3">16 postos de colheita perto de si</h2>
            <p className="text-gray-500 text-sm max-w-xl mx-auto">
              Encontre o posto de colheita mais próximo de si no Distrito de Aveiro e região — sem esperas desnecessárias.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
            {locations.map((loc, i) => (
              <div key={i} className="ob bg-white rounded-[14px] p-4 border border-gray-200 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-3 group" data-delay={Math.min(i * 50, 400)}>
                <div className="w-9 h-9 rounded-xl bg-[#00AEEF]/10 flex items-center justify-center shrink-0 group-hover:bg-[#00AEEF]/20 transition-colors">
                  <MapPin size={16} className="text-[#00AEEF]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate leading-tight">{loc.name}</p>
                  {loc.badge && (
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#00AEEF]">{loc.badge}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Caixa de certificação (estilo azul) */}
          <div className="relative rounded-[20px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c4a6e] via-[#0369a1] to-[#0284c7]" />
            <div className="absolute -right-10 -top-10 w-52 h-52 bg-white/10 rounded-full blur-[50px] pointer-events-none" />
            <div className="absolute -left-5 bottom-0 w-40 h-40 bg-black/10 rounded-full blur-[40px] pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 p-8 md:p-10">
              {/* Ícone + badge */}
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <div className="w-16 h-16 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                  <ClipboardList size={30} className="text-sky-200" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-sky-200 whitespace-nowrap">ERS n.º E111649</span>
              </div>

              {/* Divisor vertical */}
              <div className="hidden md:block w-px h-20 bg-white/20 flex-shrink-0" />

              {/* Texto */}
              <div className="flex-grow text-center md:text-left">
                <h4 className="font-black font-poppins text-white text-base md:text-lg mb-2 leading-snug">
                  Laboratório <span className="text-sky-300">certificado e registado</span> na ERS
                </h4>
                <p className="text-sky-100 text-sm leading-relaxed">
                  O laboratório das Clínicas CMP está devidamente registado na Entidade Reguladora da Saúde (ERS n.º E111649) e licenciado com Licença de Funcionamento n.º 4522/2012 e Licença de Colheita n.º 11/2007, garantindo total conformidade regulamentar.
                </p>
              </div>

              {/* CTA */}
              <div className="flex-shrink-0">
                <button className="whitespace-nowrap bg-white text-sky-700 font-black text-sm px-6 py-3 rounded-xl hover:bg-sky-50 transition-all hover:-translate-y-0.5 shadow-lg">
                  Contacte-nos
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── PERGUNTAS FREQUENTES + FORMULÁRIO (fundo4) ──────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          backgroundImage: `url(${fundo4})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/80 pointer-events-none" />
        <div className="container mx-auto px-6 max-w-[1000px] relative z-10">

          {/* FAQ */}
          <div className="ob text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#00AEEF]/10 text-[#00AEEF] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5">
              <AlertTriangle size={14} /> Perguntas Frequentes
            </div>
            <h2 className="text-xl md:text-2xl font-bold font-poppins text-gray-900 mb-3">Tudo o que precisa de saber</h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">
              Respostas às dúvidas mais comuns antes de realizar as suas análises clínicas.
            </p>
          </div>

          <div className="space-y-3 mb-24">
            {faqs.map((faq, i) => (
              <div key={i} className="ob bg-white rounded-[16px] border border-gray-200 overflow-hidden shadow-sm" data-delay={i * 80}>
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-sm font-bold text-gray-900">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-[#00AEEF] shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Formulário de contacto */}
          <div className="ob text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#00AEEF]/10 text-[#00AEEF] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5">
              <Users size={14} /> Contacto
            </div>
            <h2 className="text-xl md:text-2xl font-bold font-poppins text-gray-900 mb-3">Pedir informações ou agendar colheita</h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">
              Preencha o formulário e a nossa equipa laboratorial entrará em contacto brevemente.
            </p>
          </div>

          {/* Card azul com formulário */}
          <div className="ob relative rounded-[24px] overflow-hidden shadow-2xl shadow-[#00AEEF]/20" data-delay="100">
            {/* Fundo azul com blobs */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#00AEEF] via-[#0096d6] to-[#005fa3]" />
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-[60px] pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-[#C87A28]/20 rounded-full blur-[50px] pointer-events-none" />

            <div className="relative z-10 p-8 md:p-14">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wide ml-1">Nome Completo</label>
                    <input
                      type="text"
                      className="w-full px-5 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all text-base font-medium text-gray-900 placeholder:text-gray-400"
                      style={{ background: 'rgba(255,255,255,0.92)' }}
                      placeholder="O seu nome"
                      value={form.nome}
                      onChange={e => setForm({ ...form, nome: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wide ml-1">N.º de Utente / NIF</label>
                    <input
                      type="text"
                      className="w-full px-5 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all text-base font-medium text-gray-900 placeholder:text-gray-400"
                      style={{ background: 'rgba(255,255,255,0.92)' }}
                      placeholder="123 456 789"
                      value={form.nif}
                      onChange={e => setForm({ ...form, nif: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wide ml-1">Telefone / Telemóvel</label>
                    <input
                      type="tel"
                      className="w-full px-5 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all text-base font-medium text-gray-900 placeholder:text-gray-400"
                      style={{ background: 'rgba(255,255,255,0.92)' }}
                      placeholder="256 000 000"
                      value={form.telefone}
                      onChange={e => setForm({ ...form, telefone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wide ml-1">E-mail</label>
                    <input
                      type="email"
                      className="w-full px-5 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all text-base font-medium text-gray-900 placeholder:text-gray-400"
                      style={{ background: 'rgba(255,255,255,0.92)' }}
                      placeholder="email@exemplo.pt"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/70 uppercase tracking-wide ml-1">Mensagem / Tipo de Análise</label>
                  <textarea
                    className="w-full px-5 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all text-base font-medium text-gray-900 placeholder:text-gray-400 resize-none"
                    style={{ background: 'rgba(255,255,255,0.92)' }}
                    rows={3}
                    placeholder="Descreva o tipo de análise pretendida ou a sua dúvida..."
                    value={form.mensagem}
                    onChange={e => setForm({ ...form, mensagem: e.target.value })}
                  />
                </div>

                <div className="flex items-start gap-3 pt-1 px-1">
                  <input
                    type="checkbox"
                    className="mt-1 w-5 h-5 accent-white rounded cursor-pointer"
                    checked={form.gdpr}
                    onChange={e => setForm({ ...form, gdpr: e.target.checked })}
                  />
                  <label className="text-sm text-white/70 leading-relaxed">
                    Autorizo as Clínicas CMP a utilizar os meus dados para fins de contacto e concordo com a política de privacidade.
                  </label>
                </div>

                <button className="w-full py-5 bg-white hover:bg-gray-50 text-[#00AEEF] font-black rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm hover:-translate-y-1">
                  <ArrowRight size={20} /> Enviar Pedido
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default AnalisesClinicasView;
