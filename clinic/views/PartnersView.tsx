
import React, { useState } from 'react';
import {
  Search, Filter, ChevronRight, MapPin, Phone, Plus, Minus,
  Map, FileText, ArrowRight, Stethoscope, Microscope,
  Activity, Syringe, Headset, ChevronLeft, ShieldCheck, Sparkles
} from 'lucide-react';
import medicos2 from '../assets/v1/seguros3.png';

const heroStyles = `
  @keyframes heroBlurIn {
    from { opacity: 0; filter: blur(14px); transform: translateX(28px); }
    to   { opacity: 1; filter: blur(0);    transform: translateX(0); }
  }
  .phbi-1 { animation: heroBlurIn .65s .05s ease forwards; opacity: 0; }
  .phbi-2 { animation: heroBlurIn .65s .22s ease forwards; opacity: 0; }
  .phbi-3 { animation: heroBlurIn .65s .40s ease forwards; opacity: 0; }
  .phbi-4 { animation: heroBlurIn .65s .55s ease forwards; opacity: 0; }
`;

// Interfaces for Data
interface Partner {
  id: string;
  name: string;
  tier: string;
  sub: string;
  logo: string;
  color: string;
  description: string;
  services: string[];
  locations: PartnerLocation[];
}

interface PartnerLocation {
  name: string;
  address: string;
  city: string;
}

const partnersData: Partner[] = [
  {
    id: "multicare",
    name: "Multicare",
    tier: "Parceiro Platinum",
    sub: "Rede Prestige",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDM_3b7ISAOhYENtKfikihXYIiga3R187g3X09nopYR7wYg-eXNgmqiAfsrRCwXUULF1kncf1E1m7ifuzMSbCTbgML8u9g03NO5TCc5LheINF6xrqwGpyQMkGjLSsVgA0ASWEKpZl_ZNZTGmHdofwxX1fhb-XExX6Vx3x8iGO0pnjJACWJNPlESTYNupriN5Y0ffn4YTMqKrIB2Vk4_EBIRWsQncnf3avHu5NxkTr8PBbZq_MXCME4HiaI6xgHvsY0gY6JVCZJ-BQnX",
    color: "bg-[#0099FF]",
    description: "Uma das maiores redes de saúde em Portugal, oferecendo acesso privilegiado e condições especiais em todas as unidades CMP. A cobertura inclui consultas de especialidade, exames de diagnóstico e cirurgias.",
    services: ["Consultas de Clínica Geral", "Especialidades Médicas", "Urgências 24h", "Teleconsultas"],
    locations: [
      { name: "Clínica CMP Porto Centro", address: "Rua de Camões, 245 • Piso 1 e 2", city: "Porto" },
      { name: "Clínica CMP Vila Nova de Gaia", address: "Av. da República, 1200 • Ala Norte", city: "Gaia" },
      { name: "Clínica CMP Matosinhos", address: "Rua Brito Capelo, 560", city: "Matosinhos" }
    ]
  },
  {
    id: "medis",
    name: "Médis",
    tier: "Parceiro Ouro",
    sub: "Opção Plus",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjHsKZjbWVAh1-J8jgRviC0bsTavA_5XW0rcXvc-663UR7M7qqjRYfzdVVhAd9cphJe6lZU2KHbEDLADW7dl56sgwbOLbyu7c5_67Ur34MB-5_sRZx7bkQLUsLyNoPI-ImlrObsIAq6M1jAEhQKUY1GRANTOD-q6X4cy8ZYfcBJ174A19fG7Mau0F_OZwNbEI2tGkz08YTX7NU3wUn4pn4DALJrY24SsZEVSC89z_Biu4UucISlQsTGI9QTSoAgl9681Nk4ahJUv7v",
    color: "bg-[#00A651]",
    description: "O sistema de saúde que aposta na prevenção. Na CMP, os clientes Médis beneficiam de circuitos prioritários e acesso direto a medicina dentária.",
    services: ["Medicina Dentária", "Análises Clínicas", "Cardiologia", "Ginecologia"],
    locations: [
      { name: "Clínica CMP São João da Madeira", address: "Av. da Liberdade, 3700", city: "S. João" },
      { name: "Clínica CMP Ovar", address: "Rua Elias Garcia", city: "Ovar" }
    ]
  },
  {
    id: "advancecare",
    name: "AdvanceCare",
    tier: "Rede Geral",
    sub: "Planos Corporate",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqUZ4geJwJA0tVHnOxfeqvOF2V2NYYxA5IUbnpsjDG5XN7rBMcTCEb-Lp71bxyWOM5So5vp5cpK_5Tu6IcqQ4tMy3lUUS-cY-rPEdraOyrtSl52KoT492aopHaFwGS0VFR_HGp1OJHGw4TyVY6x21fM27OVMRHFiwC7nGLgszJNsIRFAcyUeHkWmzAwqPL3x4rW_pmNGs5xjuO8tpAygFdC6IwywYeg2E6apsMdBdpZO6eQmCFYAeZTY30GI40sXa58PP46UdK6A4t",
    color: "bg-[#EC008C]",
    description: "Gestão integrada de cuidados de saúde. A parceria CMP x AdvanceCare foca-se na rapidez de resposta para aprovação de exames complementares de diagnóstico.",
    services: ["Imagiologia (TAC/RM)", "Fisioterapia", "Consultas de Especialidade"],
    locations: [
      { name: "Clínica CMP Aveiro", address: "Av. Dr. Lourenço Peixinho", city: "Aveiro" },
      { name: "Clínica CMP Porto Centro", address: "Rua de Camões, 245", city: "Porto" }
    ]
  },
  {
    id: "allianz",
    name: "Allianz Saúde",
    tier: "Seguradora",
    sub: "Todos os planos",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAa5UbFs54DdH8CgEr1x6NA51oo8zR-xbMaTlTXUN4N-Ve_Blriq3-klFOIB5Q8c_jWzz3ph8oSQbK1XCczjumEQhcrk2se2ZTde4oAaOJMayNnPCT5raGkMJU1NTP1UpsWgbxL9FqaP7x_Im4yFxchkTdpSlaQriqXVBRANoodnR00bw4jGXakp3llE8wdUKFDedg27IK7RgkruGJgmNHsP2uaeXD40oSQ1R3bPS7azp55vynf_3LcVBRYWARm1HLQ6jPNuZl27Vm5",
    color: "bg-[#003781]",
    description: "Cobertura global para a sua saúde. Aceitamos todos os cartões Allianz Saúde para consultas e tratamentos programados.",
    services: ["Cirurgia de Ambulatório", "Internamento", "Partos", "Oncologia"],
    locations: [
      { name: "Hospital de Dia CMP", address: "Av. da Liberdade", city: "S. João" }
    ]
  },
  {
    id: "sams",
    name: "SAMS",
    tier: "Subsistema",
    sub: "Quadros / Beneficiários",
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAwPnxJTT5G-F55FWI5wv9H-2LHPa_Zm94Xj0SjC7bJbsFoRy4SLivxf5RXsjstyBOKlCAuAfjrBCXgRfa32vE-Mg0iX_Hep-KPOOrJ7o80Rx2M3kcOSRn2enoQ4m5m4_OjHq46znNaxYAIY086jiOxpmvGscDy__cnE3WYRfGIp0Gg3tiKHOZZ965d-ZYXIcgQ6CyVu7ZovuZQxj3EnmtENNB9QLjjaUnb9_rJmj9j5dsxTFGp_J7np1xL0EGqsi0q0ZG4LulIFtm",
    color: "bg-[#006F46]",
    description: "Serviço de Assistência Médico-Social do Sindicato dos Bancários. Acordo direto para a maioria das valências clínicas disponíveis.",
    services: ["Oftalmologia", "Ótica", "Estomatologia", "Psicologia"],
    locations: [
      { name: "Todas as Clínicas CMP", address: "Rede Nacional", city: "Vários" }
    ]
  }
];

