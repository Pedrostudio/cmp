
import React, { useState } from 'react';
import { 
  Calendar, Clock, CheckCircle, ChevronRight, ChevronLeft, MapPin, 
  Stethoscope, User, Mail, Phone, UploadCloud, FileText, X
} from 'lucide-react';
import type { BookingParams, ViewType } from '../App';

interface AppointmentViewProps {
  initialParams: BookingParams;
  onNavigate: (view: ViewType) => void;
}

// Lista Unificada de Especialidades e Exames para o Dropdown
const specialtiesList = [
  "Análises Clínicas", "Cardiologia", "Colonoscopia", "Dermatologia", 
  "Ecografia", "Eletrocardiograma", "Endoscopia", "Ginecologia", 
  "Mamografia", "Medicina Geral", "Medicina do Trabalho", "Neurologia", 
  "Oftalmologia", "Ortopedia", "Pediatria", "Psiquiatria", 
  "Raio-X", "Ressonância Magnética", "TAC"
];

const locationsList = [
  "São João da Madeira", "Porto", "Ovar", "Santa Maria da Feira", "Aveiro", "Vila Nova de Gaia"
];

const timeSlots = {
  morning: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"],
  afternoon: ["14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"],
  evening: ["18:00", "18:30", "19:00", "19:30"]
};

// Gera dias do calendário para exemplo
const generateCalendarDays = () => {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      date: d,
      dayNum: d.getDate(),
      dayName: d.toLocaleDateString('pt-PT', { weekday: 'short' }).replace('.', ''),
      fullDate: d.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long' })
    });
  }
  return days;
};

