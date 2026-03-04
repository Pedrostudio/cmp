
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Clock, Calendar, Info, MapPin, Search, Filter, X,
  Award, GraduationCap, Languages, ArrowRight, ShieldCheck, Heart,
  User, Sparkles, CheckCircle, ChevronDown, CreditCard, Stethoscope,
  Activity, BadgeCheck, Phone, HelpCircle
} from 'lucide-react';
import { Doctor } from './Doctors';
import medicos2 from '../assets/brand/medicos2.png';

const heroStyles = `
  @keyframes dheroBlurIn {
    from { filter: blur(18px); opacity: 0; transform: translateY(24px) scale(0.97); }
    to   { filter: blur(0);    opacity: 1; transform: translateY(0)   scale(1);    }
  }
  .dhbi-1 { animation: dheroBlurIn 0.7s cubic-bezier(.22,1,.36,1) both; animation-delay: 0.05s; }
  .dhbi-2 { animation: dheroBlurIn 0.7s cubic-bezier(.22,1,.36,1) both; animation-delay: 0.18s; }
  .dhbi-3 { animation: dheroBlurIn 0.7s cubic-bezier(.22,1,.36,1) both; animation-delay: 0.30s; }
  .dhbi-4 { animation: dheroBlurIn 0.7s cubic-bezier(.22,1,.36,1) both; animation-delay: 0.42s; }
`;

