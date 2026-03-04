
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MapPin, ArrowRight, ChevronDown, Stethoscope, Activity, X } from 'lucide-react';
import type { BookingParams } from '../App';

const specialtiesMock = [
  "Cardiologia", "Dermatologia", "Ginecologia", "Gastrenterologia", "Medicina Geral", 
  "Medicina do Trabalho", "Neurologia", "Oftalmologia", "Ortopedia", "Pediatria", "Psiquiatria", "Urologia"
];

// Lista de exames padrão (quando nenhuma especialidade está selecionada)
const defaultExams = [
  "Análises Clínicas", "Ecografia", "Raio-X", "TAC", "Ressonância Magnética", 
  "Mamografia", "Eletrocardiograma", "Endoscopia", "Colonoscopia"
];

// Mapeamento de exames por especialidade
const specialtyExamsMap: Record<string, string[]> = {
  "Cardiologia": ["Eletrocardiograma", "Ecocardiograma", "Holter 24h", "Prova de Esforço", "MAPA", "Consulta Cardiologia"],
  "Dermatologia": ["Dermatoscopia Digital", "Crioterapia", "Rastreio de Sinais", "Pequena Cirurgia", "Consulta Dermatologia"],
  "Ginecologia": ["Ecografia Ginecológica", "Ecografia Obstétrica", "Citologia", "Colposcopia", "Consulta Ginecologia"],
  "Gastrenterologia": ["Endoscopia Digestiva", "Colonoscopia", "Consulta Gastrenterologia"],
  "Medicina Geral": ["Check-up Geral", "Análises Clínicas", "Eletrocardiograma", "Consulta Medicina Geral"],
  "Medicina do Trabalho": ["Exame de Admissão", "Exame Periódico", "Audiograma", "Espirometria"],
  "Neurologia": ["Eletroencefalograma (EEG)", "Eletromiografia", "Consulta Neurologia"],
  "Oftalmologia": ["Rastreio Visual", "OCT", "Campimetria", "Topografia Corneana", "Consulta Oftalmologia"],
  "Ortopedia": ["Raio-X", "Ressonância Magnética", "Infiltração", "Consulta Ortopedia"],
  "Pediatria": ["Consulta Pediatria", "Vacinação", "Teste do Pezinho"],
  "Psiquiatria": ["Consulta Psiquiatria", "Avaliação Psicológica", "Psicoterapia"],
  "Urologia": ["Ecografia Prostática", "Urofluxometria", "Consulta Urologia"]
};

const locationsMock = [
  "São João da Madeira", "Porto", "Ovar", "Santa Maria da Feira", "Aveiro", "Vila Nova de Gaia"
];

interface AppointmentFilterProps {
  onNavigate?: (params: BookingParams) => void;
}