const AppointmentView: React.FC<AppointmentViewProps> = ({ initialParams, onNavigate }) => {
  const [step, setStep] = useState(1);
  // Usa specialty ou exam como valor inicial para o campo unificado
  const [formData, setFormData] = useState({
    specialty: initialParams.specialty || initialParams.exam || '',
    location: initialParams.location || 'São João da Madeira',
    doctor: initialParams.doctor || '',
    date: null as any,
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
    file: null as File | null
  });

  const calendarDays = generateCalendarDays();

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else if (step === 3) handleSubmit();
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    // Simulação de envio
    setTimeout(() => {
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Componente de Resumo Lateral
  const SummaryCard = () => (
    <div className="bg-white rounded-[16px] p-8 shadow-xl border border-gray-100 sticky top-28 h-fit animate-fade-in-up">
      <h3 className="text-xl font-bold font-poppins text-gray-900 mb-6 flex items-center gap-2">
        <FileText size={20} className="text-[#6C5CE7]" /> Resumo do Pedido
      </h3>
      
      <div className="space-y-6 relative">
        <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100"></div>
        
        <div className="relative pl-8">
          <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 bg-white ${formData.specialty ? 'border-[#6C5CE7] text-[#6C5CE7]' : 'border-gray-200 text-gray-200'}`}>
            <Stethoscope size={12} />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Serviço</p>
          <p className="font-semibold text-gray-800">{formData.specialty || "Por selecionar"}</p>
          {formData.location && <p className="text-sm text-gray-500 mt-1 flex items-center gap-1"><MapPin size={12} /> {formData.location}</p>}
        </div>

        {formData.doctor && (
          <div className="relative pl-8">
            <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 bg-white border-[#6C5CE7] text-[#6C5CE7]`}>
              <User size={12} />
            </div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Médico</p>
            <p className="font-semibold text-gray-800">{formData.doctor}</p>
          </div>
        )}

        <div className="relative pl-8">
          <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 bg-white ${formData.date ? 'border-[#6C5CE7] text-[#6C5CE7]' : 'border-gray-200 text-gray-200'}`}>
            <Calendar size={12} />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Data e Hora</p>
          <p className="font-semibold text-gray-800">
            {formData.date ? formData.date.fullDate : "Por selecionar"}
          </p>
          {formData.time && <p className="text-sm text-[#6C5CE7] font-bold mt-1 bg-purple-50 px-2 py-0.5 rounded-md w-fit">{formData.time}</p>}
        </div>

        <div className="relative pl-8">
          <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 bg-white ${formData.name ? 'border-[#6C5CE7] text-[#6C5CE7]' : 'border-gray-200 text-gray-200'}`}>
            <User size={12} />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Paciente</p>
          <p className="font-semibold text-gray-800">{formData.name || "Dados pendentes"}</p>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100">
         <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-500">Valor Estimado</span>
            <span className="font-bold text-gray-900">Sob Consulta</span>
         </div>
         <p className="text-[10px] text-gray-400 leading-tight">
           O valor final será confirmado após validação do seguro ou subsistema de saúde.
         </p>
      </div>
    </div>
  );

  // Passo 4: Sucesso
  if (step === 4) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20 px-6 animate-view-entry">
        <div className="bg-white rounded-[20px] p-12 max-w-2xl w-full text-center shadow-2xl">
          <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
            <CheckCircle size={48} strokeWidth={3} />
          </div>
          <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">Agendamento Confirmado!</h2>
          <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
            O seu pedido foi recebido com sucesso. Enviámos um email de confirmação para <b>{formData.email}</b> com todos os detalhes.
          </p>
          
          <div className="bg-gray-50 rounded-2xl p-6 mb-10 text-left border border-gray-100 inline-block w-full">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Data</p>
                <p className="font-semibold text-gray-800 text-lg">{formData.date?.fullDate}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Hora</p>
                <p className="font-semibold text-gray-800 text-lg">{formData.time}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Serviço</p>
                <p className="font-semibold text-gray-800 text-lg">{formData.specialty}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Local</p>
                <p className="font-semibold text-gray-800 text-lg">{formData.location}</p>
              </div>
              {formData.doctor && (
                <div className="col-span-2">
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Médico</p>
                  <p className="font-semibold text-gray-800 text-lg">{formData.doctor}</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onNavigate('home')}
              className="px-8 py-4 bg-gray-100 text-gray-700 font-bold rounded-2xl hover:bg-gray-200 transition-colors"
            >
              Voltar ao Início
            </button>
            <button 
              onClick={() => { setStep(1); setFormData({...formData, date: null, time: '', doctor: ''}); }}
              className="px-8 py-4 bg-[#00AEEF] text-white font-bold rounded-2xl hover:bg-[#0090c5] transition-colors shadow-lg shadow-blue-200"
            >
              Novo Agendamento
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10 lg:py-16 animate-view-entry">
      <div className="container mx-auto px-6 max-w-[1440px]">
        
        {/* Cabeçalho do Wizard */}
        <div className="text-center mb-12">
           <h1 className="text-4xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#C87A28] mb-6">Marcação Online</h1>
           {/* Barra de Progresso */}
           <div className="flex items-center justify-center max-w-2xl mx-auto">
              <div className={`flex flex-col items-center relative z-10 ${step >= 1 ? 'text-[#6C5CE7]' : 'text-gray-300'}`}>
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-2 transition-all duration-500 ${step >= 1 ? 'bg-[#6C5CE7] text-white shadow-lg shadow-purple-200' : 'bg-gray-200 text-gray-500'}`}>1</div>
                 <span className="text-xs font-bold uppercase tracking-wider">Serviço</span>
              </div>
              <div className={`flex-grow h-1 mx-4 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-[#6C5CE7]' : 'bg-gray-200'}`}></div>
              <div className={`flex flex-col items-center relative z-10 ${step >= 2 ? 'text-[#6C5CE7]' : 'text-gray-300'}`}>
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-2 transition-all duration-500 ${step >= 2 ? 'bg-[#6C5CE7] text-white shadow-lg shadow-purple-200' : 'bg-gray-200 text-gray-500'}`}>2</div>
                 <span className="text-xs font-bold uppercase tracking-wider">Data</span>
              </div>
              <div className={`flex-grow h-1 mx-4 rounded-full transition-all duration-500 ${step >= 3 ? 'bg-[#6C5CE7]' : 'bg-gray-200'}`}></div>
              <div className={`flex flex-col items-center relative z-10 ${step >= 3 ? 'text-[#6C5CE7]' : 'text-gray-300'}`}>
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-2 transition-all duration-500 ${step >= 3 ? 'bg-[#6C5CE7] text-white shadow-lg shadow-purple-200' : 'bg-gray-200 text-gray-500'}`}>3</div>
                 <span className="text-xs font-bold uppercase tracking-wider">Dados</span>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Coluna Principal (Conteúdo) */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[20px] p-8 md:p-12 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.05)] border border-gray-100 min-h-[500px] flex flex-col">
              
              {/* PASSO 1: SERVIÇO */}
              {step === 1 && (
                <div className="animate-fade-in space-y-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">O que pretende agendar?</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Especialidade / Exame</label>
                      <div className="relative">
                        <select 
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-lg rounded-2xl p-4 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] focus:border-transparent transition-all cursor-pointer font-medium"
                          value={formData.specialty}
                          onChange={(e) => updateField('specialty', e.target.value)}
                        >
                          <option value="">Selecione...</option>
                          {specialtiesList.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 rotate-90" size={20} />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Unidade CMP</label>
                      <div className="relative">
                        <select 
                          className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-lg rounded-2xl p-4 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] focus:border-transparent transition-all cursor-pointer font-medium"
                          value={formData.location}
                          onChange={(e) => updateField('location', e.target.value)}
                        >
                          {locationsList.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                        <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      </div>
                    </div>
                  </div>

                  {/* Seleção de Médico (Opcional/Pré-selecionado) */}
                  <div className="mt-8 pt-8 border-t border-gray-100">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4 block">Médico (Opcional)</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div 
                          onClick={() => updateField('doctor', '')}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${formData.doctor === '' ? 'border-[#6C5CE7] bg-purple-50' : 'border-gray-100 hover:border-gray-200'}`}
                      >
                          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">Q</div>
                          <span className="font-semibold text-gray-700">Qualquer Médico</span>
                      </div>
                      {/* Se houver um médico pré-selecionado que não é "Qualquer", mostra-o como opção */}
                      {initialParams.doctor && (
                         <div 
                            onClick={() => updateField('doctor', initialParams.doctor)}
                            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${formData.doctor === initialParams.doctor ? 'border-[#6C5CE7] bg-purple-50' : 'border-gray-100 hover:border-gray-200'}`}
                         >
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#6C5CE7] font-bold">Dr</div>
                            <span className="font-semibold text-gray-700">{initialParams.doctor}</span>
                         </div>
                      )}
                      
                      {!initialParams.doctor && (
                         <div 
                            onClick={() => updateField('doctor', 'Dr. Roberto Silva')}
                            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${formData.doctor === 'Dr. Roberto Silva' ? 'border-[#6C5CE7] bg-purple-50' : 'border-gray-100 hover:border-gray-200'}`}
                         >
                            <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100&h=100" alt="" className="w-10 h-10 rounded-full object-cover" />
                            <span className="font-semibold text-gray-700">Dr. Roberto Silva</span>
                         </div>
                      )}
                    </div>
                  </div>

                </div>
              )}

              {/* PASSO 2: DATA E HORA */}
              {step === 2 && (
                <div className="animate-fade-in space-y-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Quando prefere ser atendido?</h2>
                  
                  {/* Calendar Strip */}
                  <div className="relative">
                    <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar snap-x">
                      {calendarDays.map((day, idx) => (
                        <button
                          key={idx}
                          onClick={() => updateField('date', day)}
                          className={`snap-center shrink-0 w-20 h-24 rounded-2xl flex flex-col items-center justify-center border-2 transition-all duration-300 ${
                            formData.date?.fullDate === day.fullDate 
                              ? 'border-[#6C5CE7] bg-[#6C5CE7] text-white shadow-lg shadow-purple-200 transform scale-105' 
                              : 'border-gray-100 bg-white text-gray-600 hover:border-purple-200'
                          }`}
                        >
                          <span className="text-xs font-bold uppercase tracking-wide opacity-80 mb-1">{day.dayName}</span>
                          <span className="text-2xl font-black">{day.dayNum}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slots */}
                  {formData.date && (
                    <div className="animate-fade-in space-y-6 pt-4">
                      {Object.entries(timeSlots).map(([period, slots]) => (
                        <div key={period}>
                          <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 border-b border-gray-100 pb-2">
                            {period === 'morning' ? 'Manhã' : period === 'afternoon' ? 'Tarde' : 'Noite'}
                          </h4>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                            {slots.map(time => (
                              <button
                                key={time}
                                onClick={() => updateField('time', time)}
                                className={`py-2 rounded-xl text-sm font-bold transition-all ${
                                  formData.time === time
                                    ? 'bg-[#6C5CE7] text-white shadow-md'
                                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* PASSO 3: DADOS PESSOAIS */}
              {step === 3 && (
                <div className="animate-fade-in space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Os seus dados</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase">Nome Completo</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="text" 
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#6C5CE7] focus:bg-white transition-all font-medium"
                          placeholder="Ex: João Silva"
                          value={formData.name}
                          onChange={e => updateField('name', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="email" 
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#6C5CE7] focus:bg-white transition-all font-medium"
                          placeholder="email@exemplo.com"
                          value={formData.email}
                          onChange={e => updateField('email', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase">Telefone</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="tel" 
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#6C5CE7] focus:bg-white transition-all font-medium"
                          placeholder="+351 900 000 000"
                          value={formData.phone}
                          onChange={e => updateField('phone', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-bold text-gray-500 uppercase">Pedido Médico / Documentos (Opcional)</label>
                      <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer group">
                        <UploadCloud className="mx-auto text-gray-300 group-hover:text-[#6C5CE7] mb-2 transition-colors" size={32} />
                        <p className="text-sm text-gray-500 font-medium">Clique para carregar ou arraste o ficheiro</p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG ou PNG até 5MB</p>
                        <input type="file" className="hidden" onChange={e => updateField('file', e.target.files?.[0])} />
                      </div>
                      {formData.file && (
                        <div className="flex items-center gap-2 text-sm text-[#6C5CE7] font-bold mt-2 bg-purple-50 p-2 rounded-lg w-fit">
                          <CheckCircle size={14} /> {formData.file.name}
                          <button onClick={() => updateField('file', null)} className="ml-2 text-red-400 hover:text-red-500"><X size={14} /></button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Controles de Navegação */}
              <div className="mt-auto pt-10 flex justify-between items-center">
                {step > 1 ? (
                  <button 
                    onClick={handleBack}
                    className="flex items-center text-gray-500 font-bold hover:text-gray-900 transition-colors px-4 py-2"
                  >
                    <ChevronLeft size={20} className="mr-1" /> Voltar
                  </button>
                ) : <div></div>}
                
                <button 
                  onClick={handleNext}
                  disabled={(step === 1 && !formData.specialty) || (step === 2 && (!formData.date || !formData.time))}
                  className={`flex items-center px-10 py-4 rounded-2xl font-bold text-white shadow-xl transition-all ${
                    (step === 1 && !formData.specialty) || (step === 2 && (!formData.date || !formData.time))
                      ? 'bg-gray-300 cursor-not-allowed shadow-none' 
                      : 'bg-[#6C5CE7] hover:bg-[#5b4bc4] hover:shadow-purple-300 hover:-translate-y-1'
                  }`}
                >
                  {step === 3 ? "Confirmar Marcação" : "Continuar"}
                  {step < 3 && <ChevronRight size={20} className="ml-2" />}
                </button>
              </div>

            </div>
          </div>

          {/* Coluna Lateral (Resumo) */}
          <div className="lg:col-span-4">
            <SummaryCard />
          </div>

        </div>
      </div>
    </div>
  );
};

export default AppointmentView;
