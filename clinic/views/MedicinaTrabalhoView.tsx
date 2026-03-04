
import React, { useState } from 'react';
import {
  Briefcase, ShieldCheck, ClipboardList, GraduationCap,
  CheckCircle2, AlertTriangle, FileText, Users, TrendingDown,
  HeartPulse, Smile, Zap, Phone, ArrowRight, Award, Building2,
  HardHat, Activity, Star
} from 'lucide-react';
import fundo3 from '../assets/v1/fundo3.jpg';
import fundo6 from '../assets/v1/fundo6.jpg';
import fundo7 from '../assets/v1/fundo7.jpg';
import shst from '../assets/brand/shst.png';
import logoPracaWork from '../assets/splash/logo-praca-work.png';

const heroStyles = `
  @keyframes heroBlurIn {
    from { opacity: 0; filter: blur(14px); transform: translateX(28px); }
    to   { opacity: 1; filter: blur(0);    transform: translateX(0); }
  }
  .hbi-1 { animation: heroBlurIn .65s .05s ease forwards; opacity: 0; }
  .hbi-2 { animation: heroBlurIn .65s .22s ease forwards; opacity: 0; }
  .hbi-3 { animation: heroBlurIn .65s .40s ease forwards; opacity: 0; }
  .hbi-4 { animation: heroBlurIn .65s .55s ease forwards; opacity: 0; }
`;

// --- DADOS ---

const servicesBlocks = [
  {
    icon: ShieldCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    borderAccent: "border-emerald-200",
    title: "Prevenção & Avaliação de Riscos",
    description: "Identificamos e avaliamos os riscos do ambiente de trabalho antes que se tornem problemas.",
    items: [
      "Orientação técnica nas fases de projeto e implementação",
      "Identificação e avaliação de riscos químicos, físicos e biológicos",
      "Monitorização periódica da exposição a agentes nocivos",
      "Controlo e gestão de riscos profissionais",
    ]
  },
  {
    icon: FileText,
    color: "text-blue-600",
    bg: "bg-blue-50",
    borderAccent: "border-blue-200",
    title: "Planeamento & Documentação",
    description: "Asseguramos o cumprimento legal e a organização de toda a documentação obrigatória.",
    items: [
      "Elaboração de programas de prevenção de riscos profissionais",
      "Análise de acidentes de trabalho e doenças profissionais",
      "Preenchimento do Anexo D e demais obrigações reportadas à ACT",
      "Gestão e atualização de fichas de aptidão",
    ]
  },
  {
    icon: GraduationCap,
    color: "text-violet-600",
    bg: "bg-violet-50",
    borderAccent: "border-violet-200",
    title: "Formação & Sensibilização",
    description: "Capacitamos os trabalhadores com conhecimento e ferramentas para um ambiente seguro.",
    items: [
      "Programas de informação e formação em segurança no trabalho",
      "Comunicação de riscos adaptada a cada função",
      "Coordenação de preparação para emergências",
      "Avaliação e definição de sinalização de segurança",
      "Supervisão de inspeções de segurança internas",
    ]
  }
];

const benefits = [
  {
    icon: TrendingDown,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    title: "Menos acidentes",
    description: "Redução significativa de acidentes de trabalho e dos custos associados."
  },
  {
    icon: HeartPulse,
    color: "text-red-500",
    bg: "bg-red-50",
    title: "Menor absentismo",
    description: "Taxas de absentismo reduzidas com trabalhadores mais saudáveis e protegidos."
  },
  {
    icon: Smile,
    color: "text-amber-500",
    bg: "bg-amber-50",
    title: "Maior motivação",
    description: "Equipas mais motivadas, seguras e produtivas no local de trabalho."
  },
  {
    icon: Zap,
    color: "text-violet-600",
    bg: "bg-violet-50",
    title: "Prevenção de doenças",
    description: "Prevenção ativa de doenças profissionais com monitorização contínua."
  }
];

const examsClinicos = [
  "Exames de admissão",
  "Exames periódicos",
  "Exames ocasionais",
  "Exames de regresso ao trabalho",
  "Exames de cessação de atividade",
  "Audiogramas e Espirometrias",
  "Análises Clínicas direcionadas ao risco",
  "Fichas de aptidão profissional",
];