const AppointmentFilter: React.FC<AppointmentFilterProps> = ({ onNavigate }) => {
  const [showSpecialties, setShowSpecialties] = useState(false);
  const [showExams, setShowExams] = useState(false);
  const [showLocations, setShowLocations] = useState(false);
  
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [selectedExam, setSelectedExam] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  
  const specialtyRef = useRef<HTMLDivElement>(null);
  const examRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  // Calcula a lista de exames a mostrar
  const currentExamsList = useMemo(() => {
    if (selectedSpecialty && specialtyExamsMap[selectedSpecialty]) {
      return specialtyExamsMap[selectedSpecialty];
    }
    return defaultExams;
  }, [selectedSpecialty]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (specialtyRef.current && !specialtyRef.current.contains(event.target as Node)) setShowSpecialties(false);
      if (examRef.current && !examRef.current.contains(event.target as Node)) setShowExams(false);
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) setShowLocations(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (onNavigate) {
      onNavigate({
        specialty: selectedSpecialty,
        exam: selectedExam,
        location: selectedLocation
      });
    }
  };

  const handleSelectSpecialty = (spec: string) => {
    setSelectedSpecialty(spec);
    setSelectedExam(""); // Limpa o exame ao mudar a especialidade para evitar inconsistências
    setShowSpecialties(false);
  };

  const handleClearSpecialty = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSpecialty("");
    setSelectedExam(""); // Limpa o exame também pois a lista vai mudar
  };

  return (
    <div className="relative container mx-auto px-4 sm:px-6 max-w-[1440px] lg:-mt-24 mb-16 lg:mb-24 pointer-events-auto z-40">
      <div className="bg-[#00AEEF] shadow-[0_20px_50px_-10px_rgba(0,174,239,0.4)] flex flex-col lg:flex-row items-stretch gap-2 lg:gap-4 max-w-6xl mx-auto transition-all duration-300 rounded-[1rem] p-4 sm:p-5 w-full">
        
        {/* Campo: Especialidade */}
        <div 
          ref={specialtyRef}
          className={`relative flex-1 group w-full ${showSpecialties ? 'z-50' : 'z-30'}`}
        >
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] transition-colors pointer-events-none z-10 block">
             <Stethoscope size={24} />
          </div>
          
          <button
            onClick={() => { setShowSpecialties(!showSpecialties); setShowExams(false); setShowLocations(false); }}
            className="w-full bg-white rounded-xl focus:outline-none text-left flex items-center justify-between shadow-sm transition-all hover:shadow-md pl-14 pr-10 py-4 min-h-[72px] rounded-2xl"
          >
            <div className="overflow-hidden flex-1">
               <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-0.5 transition-all h-auto opacity-100">Especialidade</span>
               <span className="block font-bold text-gray-900 truncate text-base sm:text-lg">
                 {selectedSpecialty || "Todas as Especialidades"}
               </span>
            </div>
            
            <div className="flex items-center">
              {selectedSpecialty && (
                <div 
                  onClick={handleClearSpecialty}
                  className="p-1 hover:bg-gray-100 rounded-full mr-1 transition-colors z-20"
                >
                  <X size={14} className="text-gray-400" />
                </div>
              )}
              <ChevronDown size={20} className={`text-gray-400 shrink-0 transition-transform ${showSpecialties ? 'rotate-180' : ''}`} />
            </div>
          </button>

          {showSpecialties && (
            <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[100] max-h-[300px] overflow-y-auto custom-scrollbar">
              <button 
                className="w-full text-left px-6 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-[#00AEEF] transition-colors"
                onClick={() => handleSelectSpecialty("")}
              >
                Todas as Especialidades
              </button>
              {specialtiesMock.map((spec) => (
                <button
                  key={spec}
                  className="w-full text-left px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-[#00AEEF] border-t border-gray-50 transition-colors"
                  onClick={(e) => { e.stopPropagation(); handleSelectSpecialty(spec); }}
                >
                  {spec}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Campo: Exame (CONDICIONAL) */}
        <div 
          ref={examRef}
          className={`relative flex-1 group w-full ${showExams ? 'z-50' : 'z-20'}`}
        >
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] transition-colors pointer-events-none z-10 block">
             <Activity size={24} />
          </div>
          
          <button
            onClick={() => { setShowExams(!showExams); setShowSpecialties(false); setShowLocations(false); }}
            className="w-full bg-white rounded-xl focus:outline-none text-left flex items-center justify-between shadow-sm transition-all hover:shadow-md pl-14 pr-10 py-4 min-h-[72px] rounded-2xl"
          >
            <div className="overflow-hidden flex-1">
               <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-0.5 transition-all h-auto opacity-100">
                  {selectedSpecialty ? `Exames de ${selectedSpecialty}` : "Exame"}
               </span>
               <span className="block font-bold text-gray-900 truncate text-base sm:text-lg">
                 {selectedExam || (selectedSpecialty ? "Selecione exame..." : "Todos os Exames")}
               </span>
            </div>
            <div className="flex items-center">
              {selectedExam && (
                <div 
                  onClick={(e) => {e.stopPropagation(); setSelectedExam("");}}
                  className="p-1 hover:bg-gray-100 rounded-full mr-1 transition-colors z-20"
                >
                  <X size={14} className="text-gray-400" />
                </div>
              )}
              <ChevronDown size={20} className={`text-gray-400 shrink-0 transition-transform ${showExams ? 'rotate-180' : ''}`} />
            </div>
          </button>

          {showExams && (
            <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[100] max-h-[300px] overflow-y-auto custom-scrollbar">
              <button 
                className="w-full text-left px-6 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-[#00AEEF] transition-colors"
                onClick={() => { setSelectedExam(""); setShowExams(false); }}
              >
                {selectedSpecialty ? "Qualquer Exame" : "Todos os Exames"}
              </button>
              {currentExamsList.map((exam) => (
                <button
                  key={exam}
                  className="w-full text-left px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-[#00AEEF] border-t border-gray-50 transition-colors"
                  onClick={(e) => { e.stopPropagation(); setSelectedExam(exam); setShowExams(false); }}
                >
                  {exam}
                </button>
              ))}
              {currentExamsList.length === 0 && (
                 <div className="px-6 py-4 text-sm text-gray-400 italic text-center">
                    Nenhum exame específico disponível.
                 </div>
              )}
            </div>
          )}
        </div>

        {/* Campo: Localização */}
        <div 
          ref={locationRef}
          className={`relative flex-1 group w-full ${showLocations ? 'z-50' : 'z-10'}`}
        >
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00AEEF] transition-colors pointer-events-none z-10 block">
             <MapPin size={24} />
          </div>
          
          <button
            onClick={() => { setShowLocations(!showLocations); setShowSpecialties(false); setShowExams(false); }}
            className="w-full bg-white rounded-xl focus:outline-none text-left flex items-center justify-between shadow-sm transition-all hover:shadow-md pl-14 pr-10 py-4 min-h-[72px] rounded-2xl"
          >
            <div className="overflow-hidden flex-1">
               <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-0.5 transition-all h-auto opacity-100">Unidade</span>
               <span className="block font-bold text-gray-900 truncate text-base sm:text-lg">
                 {selectedLocation || "Todas as Unidades"}
               </span>
            </div>
            <ChevronDown size={20} className={`text-gray-400 shrink-0 transition-transform ${showLocations ? 'rotate-180' : ''}`} />
          </button>

          {showLocations && (
            <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[100] max-h-[300px] overflow-y-auto custom-scrollbar">
              <button 
                className="w-full text-left px-6 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-[#00AEEF] transition-colors"
                onClick={() => { setSelectedLocation(""); setShowLocations(false); }}
              >
                Todas as Unidades
              </button>
              {locationsMock.map((loc) => (
                <button
                  key={loc}
                  className="w-full text-left px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-[#00AEEF] border-t border-gray-50 transition-colors"
                  onClick={(e) => { e.stopPropagation(); setSelectedLocation(loc); setShowLocations(false); }}
                >
                  {loc}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Botão GO */}
        <button 
          onClick={handleSearch}
          className="bg-gray-900 hover:bg-gray-800 text-white font-black transition-all flex items-center justify-center gap-3 w-full lg:w-auto shrink-0 shadow-lg hover:shadow-xl active:scale-95 group z-0 rounded-2xl px-8 py-4 min-h-[72px]"
        >
          <span className="text-sm uppercase tracking-widest inline">Agendar</span>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};

export default AppointmentFilter;