const PartnersView: React.FC = () => {
  const [selectedPartner, setSelectedPartner] = useState<Partner>(partnersData[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showMobileDetails, setShowMobileDetails] = useState(false);

  const filteredPartners = partnersData.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePartnerSelect = (partner: Partner) => {
    setSelectedPartner(partner);
    setShowMobileDetails(true);
  };

  return (
    <div className="animate-view-entry bg-[#F9FAFB] min-h-screen">
      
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
                  <ShieldCheck size={10} />
                </div>
                <span className="text-[#00AEEF] font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">Parcerias de Confiança</span>
              </div>
              <div className="space-y-4 max-w-2xl">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-poppins leading-[1.2] tracking-tight">
                  <span className="text-gray-900">Seguros e Acordos</span>
                  <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C4FF] via-[#20A8E0] to-[#E07A00]">para si.</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Trabalhamos com as principais seguradoras e subsistemas de saúde para garantir o seu acesso aos melhores cuidados.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                <button className="bg-[#00AEEF] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-[#0090c5] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base">
                  <span>Ver Acordos</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:border-[#00AEEF] hover:text-[#00AEEF] hover:shadow-md transition-all flex items-center justify-center gap-2 text-base">
                  <Phone size={16} /><span>Fale connosco</span>
                </button>
              </div>
              <div className="flex items-center gap-6 pt-2 justify-center lg:justify-start">
                {[{ val: '30+', label: 'Acordos' }, { val: 'ADSE/SNS', label: 'Subsistemas' }, { val: '5', label: 'Regiões' }].map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <div className="text-lg font-black font-poppins text-[#00AEEF]">{s.val}</div>
                    <div className="text-xs text-gray-500 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0 px-4 sm:px-0">
              <div className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">
                <img src={medicos2} alt="Acordos CMP" className="phbi-1 w-full object-contain drop-shadow-2xl" style={{maxHeight: '420px'}} />
                <div className="phbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-4 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[150px] sm:max-w-[170px]">
                  <div className="w-10 h-10 rounded-full border-[3px] border-[#00AEEF] flex items-center justify-center text-[#00AEEF] font-bold bg-blue-50 shrink-0 text-xs">30+</div>
                  <div>
                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Rede</p>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">Acordos Ativos</p>
                  </div>
                </div>
                <div className="phbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span></span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Parceiro Platinum</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#0099FF]/10 flex items-center justify-center shrink-0">
                      <ShieldCheck size={16} className="text-[#0099FF]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">Multicare</p>
                      <p className="text-[9px] text-gray-500 font-medium">Rede Prestige</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden"><div className="bg-[#00AEEF] h-full w-[90%] rounded-full"></div></div>
                </div>
                <div className="phbi-4 absolute -bottom-5 -right-5 sm:-bottom-8 sm:-right-8 bg-white rounded-full p-3 sm:p-4 shadow-lg animate-spin-slow hidden sm:block">
                  <Activity className="text-[#00AEEF]" size={24} />
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTEÚDO PRINCIPAL - Sobreposição ao Hero */}
      <div className="container mx-auto px-6 max-w-[1440px] relative z-30 -mt-20 pb-20">
        
        {/* Layout Wrapper com moldura centralizada */}
        <div className="flex flex-col lg:flex-row h-[750px] bg-white rounded-[16px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100">
          
          {/* SIDEBAR (Lista) - Escondida em mobile se estivermos a ver detalhes */}
          <aside className={`w-full lg:w-[340px] bg-white flex-col z-10 border-r border-gray-100 h-full ${showMobileDetails ? 'hidden lg:flex' : 'flex'}`}>
            <div className="p-6 pb-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 font-poppins">Acordos</h2>
                <button className="text-gray-400 hover:text-[#00AEEF] transition-colors p-2 hover:bg-blue-50 rounded-full">
                  <Filter size={18} />
                </button>
              </div>
              <div className="relative mb-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  className="pl-10 pr-4 py-2.5 w-full rounded-xl bg-gray-50 border border-gray-100 text-sm font-medium focus:ring-2 focus:ring-[#00AEEF]/20 focus:border-[#00AEEF] placeholder-gray-400 transition-all outline-none" 
                  placeholder="Procurar seguro..." 
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-6 space-y-1.5">
              {filteredPartners.map((partner) => (
                <div 
                  key={partner.id}
                  onClick={() => handlePartnerSelect(partner)}
                  className={`p-3 rounded-xl flex items-center gap-4 cursor-pointer transition-all border group ${
                    selectedPartner.id === partner.id 
                      ? 'bg-blue-50 border-[#00AEEF]/20 shadow-sm' 
                      : 'hover:bg-gray-50 border-transparent'
                  }`}
                >
                  <div className="w-11 h-11 rounded-lg bg-white shadow-sm border border-gray-100 flex items-center justify-center p-2 shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                    <img alt={partner.name} className="object-contain w-full h-full" src={partner.logo} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-bold text-sm truncate ${selectedPartner.id === partner.id ? 'text-[#00AEEF]' : 'text-gray-700'}`}>
                      {partner.name}
                    </h3>
                    <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1 uppercase font-bold tracking-tight">{partner.sub}</p>
                  </div>
                  <ChevronRight className={`text-[#00AEEF] ${selectedPartner.id === partner.id ? 'opacity-100' : 'opacity-0 lg:opacity-100 group-hover:opacity-100'} lg:block hidden`} size={14} />
                  <ChevronRight className="text-gray-300 lg:hidden block" size={14} />
                </div>
              ))}
            </div>

            <div className="p-6 border-t border-gray-50 bg-gray-50/30 mt-auto">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-purple-100 p-1.5 rounded-lg text-[#6C5CE7]">
                    <Headset size={16} />
                  </div>
                  <h4 className="font-bold text-xs text-gray-900">Precisa de ajuda?</h4>
                </div>
                <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">
                  Verifique acordos específicos com a nossa equipa.
                </p>
                <button className="w-full py-2 bg-[#6C5CE7] hover:bg-[#5b4bc4] text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md transition-colors">
                  Consultar Equipa
                </button>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT AREA (Detalhes) - Escondido em mobile se não houver seleção ativa (mostrando a lista) */}
          <section className={`flex-1 overflow-y-auto bg-[#FDFDFD] custom-scrollbar relative flex-col ${showMobileDetails ? 'flex' : 'hidden lg:flex'}`}>
            
            {/* Botão de Voltar (Apenas Mobile) */}
            <div className="lg:hidden px-6 pt-6">
              <button 
                onClick={() => setShowMobileDetails(false)}
                className="flex items-center gap-2 text-gray-500 font-bold text-sm hover:text-[#00AEEF] transition-colors"
              >
                <ChevronLeft size={18} />
                Voltar à lista
              </button>
            </div>

            <div className="p-6 lg:p-10 space-y-10">
              
              {/* Hero Card */}
              <div className={`relative overflow-hidden rounded-[12px] ${selectedPartner.color} text-white p-8 lg:p-10 shadow-lg`}>
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl"></div>
                <div className="relative flex flex-col md:flex-row items-center gap-8 animate-fade-in">
                  <div className="w-28 h-28 bg-white rounded-2xl p-5 shadow-lg flex items-center justify-center overflow-hidden shrink-0">
                    <img alt={selectedPartner.name} className="w-full h-full object-contain" src={selectedPartner.logo} />
                  </div>
                  <div className="flex-1 space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
                        <h2 className="text-3xl font-bold font-poppins text-center md:text-left">{selectedPartner.name}</h2>
                        <span className="bg-white/20 backdrop-blur-md px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/20">{selectedPartner.tier}</span>
                      </div>
                      <p className="text-white/90 max-w-2xl text-sm font-medium leading-relaxed text-center md:text-left">{selectedPartner.description}</p>
                    </div>
                    <div className="flex gap-3 justify-center md:justify-start">
                       <button className="px-5 py-2.5 bg-white text-gray-900 hover:text-[#00AEEF] rounded-xl font-bold text-xs shadow-md transition-all">Marcar Consulta</button>
                       <button className="px-5 py-2.5 bg-transparent hover:bg-white/10 text-white rounded-xl font-bold text-xs border border-white/30 transition-colors flex items-center gap-2">
                          <FileText size={14} /> Guia Cobertura
                       </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Serviços Cobertos */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 font-poppins">
                  <span className="w-1.5 h-5 bg-[#6C5CE7] rounded-full"></span> Serviços Cobertos
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {[
                    { title: "Consultas", icon: <Stethoscope />, color: "bg-blue-50", text: "text-blue-500", items: ["Clínica Geral", "Especialidades", "Urgências"] },
                    { title: "Análises", icon: <Microscope />, color: "bg-orange-50", text: "text-orange-500", items: ["Clínicas", "Patologia", "Genética"] },
                    { title: "Exames", icon: <Activity />, color: "bg-teal-50", text: "text-teal-600", items: ["RM / TAC", "Ecografias", "Raios-X"] },
                    { title: "Enfermagem", icon: <Syringe />, color: "bg-purple-50", text: "text-purple-600", items: ["Tratamentos", "Vacinação", "Domicílio"] }
                  ].map((s, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                      <div className={`w-10 h-10 rounded-xl ${s.color} ${s.text} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>{s.icon}</div>
                      <h4 className="font-bold text-sm text-gray-800 mb-2">{s.title}</h4>
                      <ul className="text-[10px] text-gray-400 space-y-1 list-disc pl-3">
                        {s.items.map((it, idx) => <li key={idx}>{it}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Unidades */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 pb-4">
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 font-poppins">
                    <span className="w-1.5 h-5 bg-[#6C5CE7] rounded-full"></span> Unidades Aderentes
                  </h3>
                  <div className="space-y-2">
                    {selectedPartner.locations.map((loc, idx) => (
                      <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-100 flex items-center gap-4 hover:border-[#00AEEF]/50 transition-all cursor-pointer group">
                        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 font-bold text-[10px] border border-gray-100 uppercase">{loc.city.substring(0, 3)}</div>
                        <div className="flex-1">
                          <h5 className="font-bold text-sm text-gray-800 group-hover:text-[#00AEEF] transition-colors">{loc.name}</h5>
                          <p className="text-[11px] text-gray-400">{loc.address}</p>
                        </div>
                        <button className="h-8 w-8 rounded-full bg-blue-50 text-[#00AEEF] flex items-center justify-center group-hover:bg-[#00AEEF] group-hover:text-white transition-colors"><Phone size={14} /></button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-full min-h-[250px] rounded-[12px] overflow-hidden relative border border-gray-100 bg-gray-50 shadow-inner group">
                  <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform">
                     <MapPin size={32} className="text-[#00AEEF] fill-current" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <button className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm flex items-center gap-2 text-[10px] font-black uppercase tracking-tight text-gray-800 border border-gray-100"><Map size={14} /> Ver Mapa</button>
                  </div>
                </div>
              </div>

            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PartnersView;
