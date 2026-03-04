
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  MapPin, ShieldCheck, ChevronRight, Calendar, BadgeCheck, Activity, User,
  X, Heart, GraduationCap, Award, Languages, ArrowRight
} from 'lucide-react';

export interface Availability {
  day: string;
  date: number;
  isSelected?: boolean;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  img: string;
  description: string;
  philosophy: string;
  education: string[];
  experience: string;
  languages: string[];
  locations: string[];
  availability: Availability[];
  verified: boolean;
  insurances: string[];
  license?: string;
}

// Lista completa de médicos para apresentar 6 na homepage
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
  }
];

const Doctors: React.FC<{ onMore?: () => void; onBook?: (doctor: Doctor) => void }> = ({ onMore, onBook }) => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Bloquear scroll quando o modal está aberto
  React.useEffect(() => {
    if (selectedDoctor) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedDoctor]);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="ob text-center mb-16 space-y-4">
          <span className="text-[#00AEEF] font-bold tracking-widest uppercase text-sm">A Nossa Equipa</span>
          <h2 className="text-4xl md:text-5xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#C87A28]">Especialistas de Referência</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Conheça os profissionais dedicados a cuidar da sua saúde com excelência e humanização em Portugal.
          </p>
        </div>

        {/* Layout alterado para Horizontal Cards (Grid de 2) para igualar a página de médicos */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {doctorsList.map((doc, idx) => (
            <article
              key={doc.id}
              className="ob group bg-white rounded-[20px] overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-500 border border-gray-100 flex h-[280px] cursor-default hover:-translate-y-1"
              data-delay={idx * 100}
            >
              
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
          ))}
        </div>

        {onMore && (
          <div className="text-center mt-16">
            <button 
              onClick={onMore}
              className="group inline-flex items-center space-x-3 bg-white text-[#00AEEF] border-2 border-[#00AEEF] px-8 py-3 rounded-full font-bold hover:bg-[#00AEEF] hover:text-white transition-all uppercase tracking-wide text-xs"
            >
              <span>Ver Todo o Corpo Clínico</span>
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>

      {/* Modal Detalhado de Médico */}
      {selectedDoctor && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-8 pointer-events-auto overflow-hidden">
          <div className="fixed inset-0 bg-gray-950/85 backdrop-blur-xl animate-fade-in cursor-zoom-out" onClick={() => setSelectedDoctor(null)}></div>
          <div className="relative w-full max-w-[900px] max-h-[90vh] lg:h-[85vh] h-auto bg-white rounded-[16px] lg:rounded-[24px] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.6)] overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row z-[100] animate-view-entry border border-white/10 custom-scrollbar">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedDoctor(null)} 
              className="absolute top-4 right-4 lg:top-6 lg:right-6 z-[140] w-10 h-10 lg:w-12 lg:h-12 bg-black/20 lg:bg-black/10 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-white lg:text-gray-400 hover:text-red-500 shadow-lg border border-white/10 lg:border-gray-100 transition-all group active:scale-90"
            >
              <X size={20} className="group-hover:rotate-90 transition-transform duration-500" />
            </button>

            {/* Sidebar / Image (Mobile Top, Desktop Left) */}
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
                    <div className="flex flex-wrap gap-1.5">
                      {selectedDoctor.locations.map(loc => (
                        <div key={loc} className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                          <MapPin size={10} className="text-cyan-300" /> {loc}
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {selectedDoctor.languages.map(lang => (
                        <div key={lang} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tight text-white/90">
                          <Languages size={14} className="text-cyan-300" /> {lang}
                        </div>
                      ))}
                    </div>
                  </div>
               </div>
            </div>

            {/* Main Content */}
            <div className="w-full lg:w-[65%] h-full flex flex-col bg-white lg:overflow-hidden relative shrink-0 lg:shrink">
               <div className="flex-grow lg:overflow-y-auto custom-scrollbar p-8 lg:p-12 text-left">
                  <div className="max-w-2xl w-full mx-auto space-y-12">
                    
                    {/* Bio & Philosophy */}
                    <section className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-[#00AEEF] shadow-sm">
                          <Heart size={20} strokeWidth={2.5} />
                        </div>
                        <div className="flex flex-col">
                          <h3 className="text-base font-bold text-gray-900 font-poppins uppercase tracking-widest leading-none">Perfil Profissional</h3>
                          <div className="h-0.5 w-8 bg-[#00AEEF] rounded-full mt-2"></div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-6">
                        <div className="w-full">
                          <p className="text-gray-600 text-base leading-relaxed font-medium">{selectedDoctor.description}</p>
                        </div>
                        <div className="w-full">
                          <div className="p-6 bg-gray-50 rounded-[14px] border-l-[4px] border-[#00AEEF] flex items-center w-full shadow-sm">
                            <p className="italic text-gray-800 text-sm leading-relaxed font-bold">"{selectedDoctor.philosophy}"</p>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* Education & Experience */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-5">
                        <div className="flex items-center gap-3 text-gray-900 border-b border-gray-100 pb-3">
                          <GraduationCap className="text-[#00AEEF]" size={20} />
                          <h4 className="font-bold text-sm uppercase tracking-widest">Formação</h4>
                        </div>
                        <div className="space-y-3">
                          {selectedDoctor.education.map((edu, i) => (
                            <div key={i} className="flex gap-3 group">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] mt-2 shrink-0 opacity-50"></div>
                              <p className="text-gray-500 font-bold text-xs leading-relaxed">{edu}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-5">
                        <div className="flex items-center gap-3 text-gray-900 border-b border-gray-100 pb-3">
                          <Award className="text-[#00AEEF]" size={20} />
                          <h4 className="font-bold text-sm uppercase tracking-widest">Experiência</h4>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] mt-2 shrink-0 opacity-50"></div>
                          <p className="text-gray-500 font-bold text-xs leading-relaxed">{selectedDoctor.experience}</p>
                        </div>
                      </div>
                    </section>

                  </div>
               </div>

               {/* CTA Footer inside Modal */}
               <div className="p-8 lg:p-10 border-t border-gray-50 bg-white sticky bottom-0 z-20">
                  <div className="bg-gray-950 rounded-[14px] p-6 lg:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-[#00AEEF]/20 transition-colors"></div>
                     <div className="space-y-2 text-center sm:text-left z-10">
                       <h4 className="text-xl lg:text-2xl font-black font-poppins tracking-tight">Faça Agora a sua Marcação</h4>
                       <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Confirme o seu horário online</p>
                     </div>
                     <div className="w-full sm:w-auto relative z-10">
                       <button 
                         onClick={() => { setSelectedDoctor(null); onBook?.(selectedDoctor); }} 
                         className="w-full sm:w-60 bg-[#00AEEF] text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-[#00AEEF] transition-all duration-300 flex items-center justify-center gap-3 group/cta shadow-lg active:scale-95"
                       >
                         <Calendar size={20} />
                         <span className="text-xs uppercase font-black tracking-widest">MARCAR AGORA</span>
                         <ArrowRight size={20} className="group-hover/cta:translate-x-1.5 transition-transform" />
                       </button>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>,
        document.body
      )}

    </section>
  );
};

export default Doctors;