const MedicinaTrabalhoView: React.FC = () => {
  const [form, setForm] = useState({
    empresa: '',
    nome: '',
    contact: '',
    email: '',
    gdpr: false
  });

  return (
    <div className="animate-view-entry bg-[#F9FAFB] min-h-screen font-inter">

      {/* HERO — estilo Homepage */}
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
        <div className="absolute inset-0 pointer-events-none" style={{background: 'linear-gradient(135deg, rgba(0,60,120,0.88) 0%, rgba(0,100,180,0.78) 35%, rgba(0,174,239,0.60) 65%, rgba(200,122,40,0.45) 100%)'}}></div>

        <div className="relative pt-12 pb-28 lg:pt-16 lg:pb-52 min-h-[auto] lg:min-h-[800px] flex items-center">

          {/* Background blobs */}
          <div className="absolute top-0 right-0 w-[50vh] h-[50vh] lg:w-[800px] lg:h-[800px] bg-[#00AEEF]/20 rounded-full blur-[90px] lg:blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[40vh] h-[40vh] lg:w-[600px] lg:h-[600px] bg-white/10 rounded-full blur-[70px] lg:blur-[90px] -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

          <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10 w-full flex items-center">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 w-full">

              {/* Lado esquerdo: texto */}
              <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-8 z-20">

                {/* Logo Praça Work */}
                <img src={logoPracaWork} alt="Praça Work" className="h-10 w-auto animate-fade-in" />

                {/* Título */}
                <div className="space-y-4 max-w-2xl">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-poppins text-white leading-[1.2] tracking-tight drop-shadow-md">
                    Medicina do Trabalho <br className="hidden md:block" />
                    <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#7EEAFF] via-[#B8F0FF] to-[#FFD08A]">Para a Sua Empresa</span>
                  </h1>
                  <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-lg mx-auto lg:mx-0">
                    Gestão integrada da saúde ocupacional dos seus colaboradores — exames obrigatórios, avaliação de riscos e conformidade legal com a ACT.
                  </p>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                  <button className="bg-white text-[#00AEEF] px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base">
                    <span>Pedir Proposta</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="bg-white/15 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-2xl font-bold hover:bg-white/25 transition-all flex items-center justify-center gap-3 group text-base">
                    <span>Saber mais</span>
                  </button>
                </div>

                {/* Social proof */}
                <div className="flex items-center gap-4 pt-2 justify-center lg:justify-start">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-[3px] border-white/40 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="empresa" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-[3px] border-white/40 bg-white/20 text-white flex items-center justify-center text-[10px] font-bold backdrop-blur-sm">+500</div>
                  </div>
                  <p className="text-sm font-medium text-white/70 text-left">
                    <span className="font-bold text-white block sm:inline">Empresas parceiras</span> em Portugal.
                  </p>
                </div>
              </div>

              {/* Lado direito: imagem + cards flutuantes */}
              <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0 px-4 sm:px-0">
                <div className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">

                  {/* Imagem principal */}
                  <img
                    src={shst}
                    alt="Médico Medicina do Trabalho"
                    className="hbi-1 w-full h-auto object-contain drop-shadow-2xl"
                  />

                  {/* Card flutuante topo-direito — stat */}
                  <div className="hbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-6 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[140px] sm:max-w-[170px]">
                    <div className="w-10 h-10 rounded-full border-[3px] border-[#00AEEF] flex items-center justify-center text-[#00AEEF] font-bold bg-blue-50 shrink-0 text-xs">
                      100%
                    </div>
                    <div>
                      <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Conformidade</p>
                      <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">ACT garantida</p>
                    </div>
                  </div>

                  {/* Card flutuante inferior-esquerdo — médico */}
                  <div className="hbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Disponível</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src="https://i.pravatar.cc/100?img=52" alt="Dr. Manuel" className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100" />
                      <div>
                        <p className="text-sm font-bold text-gray-900 leading-tight">Dr. Manuel</p>
                        <p className="text-[9px] text-gray-500 font-medium">Med. do Trabalho</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                      <div className="bg-[#00AEEF] h-full w-[85%] rounded-full"></div>
                    </div>
                  </div>

                  <div className="hbi-4 absolute -bottom-5 -right-5 sm:-bottom-8 sm:-right-8 bg-white rounded-full p-3 sm:p-4 shadow-lg animate-spin-slow hidden sm:block">
                    <Activity className="text-[#00AEEF]" size={24} />
                  </div>

                </div>

                {/* Blur de fundo */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10"></div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* INTRO STATS CARD (floating) */}
      <div className="container mx-auto px-6 max-w-[1440px] relative z-30 -mt-16 mb-20">
        <div className="ob bg-white rounded-[20px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] border border-gray-100 p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-xl md:text-2xl font-black font-poppins text-gray-900 mb-3 leading-snug">
              Uma equipa especializada ao serviço <span className="text-[#00AEEF]">da sua empresa</span>
            </h2>
            <p className="text-gray-500 leading-relaxed text-sm">
              As Clínicas CMP disponibilizam um serviço completo de Medicina do Trabalho e Segurança e Higiene no Trabalho, com profissionais devidamente credenciados e experiência comprovada em empresas de diversos setores de atividade.
            </p>
            <p className="text-gray-500 leading-relaxed text-sm mt-3">
              Desde a avaliação inicial dos riscos profissionais até à formação dos colaboradores e gestão documental, asseguramos toda a cadeia de conformidade legal — deixando-o concentrado no que realmente importa: o seu negócio.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { val: "+500", label: "Empresas clientes" },
              { val: "100%", label: "Conformidade ACT" },
              { val: "Seg–Dom", label: "Atendimento Médico a Sinistros" },
              { val: "ISO", label: "Certificação de qualidade" }
            ].map((stat, i) => (
              <div key={i} className="bg-[#F0FAFF] rounded-[14px] p-5 text-center border border-[#00AEEF]/10">
                <div className="text-2xl font-black font-poppins text-[#00AEEF] mb-1">{stat.val}</div>
                <div className="text-xs font-semibold text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SERVIÇOS PRINCIPAIS */}
      <div className="container mx-auto px-6 max-w-[1440px] mb-24">
        <div className="ob text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#00AEEF]/10 text-[#00AEEF] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <Briefcase size={14} /> Áreas de Atuação
          </div>
          <h2 className="text-2xl md:text-3xl font-black font-poppins text-gray-900 mb-3">O que fazemos pela sua empresa</h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">Uma abordagem integrada para garantir ambientes de trabalho mais seguros, saudáveis e produtivos.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesBlocks.map((block, idx) => (
            <div
              key={idx}
              className={`ob bg-white rounded-[16px] p-8 border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col`}
              data-delay={idx * 100}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${block.bg} ${block.color}`}>
                <block.icon size={28} strokeWidth={2} />
              </div>
              <h3 className="text-base font-bold font-poppins text-gray-900 mb-3 group-hover:text-[#00AEEF] transition-colors leading-snug">
                {block.title}
              </h3>
              <p className="text-sm text-gray-400 mb-6 leading-relaxed">{block.description}</p>
              <ul className="space-y-3 flex-grow">
                {block.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${block.color} opacity-70`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* EXAMES CLÍNICOS */}
      <div className="bg-[#1F2937] py-24 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 w-[500px] h-[500px] bg-[#00AEEF]/10 rounded-full blur-[80px] pointer-events-none -translate-y-1/2"></div>
        <div className="container mx-auto px-6 max-w-[1440px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                <Activity size={14} className="text-[#00AEEF]" /> Vigilância da Saúde
              </div>
              <h2 className="text-xl md:text-2xl font-black font-poppins text-white mb-4 leading-tight">
                Exames clínicos <span className="text-[#00AEEF]">obrigatórios</span> realizados na nossa clínica
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                A vigilância da saúde dos trabalhadores é uma obrigação legal. As Clínicas CMP realizam todos os tipos de exames médicos exigidos pela legislação laboral portuguesa, com rapidez, rigor e relatório incluído.
              </p>
              <button className="inline-flex items-center gap-2 bg-[#00AEEF] hover:bg-[#0090c5] text-white font-bold px-8 py-4 rounded-2xl transition-all hover:-translate-y-1 shadow-lg shadow-blue-900/30">
                <Phone size={18} /> Contactar para orçamento
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[20px] p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-[#00AEEF]/20 rounded-xl flex items-center justify-center">
                  <ClipboardList size={20} className="text-[#00AEEF]" />
                </div>
                <h3 className="text-lg font-bold text-white">Tipos de Exames</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {examsClinicos.map((exam, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-300 bg-white/5 rounded-xl px-4 py-3 border border-white/10">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] shrink-0"></div>
                    {exam}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BENEFÍCIOS */}
      <div
        className="py-24 relative"
        style={{
          backgroundImage: `url(${fundo3})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(220,220,220,0.60) 0%, rgba(255,255,255,0.60) 100%)' }} />
      <div className="container mx-auto px-6 max-w-[1440px] relative z-10">
        <div className="ob text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <HeartPulse size={14} /> Vantagens
          </div>
          <h2 className="text-2xl md:text-3xl font-black font-poppins text-gray-900 mb-3">Porque investir em saúde ocupacional?</h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">O retorno do investimento em segurança e saúde no trabalho é comprovado — menos custos, mais produtividade.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((b, i) => (
            <div key={i} className="ob bg-white rounded-[16px] p-8 border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group text-center flex flex-col items-center" data-delay={i * 80}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 ${b.bg} ${b.color}`}>
                <b.icon size={30} strokeWidth={2} />
              </div>
              <h3 className="text-sm font-bold font-poppins text-gray-900 mb-2 group-hover:text-[#00AEEF] transition-colors">{b.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>

        {/* ALERTA LEGAL — dentro da secção de benefícios */}
        <div className="ob relative rounded-[20px] overflow-hidden">
          {/* Fundo gradiente âmbar */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#92400e] via-[#b45309] to-[#d97706]"></div>
          {/* Blob decorativo */}
          <div className="absolute -right-10 -top-10 w-52 h-52 bg-white/10 rounded-full blur-[50px] pointer-events-none"></div>
          <div className="absolute -left-5 bottom-0 w-40 h-40 bg-black/10 rounded-full blur-[40px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 p-8 md:p-10">
            {/* Ícone + badge */}
            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                <AlertTriangle size={30} className="text-yellow-300" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-yellow-200 whitespace-nowrap">Lei n.º 102/2009</span>
            </div>

            {/* Divisor vertical */}
            <div className="hidden md:block w-px h-20 bg-white/20 flex-shrink-0"></div>

            {/* Texto */}
            <div className="flex-grow text-center md:text-left">
              <h4 className="font-black font-poppins text-white text-base md:text-lg mb-2 leading-snug">
                Sabia que a Medicina do Trabalho é uma <span className="text-yellow-300">obrigação legal?</span>
              </h4>
              <p className="text-amber-100 text-sm leading-relaxed">
                O Código do Trabalho impõe às entidades empregadoras a obrigatoriedade de organizar serviços de segurança e saúde no trabalho, independentemente do número de trabalhadores ou setor de atividade. O incumprimento pode resultar em <strong className="text-white">coimas aplicadas pela ACT</strong>.
              </p>
            </div>

            {/* CTA */}
            <div className="flex-shrink-0">
              <button className="whitespace-nowrap bg-white text-amber-700 font-black text-sm px-6 py-3 rounded-xl hover:bg-yellow-50 transition-all hover:-translate-y-0.5 shadow-lg">
                Fale connosco
              </button>
            </div>
          </div>
        </div>

      </div>
      </div>

      {/* FORMULÁRIO DE CONTACTO EMPRESARIAL */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          backgroundImage: `url(${fundo7})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-6 max-w-[1000px] relative z-10">

          <div className="ob text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#00AEEF]/10 text-[#00AEEF] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5">
              <Users size={14} /> Contacto Empresarial
            </div>
            <h2 className="text-xl md:text-2xl font-bold font-poppins text-gray-900 mb-3">Peça-nos uma proposta para a sua empresa</h2>
            <p className="text-gray-500 text-sm max-w-2xl mx-auto">Preencha o formulário e a nossa equipa de saúde ocupacional entrará em contacto brevemente com uma proposta personalizada.</p>
          </div>

          {/* Card azul com formulário */}
          <div className="ob relative rounded-[24px] overflow-hidden shadow-2xl shadow-[#00AEEF]/20">
            {/* Fundo azul com blobs */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#00AEEF] via-[#0096d6] to-[#005fa3]"></div>
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-[60px] pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-[#C87A28]/20 rounded-full blur-[50px] pointer-events-none"></div>

            <div className="relative z-10 p-8 md:p-14">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wide ml-1">Nome da Empresa</label>
                    <input
                      type="text"
                      className="w-full px-5 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all text-base font-medium text-gray-900 placeholder:text-gray-400"
                      style={{ background: 'rgba(255,255,255,0.92)' }}
                      placeholder="Ex: Empresa Lda."
                      value={form.empresa}
                      onChange={e => setForm({ ...form, empresa: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wide ml-1">Nome do Responsável</label>
                    <input
                      type="text"
                      className="w-full px-5 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all text-base font-medium text-gray-900 placeholder:text-gray-400"
                      style={{ background: 'rgba(255,255,255,0.92)' }}
                      placeholder="Seu nome"
                      value={form.nome}
                      onChange={e => setForm({ ...form, nome: e.target.value })}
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
                      value={form.contact}
                      onChange={e => setForm({ ...form, contact: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/70 uppercase tracking-wide ml-1">E-mail</label>
                    <input
                      type="email"
                      className="w-full px-5 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all text-base font-medium text-gray-900 placeholder:text-gray-400"
                      style={{ background: 'rgba(255,255,255,0.92)' }}
                      placeholder="empresa@exemplo.pt"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-1 px-1">
                  <input
                    type="checkbox"
                    className="mt-1 w-5 h-5 accent-white rounded cursor-pointer"
                    checked={form.gdpr}
                    onChange={e => setForm({ ...form, gdpr: e.target.checked })}
                  />
                  <label className="text-sm text-white/70 leading-relaxed">
                    Autorizo as Clínicas CMP a utilizar os meus dados para fins de contacto comercial e concordo com a política de privacidade.
                  </label>
                </div>

                <button className="w-full py-5 bg-white hover:bg-gray-50 text-[#00AEEF] font-black rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm hover:-translate-y-1">
                  <ArrowRight size={20} /> Pedir Proposta Gratuita
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default MedicinaTrabalhoView;