const doctorsList: Doctor[] = [
  {
    id: 1,
    name: "Dr. Roberto Silva",
    specialty: "Cardiologista",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzO_JO8OqhAjTTylflWcgXLCuzB93TGXvQufKtDYSXsySO72yAFSfYSGHH7UlADkdqF-84MdzRySLV9lQEg4gU6TRSrnhmejLTnJYvTWWxBGbg5jXrTIppHtdEUI69oBB8rLt1ZliOcj-I816oXEuh2erLqPkBhiKIaK_HKpxhS3ogBhptQjHN2Tdf00I_TaZbIANj-070FlNLdqw9nTNMYIxYhBOJ7ukP4Bg5MDWqUwd41oYQ8QOeufJ4ACZmBeqUmBU-LzsuC43j",
    description: "Especialista em cardiologia preventiva com vasta experiência clínica no SNS e no setor privado.",
    philosophy: "A minha missão é transformar a medicina cardiovascular através da prevenção ativa.",
    education: ["Mestrado Integrado em Medicina - FMUP", "Especialização em Cardiologia - Hospital S. João"],
    experience: "15 anos de prática clínica avançada.",
    languages: ["Português", "Inglês", "Espanhol"],
    locations: ["Porto", "Vila Nova de Gaia"],
    availability: [{ day: "Seg", date: 12 }, { day: "Ter", date: 13 }, { day: "Qua", date: 14, isSelected: true }, { day: "Qui", date: 15 }, { day: "Sex", date: 16 }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["ADSE", "Médis", "Multicare", "Allianz", "SAMS"],
    license: "OM 45123"
  },
  {
    id: 2,
    name: "Dra. Ana Martins",
    specialty: "Dermatologista",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1EFJ2DrpRdHiruw58axcjOjiY20pejge5vFsKXCmEWTy6uPHj9NIy-qt-tiIM6GIX7zxP2efljIBAH0ETe1ryRRrinhj7G99zjZUrq216wFM2GtNokYtTCPbzIMSlPmQzzTbDpe-li42V7wPvf3DIC7cZx9GuiuGGCHD4lmDCS7cGi2jTXnXhyFEbhtiN9r0y1POcKkkULcA66bmeodQQAcOMezhlu7uRjJgiR4G9sM9zkTfzNV5lVGORXZKlFFWLTlsaPV5AP6Zg",
    description: "Referência em dermatologia clínica e cirúrgica com foco em oncologia cutânea.",
    philosophy: "A saúde da pele é o espelho da saúde interior.",
    education: ["Licenciatura em Medicina - UNL", "Doutoramento em Dermatologia - Harvard"],
    experience: "12 anos de experiência clínica.",
    languages: ["Português", "Inglês", "Francês"],
    locations: ["São João da Madeira", "Ovar"],
    availability: [{ day: "Seg", date: 12 }, { day: "Ter", date: 13 }, { day: "Qua", date: 14 }, { day: "Qui", date: 15, isSelected: true }, { day: "Sex", date: 16 }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["Allianz", "SAMS", "AdvanceCare", "ADSE", "Médis"],
    license: "OM 52144"
  },
  {
    id: 3,
    name: "Dr. Ricardo Gomez",
    specialty: "Neurologista",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRBcsd-SyMdxIWj5xIqrOc65nLJekq6c4SS4J2qBlbjJA26l4Ot3Eamg3d1eUmo7s7rkfu3x4Hk6Mrf26ALFMKTmKQr6oYQqX2syJ9jUuxcGAAloEbyT87Yc-hkdhmLkKzbioOQfDnXpwBje-dpMOPL2a349hy-AdabgyyG_nYwofy6V103UDfKC1UXAuRmAVzZQbkPPGbcRhpT6JBm9fts75ScX5I1pRrA6DFxEuOCXifS-hD_C67gXpnHK8uKPAdoaEdms_CU4pF",
    description: "Dedicado a distúrbios do sono e neurologia cognitiva.",
    philosophy: "Cada cérebro é único e merece uma abordagem personalizada.",
    education: ["Medicina - Universidade de Coimbra", "Post-doc - King's College London"],
    experience: "10 anos de investigação e prática clínica.",
    languages: ["Português", "Espanhol", "Inglês"],
    locations: ["Aveiro", "Porto"],
    availability: [{ day: "Seg", date: 12, isSelected: true }, { day: "Ter", date: 13 }, { day: "Qua", date: 14 }, { day: "Qui", date: 15 }, { day: "Sex", date: 16 }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["ADSE", "Saúde Prime", "Multicare", "AdvanceCare"],
    license: "OM 48755"
  },
  {
    id: 4,
    name: "Dra. Catarina Rebelo",
    specialty: "Ginecologista",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuANzyAJ25_DriZI4njAtHe1QbswiYohJPOYgUHX0WqWCKDRm0dBcODmgdb87oFc1yyG7Zc9aj2akm7uIvbxh5D4WAnbLzeQYGiYKjinM_brt9RoDiZeYQVVpmundADt0dX-j5Vdaf3QUwoXuWkQqckP26loYnVA2yrro7qC_TgN5u3HwGqQDWm9oInbm6CnWQDNmjLF24OrXf4VEPHw-0VKipyuuQpOc4mhbLZpBNcD9bEvpBw8PA7mtHU7t8kvB-N-__WXuXkmSD-K",
    description: "Especialista em medicina da reprodução e cirurgia minimamente invasiva.",
    philosophy: "O empoderamento feminino começa no conhecimento e cuidado do próprio corpo.",
    education: ["Medicina - Nova Medical School", "Doutoramento - Genebra"],
    experience: "14 anos de acompanhamento da saúde feminina.",
    languages: ["Português", "Francês", "Inglês"],
    locations: ["Porto", "São João da Madeira"],
    availability: [{ day: "Seg", date: 12 }, { day: "Ter", date: 13 }, { day: "Qua", date: 14 }, { day: "Qui", date: 15 }, { day: "Sex", date: 16, isSelected: true }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["Médis", "Multicare", "RNA", "ADSE", "AdvanceCare"],
    license: "OM 51223"
  },
  {
    id: 5,
    name: "Dr. Miguel Antunes",
    specialty: "Oftalmologista",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
    description: "Especialista em cirurgia de catarata e glaucoma com técnicas laser.",
    philosophy: "Preservar a visão é o meu compromisso com a sua qualidade de vida.",
    education: ["Mestrado em Medicina - UL", "Especialidade - Mayo Clinic"],
    experience: "20 anos de prática cirúrgica.",
    languages: ["Português", "Inglês"],
    locations: ["Ovar", "Aveiro"],
    availability: [{ day: "Seg", date: 12 }, { day: "Ter", date: 13, isSelected: true }, { day: "Qua", date: 14 }, { day: "Qui", date: 15 }, { day: "Sex", date: 16 }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["ADSE", "Future Healthcare", "Multicare", "Médis"],
    license: "OM 33211"
  },
  {
    id: 6,
    name: "Dra. Beatriz Fonseca",
    specialty: "Pediatra",
    img: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=800",
    description: "Dedicado ao acompanhamento pediátrico integral e nutrição infantil.",
    philosophy: "Cuidar de uma criança é proteger o futuro.",
    education: ["Medicina - UMinho", "Pós-graduação - Boston University"],
    experience: "11 anos no cuidado dos mais novos.",
    languages: ["Português", "Inglês"],
    locations: ["São João da Madeira", "Ovar"],
    availability: [{ day: "Seg", date: 12 }, { day: "Ter", date: 13 }, { day: "Qua", date: 14, isSelected: true }, { day: "Qui", date: 15 }, { day: "Sex", date: 16 }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["ADSE", "Médis", "Multicare", "Allianz"],
    license: "OM 49882"
  },
  {
    id: 7,
    name: "Dr. Tiago Mendes",
    specialty: "Ortopedista",
    img: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&q=80&w=800",
    description: "Especialista em medicina desportiva e cirurgia do joelho.",
    philosophy: "O movimento é a essência da vida.",
    education: ["Medicina - FMUP", "Fellowship - Nova Iorque"],
    experience: "16 anos com atletas de alta competição.",
    languages: ["Português", "Inglês", "Espanhol"],
    locations: ["Santa Maria da Feira", "Porto"],
    availability: [{ day: "Seg", date: 12, isSelected: true }, { day: "Ter", date: 13 }, { day: "Qua", date: 14 }, { day: "Qui", date: 15 }, { day: "Sex", date: 16 }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["SAMS", "Allianz", "ADSE", "Multicare"],
    license: "OM 42119"
  },
  {
    id: 8,
    name: "Dr. Gonçalo Xavier",
    specialty: "Medicina Geral",
    img: "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&q=80&w=800",
    description: "Focado na gestão de doenças crónicas e medicina preventiva familiar.",
    philosophy: "O médico de família é o porto seguro de todas as gerações.",
    education: ["Medicina - UL", "Especialidade em Medicina Familiar"],
    experience: "25 anos de dedicação comunitária.",
    languages: ["Português", "Francês", "Inglês"],
    locations: ["Santa Maria da Feira", "Aveiro"],
    availability: [{ day: "Seg", date: 12 }, { day: "Ter", date: 13 }, { day: "Qua", date: 14 }, { day: "Qui", date: 15 }, { day: "Sex", date: 16 }, { day: "Sáb", date: 17, isSelected: true }],
    verified: true,
    insurances: ["Médis", "AdvanceCare", "SAMS", "ADSE"],
    license: "OM 22100"
  },
  {
    id: 9,
    name: "Dra. Inês Pires",
    specialty: "Psiquiatra",
    img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=800",
    description: "Especialista em transtornos de ansiedade e saúde mental do idoso.",
    philosophy: "Não há saúde sem saúde mental.",
    education: ["Medicina - Coimbra", "Especialidade - Santa Maria"],
    experience: "9 anos de intervenção psiquiátrica.",
    languages: ["Português", "Inglês", "Italiano"],
    locations: ["Porto", "Vila Nova de Gaia"],
    availability: [{ day: "Seg", date: 12 }, { day: "Ter", date: 13 }, { day: "Qua", date: 14 }, { day: "Qui", date: 15, isSelected: true }, { day: "Sex", date: 16 }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["Multicare", "AdvanceCare", "ADSE", "Saúde Prime"],
    license: "OM 55431"
  },
  {
    id: 10,
    name: "Téc. Ricardo Costa",
    specialty: "Fisioterapeuta",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    description: "Técnico especialista em reabilitação musculoesquelética e pilates clínico.",
    philosophy: "Reabilitar com movimento e consciência corporal.",
    education: ["Licenciatura em Fisioterapia - ESS", "Certificação em RPG"],
    experience: "8 anos de prática clínica.",
    languages: ["Português", "Inglês"],
    locations: ["Vale de Cambra", "Aveiro"],
    availability: [{ day: "Seg", date: 12 }, { day: "Ter", date: 13 }, { day: "Qua", date: 14 }, { day: "Qui", date: 15 }, { day: "Sex", date: 16, isSelected: true }, { day: "Sáb", date: 17 }],
    verified: true,
    insurances: ["ADSE", "Médis", "Allianz"],
    license: "C-044211079"
  }
];

const DoctorsAlt: React.FC<{ onBook?: (doctor: Doctor) => void }> = ({ onBook }) => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [selectedInsurance, setSelectedInsurance] = useState<string>("");
  const [showSpecialties, setShowSpecialties] = useState(false);
  const [showLocations, setShowLocations] = useState(false);
  const [showInsurances, setShowInsurances] = useState(false);

  const specialtyRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const insuranceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (specialtyRef.current && !specialtyRef.current.contains(event.target as Node)) setShowSpecialties(false);
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) setShowLocations(false);
      if (insuranceRef.current && !insuranceRef.current.contains(event.target as Node)) setShowInsurances(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const uniqueSpecialties = useMemo(() => Array.from(new Set(doctorsList.map(d => d.specialty))).sort(), []);
  const uniqueLocations = useMemo(() => Array.from(new Set(doctorsList.flatMap(d => d.locations))).sort(), []);
  const uniqueInsurances = useMemo(() => Array.from(new Set(doctorsList.flatMap(d => d.insurances))).sort(), []);

  const filteredDoctors = useMemo(() => {
    return doctorsList.filter(doc => {
      const matchSpecialty = selectedSpecialty === "" || doc.specialty === selectedSpecialty;
      const matchLocation = selectedLocation === "" || doc.locations.includes(selectedLocation);
      const matchInsurance = selectedInsurance === "" || doc.insurances.includes(selectedInsurance);
      return matchSpecialty && matchLocation && matchInsurance;
    });
  }, [selectedSpecialty, selectedLocation, selectedInsurance]);

  const handleClearFilters = () => {
    setSelectedSpecialty("");
    setSelectedLocation("");
    setSelectedInsurance("");
  };

  return (
    <div className="bg-[#F9FAFB] min-h-screen">
      
      {/* HEADER VISUAL — HOMEPAGE STYLE */}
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
                  <Sparkles size={10} />
                </div>
                <span className="text-[#00AEEF] font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">Corpo Clínico CMP</span>
              </div>

              <div className="space-y-4 max-w-2xl">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-poppins leading-[1.2] tracking-tight">
                  <span className="text-gray-900">Especialistas</span>
                  <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C4FF] via-[#20A8E0] to-[#E07A00]">dedicados a si.</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Conheça a nossa equipa multidisciplinar de médicos, enfermeiros e terapeutas ao seu serviço.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                <button className="bg-[#00AEEF] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-[#0090c5] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base">
                  <span>Marcar Consulta</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:border-[#00AEEF] hover:text-[#00AEEF] hover:shadow-md transition-all flex items-center justify-center gap-2 text-base">
                  <Phone size={16} /><span>Ligar</span>
                </button>
              </div>

              <div className="flex items-center gap-6 pt-2 justify-center lg:justify-start">
                {[
                  { val: '80+', label: 'Médicos' },
                  { val: '25+', label: 'Especialidades' },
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
                  src={medicos2}
                  alt="Médicos CMP"
                  className="dhbi-1 w-full h-auto object-contain drop-shadow-2xl"
                />
                <div className="dhbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-4 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[150px] sm:max-w-[170px]">
                  <div className="w-10 h-10 rounded-full border-[3px] border-[#00AEEF] flex items-center justify-center text-[#00AEEF] font-bold bg-blue-50 shrink-0 text-xs">80+</div>
                  <div>
                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Equipa CMP</p>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">Médicos</p>
                  </div>
                </div>
                <div className="dhbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span></span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Disponível</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img src="https://i.pravatar.cc/40?img=12" alt="Dr. Roberto Silva" className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100" />
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">Dr. Roberto Silva</p>
                      <p className="text-[9px] text-gray-500 font-medium">Cardiologia</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden"><div className="bg-[#00AEEF] h-full w-[85%] rounded-full"></div></div>
                </div>
                <div className="dhbi-4 absolute -bottom-5 -right-5 sm:-bottom-8 sm:-right-8 bg-white rounded-full p-3 sm:p-4 shadow-lg animate-spin-slow hidden sm:block">
                  <Activity className="text-[#00AEEF]" size={24} />
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10"></div>
            </div>

          </div>
        </div>
      </section>

      {/* BARRA DE FILTROS FLUTUANTE (ESTILO UNIFICADO) */}
      <div className="container mx-auto px-6 max-w-[1440px] relative z-30 -mt-20 mb-16">
         <div className="bg-[#00AEEF] rounded-[16px] shadow-[0_30px_60px_-15px_rgba(0,174,239,0.3)] p-3 md:p-4 flex flex-col lg:flex-row items-stretch gap-4 max-w-5xl mx-auto animate-view-entry">
            
            {/* Dropdown Especialidade */}
            <div ref={specialtyRef} className="relative flex-1 group">
               <button 
                  onClick={() => setShowSpecialties(!showSpecialties)}
                  className="w-full h-full min-h-[64px] bg-white rounded-2xl flex items-center px-4 hover:bg-gray-50 transition-colors shadow-sm"
               >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#00AEEF] flex items-center justify-center shrink-0 mr-3">
                     <Stethoscope size={20} />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Especialidade</p>
                     <p className="font-bold text-gray-900 truncate">{selectedSpecialty || "Todas"}</p>
                  </div>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform ${showSpecialties ? 'rotate-180' : ''}`} />
               </button>
               {showSpecialties && (
                  <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[100] max-h-[300px] overflow-y-auto custom-scrollbar">
                     <button onClick={() => { setSelectedSpecialty(""); setShowSpecialties(false); }} className="w-full text-left px-5 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-[#00AEEF]">Todas as Especialidades</button>
                     {uniqueSpecialties.map(s => (
                        <button key={s} onClick={() => { setSelectedSpecialty(s); setShowSpecialties(false); }} className="w-full text-left px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-[#00AEEF] border-t border-gray-50">{s}</button>
                     ))}
                  </div>
               )}
            </div>

            {/* Dropdown Localização */}
            <div ref={locationRef} className="relative flex-1 group">
               <button 
                  onClick={() => setShowLocations(!showLocations)}
                  className="w-full h-full min-h-[64px] bg-white rounded-2xl flex items-center px-4 hover:bg-gray-50 transition-colors shadow-sm"
               >
                  <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 mr-3">
                     <MapPin size={20} />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Unidade</p>
                     <p className="font-bold text-gray-900 truncate">{selectedLocation || "Todas"}</p>
                  </div>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform ${showLocations ? 'rotate-180' : ''}`} />
               </button>
               {showLocations && (
                  <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[100] max-h-[300px] overflow-y-auto custom-scrollbar">
                     <button onClick={() => { setSelectedLocation(""); setShowLocations(false); }} className="w-full text-left px-5 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-[#00AEEF]">Todas as Unidades</button>
                     {uniqueLocations.map(l => (
                        <button key={l} onClick={() => { setSelectedLocation(l); setShowLocations(false); }} className="w-full text-left px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-[#00AEEF] border-t border-gray-50">{l}</button>
                     ))}
                  </div>
               )}
            </div>

            {/* Dropdown Seguro */}
            <div ref={insuranceRef} className="relative flex-1 group">
               <button 
                  onClick={() => setShowInsurances(!showInsurances)}
                  className="w-full h-full min-h-[64px] bg-white rounded-2xl flex items-center px-4 hover:bg-gray-50 transition-colors shadow-sm"
               >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 mr-3">
                     <ShieldCheck size={20} />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Seguro</p>
                     <p className="font-bold text-gray-900 truncate">{selectedInsurance || "Todos"}</p>
                  </div>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform ${showInsurances ? 'rotate-180' : ''}`} />
               </button>
               {showInsurances && (
                  <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[100] max-h-[300px] overflow-y-auto custom-scrollbar">
                     <button onClick={() => { setSelectedInsurance(""); setShowInsurances(false); }} className="w-full text-left px-5 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-[#00AEEF]">Todos os Planos</button>
                     {uniqueInsurances.map(i => (
                        <button key={i} onClick={() => { setSelectedInsurance(i); setShowInsurances(false); }} className="w-full text-left px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-[#00AEEF] border-t border-gray-50">{i}</button>
                     ))}
                  </div>
               )}
            </div>

            {/* Botão Limpar */}
            {(selectedSpecialty || selectedLocation || selectedInsurance) && (
               <button 
                  onClick={handleClearFilters}
                  className="w-full lg:w-auto px-6 py-4 bg-white/10 text-white rounded-2xl font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-red-500 transition-all flex items-center justify-center gap-2 border border-white/20"
               >
                  <X size={16} /> Limpar
               </button>
            )}

         </div>
      </div>

      <div className="container mx-auto px-6 max-w-[1440px] pb-20">
        {/* Listagem de Médicos */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doc, idx) => (
              <article key={doc.id} className="ob group bg-white rounded-[20px] overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-500 border border-gray-100 flex h-[280px] cursor-default hover:-translate-y-1" data-delay={idx * 80}>
                
                {/* Esquerda (2/5): Imagem Clicável */}
                <div 
                  className="w-2/5 relative overflow-hidden bg-gray-50 shrink-0 cursor-pointer"
                  onClick={() => setSelectedDoctor(doc)}
                >
                  <div className="absolute inset-0 doctor-gradient opacity-100"></div>
                  <img 
                    alt={doc.name} 
                    className="absolute inset-0 w-full h-full object-cover object-top mask-image-r mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700" 
                    src={doc.img} 
                  />
                  <div className="absolute bottom-4 left-4 z-10 hidden sm:block">
                    <div className="flex flex-wrap gap-1.5">
                      {doc.locations.map(loc => (
                        <span key={loc} className="bg-white/20 backdrop-blur-md text-white text-[8px] font-black tracking-widest px-2 py-0.5 rounded-full border border-white/20 uppercase">
                          {loc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direita (3/5): Informações */}
                <div className="w-3/5 p-8 flex flex-col justify-between">
                  <div>
                    <div className="mb-4">
                      {/* Título Clicável */}
                      <h2 
                        className="text-2xl font-black text-gray-900 leading-tight tracking-tight hover:text-[#00AEEF] transition-colors cursor-pointer font-poppins"
                        onClick={() => setSelectedDoctor(doc)}
                      >
                        {doc.name}
                      </h2>
                      <p className="text-[#00AEEF] font-bold text-xs uppercase tracking-widest mt-1 flex items-center gap-1">
                        <Activity size={12} /> {doc.specialty}
                      </p>
                      {doc.license && (
                        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-2 flex items-center gap-1.5 opacity-80">
                          <BadgeCheck size={12} /> Cédula: {doc.license}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {doc.insurances.slice(0, 3).map(ins => (
                          <div key={ins} className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg text-gray-500 text-[10px] font-bold border border-gray-100">
                            <ShieldCheck size={12} className="text-[#00AEEF]" />
                            {ins}
                          </div>
                        ))}
                        {doc.insurances.length > 3 && (
                          <div className="text-[10px] font-bold text-gray-300 self-center">+{doc.insurances.length - 3}</div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-50 mt-auto">
                    <button 
                      onClick={() => onBook?.(doc)}
                      className="flex-1 py-3 px-4 rounded-xl bg-gray-900 text-white font-black text-[10px] uppercase tracking-widest hover:bg-[#00AEEF] transition-all shadow-md flex items-center justify-center gap-2 group/btn active:scale-95"
                    >
                      <Calendar size={14} />
                      AGENDAR
                    </button>
                    <button 
                      onClick={() => setSelectedDoctor(doc)}
                      className="flex-1 py-3 px-4 rounded-xl border border-gray-200 text-gray-600 font-black text-[10px] uppercase tracking-widest hover:bg-gray-50 transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      <User size={14} />
                      PERFIL
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full text-center py-24 bg-white rounded-[20px] border-2 border-dashed border-gray-200">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-50 rounded-full mb-6">
                <Search size={40} className="text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Sem resultados para a sua pesquisa</h3>
              <p className="text-gray-500 mb-8 max-w-sm mx-auto">Tente ajustar os filtros ou procure por uma especialidade alternativa.</p>
              <button onClick={handleClearFilters} className="text-[#00AEEF] font-black uppercase tracking-widest text-sm hover:underline">Ver todo o corpo clínico</button>
            </div>
          )}
        </div>
      </div>

      {/* Modal Detalhado Reutilizado */}
      {selectedDoctor && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-8 pointer-events-auto overflow-hidden">
          <div className="fixed inset-0 bg-gray-950/85 backdrop-blur-xl animate-fade-in cursor-zoom-out" onClick={() => setSelectedDoctor(null)}></div>
          <div className="relative w-full max-w-[900px] max-h-[90vh] lg:h-[85vh] h-auto bg-white rounded-[16px] lg:rounded-[24px] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.6)] overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row z-[100] animate-view-entry border border-white/10 custom-scrollbar">
            <button onClick={() => setSelectedDoctor(null)} className="absolute top-4 right-4 lg:top-6 lg:right-6 z-[140] w-10 h-10 lg:w-12 lg:h-12 bg-black/20 lg:bg-black/10 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-white lg:text-gray-400 hover:text-red-500 shadow-lg border border-white/10 lg:border-gray-100 transition-all group active:scale-90"><X size={20} className="group-hover:rotate-90 transition-transform duration-500" /></button>
            <div className="w-full lg:w-[35%] bg-[#00AEEF] relative flex flex-col shrink-0 min-h-[300px] lg:min-h-0">
               <div className="flex-grow relative overflow-hidden group h-full">
                  <img src={selectedDoctor.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[6s] ease-out" alt={selectedDoctor.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00AEEF] via-[#00AEEF]/20 to-transparent opacity-80 pointer-events-none"></div>
               </div>
               <div className="p-8 lg:p-10 relative z-10 text-white space-y-3 bg-[#00AEEF]">
                  <div className="animate-fade-in-up">
                    <h2 className="text-2xl lg:text-3xl font-black font-poppins leading-tight tracking-tight mb-1">{selectedDoctor.name}</h2>
                    <p className="text-cyan-100 font-bold text-xs lg:text-sm tracking-widest uppercase opacity-95">{selectedDoctor.specialty}</p>
                  </div>
                  <div className="space-y-4 pt-4 border-t border-white/15">
                    <div className="flex flex-wrap gap-1.5">{selectedDoctor.locations.map(loc => (<div key={loc} className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider"><MapPin size={10} className="text-cyan-300" /> {loc}</div>))}</div>
                    <div className="flex flex-wrap gap-3">{selectedDoctor.languages.map(lang => (<div key={lang} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tight text-white/90"><Languages size={14} className="text-cyan-300" /> {lang}</div>))}</div>
                  </div>
               </div>
            </div>
            <div className="w-full lg:w-[65%] h-full flex flex-col bg-white lg:overflow-hidden relative shrink-0 lg:shrink">
               <div className="flex-grow lg:overflow-y-auto custom-scrollbar p-8 lg:p-12 text-left">
                  <div className="max-w-2xl w-full mx-auto space-y-12">
                    <section className="space-y-6">
                      <div className="flex items-center gap-4"><div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-[#00AEEF] shadow-sm"><Heart size={20} strokeWidth={2.5} /></div><div className="flex flex-col"><h3 className="text-base font-bold text-gray-900 font-poppins uppercase tracking-widest leading-none">Perfil Profissional</h3><div className="h-0.5 w-8 bg-[#00AEEF] rounded-full mt-2"></div></div></div>
                      <div className="flex flex-col gap-6"><div className="w-full"><p className="text-gray-600 text-base leading-relaxed font-medium">{selectedDoctor.description}</p></div><div className="w-full"><div className="p-6 bg-gray-50 rounded-[14px] border-l-[4px] border-[#00AEEF] flex items-center w-full shadow-sm"><p className="italic text-gray-800 text-sm leading-relaxed font-bold">"{selectedDoctor.philosophy}"</p></div></div></div>
                    </section>
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-5"><div className="flex items-center gap-3 text-gray-900 border-b border-gray-100 pb-3"><GraduationCap className="text-[#00AEEF]" size={20} /><h4 className="font-bold text-sm uppercase tracking-widest">Formação</h4></div><div className="space-y-3">{selectedDoctor.education.map((edu, i) => (<div key={i} className="flex gap-3 group"><div className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] mt-2 shrink-0 opacity-50"></div><p className="text-gray-500 font-bold text-xs leading-relaxed">{edu}</p></div>))}</div></div>
                      <div className="space-y-5"><div className="flex items-center gap-3 text-gray-900 border-b border-gray-100 pb-3"><Award className="text-[#00AEEF]" size={20} /><h4 className="font-bold text-sm uppercase tracking-widest">Experiência</h4></div><div className="flex gap-3"><div className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] mt-2 shrink-0 opacity-50"></div><p className="text-gray-500 font-bold text-xs leading-relaxed">{selectedDoctor.experience}</p></div></div>
                    </section>
                  </div>
               </div>
               <div className="p-8 lg:p-10 border-t border-gray-50 bg-white sticky bottom-0 z-20">
                  <div className="bg-gray-950 rounded-[14px] p-6 lg:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-[#00AEEF]/20 transition-colors"></div>
                     <div className="space-y-2 text-center sm:text-left z-10"><h4 className="text-xl lg:text-2xl font-black font-poppins tracking-tight">Faça Agora a sua Marcação</h4><p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Confirme o seu horário online</p></div>
                     <div className="w-full sm:w-auto relative z-10"><button onClick={() => { setSelectedDoctor(null); onBook?.(selectedDoctor); }} className="w-full sm:w-60 bg-[#00AEEF] text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-[#00AEEF] transition-all duration-300 flex items-center justify-center gap-3 group/cta shadow-lg active:scale-95"><Calendar size={20} /><span className="text-xs uppercase font-black tracking-widest">MARCAR AGORA</span><ArrowRight size={20} className="group-hover/cta:translate-x-1.5 transition-transform" /></button></div>
                  </div>
               </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default DoctorsAlt;
