
import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Heart, ChevronLeft } from 'lucide-react';
import type { ViewType } from '../App';

interface LoginViewProps {
  onNavigate: (view: ViewType) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onNavigate }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de login
    console.log('Login attempt:', formData);
  };

  return (
    <div className="flex min-h-screen w-full flex-row bg-white lg:overflow-hidden">
      
      {/* LEFT SIDE - Desktop Only (Brand & Visual) */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden lg:flex xl:w-7/12 animate-fade-in bg-gray-900">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 h-full w-full bg-cover bg-center transition-transform duration-[10s] ease-out hover:scale-105" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC44Ml1VCLXo01GN9vwM4z7N8WLJstiWxhgcCg3t2jrVCvGgcTeEGDFDu0QQ76d8L88VvTiVjZ1b7gRSY2RG1djx8RZDKRiAtdH0_SQzl0NqV78kBwJO7c3hW8bA9NVtQ0tzxC0afpY1nj6NvWz0sRe6Z-8NHkazGIbFN1IeSkizQ4l8acCW_TS0J5-ZK4Dn-vLQrfCLtBDz4OLIE2pe-tgWsZ76pcTKDsJNFiETSKo8SKMQKAa7IUJOYWS3SXarI7JYRzLc0meSlcV')" }}
        ></div>
        
        {/* Gradients */}
        <div className="absolute inset-0 z-10 bg-gradient-to-br from-[#00AEEF]/90 to-[#00AEEF]/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#00AEEF]/90 via-transparent to-transparent"></div>

        {/* Decorative Shapes */}
        <div className="absolute inset-0 z-20 opacity-20 pointer-events-none">
          <svg className="absolute -right-20 top-0 h-[800px] w-[800px] fill-white" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
            <path d="M943.5 352.5C905.5 212.5 730.5 152.5 607.5 186.5C484.5 220.5 413.5 348.5 311.5 407.5C209.5 466.5 76.5 456.5 32.5 565.5C-11.5 674.5 33.5 902.5 160.5 948.5C287.5 994.5 496.5 858.5 623.5 824.5C750.5 790.5 795.5 858.5 893.5 801.5C991.5 744.5 981.5 492.5 943.5 352.5Z"></path>
          </svg>
        </div>

        {/* Content on Left Panel */}
        <div className="relative z-30 flex h-full flex-col justify-between p-12 lg:p-16 text-white">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group outline-none w-fit"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md shadow-lg group-hover:bg-white/30 transition-all">
               <Heart className="text-white fill-white" size={24} />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl font-bold tracking-tight font-poppins uppercase">Clínicas CMP</span>
              <span className="text-[9px] font-bold uppercase tracking-widest opacity-80">Centro Médico da Praça</span>
            </div>
          </button>

          <div className="max-w-xl space-y-6">
            <h2 className="text-5xl xl:text-6xl font-light leading-none tracking-tight font-poppins animate-fade-in-up">
              A sua saúde, <br/>
              <span className="font-bold text-cyan-100">mais perto de si.</span>
            </h2>
            <p className="text-xl font-medium text-blue-50/80 leading-relaxed max-w-md">
              Aceda aos seus exames, marcações e histórico clínico de forma segura, simples e totalmente digital.
            </p>
          </div>

          <div className="flex gap-8 text-sm font-bold text-blue-100/60 uppercase tracking-widest">
            <a className="hover:text-white transition-colors" href="#">Privacidade</a>
            <a className="hover:text-white transition-colors" href="#">Termos</a>
            <a className="hover:text-white transition-colors" href="#">Apoio</a>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Form (Responsive) */}
      <div className="flex w-full flex-col bg-white lg:w-1/2 xl:w-5/12 overflow-y-auto custom-scrollbar animate-view-entry relative">
        <div className="mx-auto flex min-h-screen lg:min-h-full w-full max-w-[550px] flex-col justify-center px-6 py-10 sm:px-12">
          
          {/* Mobile Only Header */}
          <div className="lg:hidden flex justify-between items-center mb-10">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#00AEEF] rounded-lg flex items-center justify-center text-white shadow-md">
                   <Heart size={16} fill="currentColor" />
                </div>
                <span className="font-bold text-gray-900 font-poppins uppercase tracking-tight">CMP</span>
             </div>
             <button 
                onClick={() => onNavigate('home')}
                className="text-xs font-bold text-gray-400 hover:text-[#00AEEF] transition-colors flex items-center gap-1"
             >
                <ChevronLeft size={14} /> Voltar
             </button>
          </div>

          {/* Desktop Back Button */}
          <button 
            onClick={() => onNavigate('home')}
            className="hidden lg:flex mb-10 items-center gap-2 text-gray-400 hover:text-[#00AEEF] font-bold text-sm transition-colors group w-fit"
          >
            <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            Voltar ao site
          </button>

          {/* Header Text */}
          <div className="mb-10 lg:mb-12">
            <h1 className="mb-3 text-3xl md:text-4xl font-bold font-poppins text-gray-900 tracking-tight">Portal do Utente</h1>
            <p className="text-sm md:text-base text-gray-500 font-medium leading-relaxed">
              Bem-vindo de volta. Inicie sessão para gerir a sua saúde.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-xs md:text-sm font-bold text-gray-700 uppercase tracking-wide" htmlFor="email">
                Email ou Nº Utente
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                  <User size={20} />
                </div>
                <input 
                  className="w-full rounded-2xl border border-gray-100 bg-gray-50 py-4 pl-12 pr-4 text-gray-900 font-medium placeholder:text-gray-300 focus:border-[#00AEEF] focus:bg-white focus:ring-4 focus:ring-[#00AEEF]/5 transition-all outline-none" 
                  id="email" 
                  placeholder="exemplo@email.com" 
                  required 
                  type="text"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs md:text-sm font-bold text-gray-700 uppercase tracking-wide" htmlFor="password">
                  Palavra-passe
                </label>
                <a className="text-xs font-bold text-[#00AEEF] hover:underline" href="#">
                  Recuperar senha
                </a>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                  <Lock size={20} />
                </div>
                <input 
                  className="w-full rounded-2xl border border-gray-100 bg-gray-50 py-4 pl-12 pr-12 text-gray-900 font-medium placeholder:text-gray-300 focus:border-[#00AEEF] focus:bg-white focus:ring-4 focus:ring-[#00AEEF]/5 transition-all outline-none" 
                  id="password" 
                  placeholder="••••••••" 
                  required 
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button 
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-300 hover:text-gray-500 transition-colors" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              className="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-gray-900 py-4 text-sm md:text-base font-black text-white shadow-xl transition-all hover:bg-[#00AEEF] hover:-translate-y-1 active:scale-95 uppercase tracking-widest" 
              type="submit"
            >
              <span>Entrar</span>
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8 lg:my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Novo por aqui?</span>
            </div>
          </div>

          {/* Register Link */}
          <div className="text-center">
            <p className="text-gray-500 font-medium text-sm md:text-base">
              Ainda não tem conta? 
              <a className="ml-2 font-black text-[#00AEEF] hover:underline uppercase tracking-tighter" href="#">
                Registe-se agora
              </a>
            </p>
          </div>

          {/* Security Badge */}
          <div className="mt-12 lg:mt-16 flex items-center justify-center gap-3 text-xs text-gray-400 bg-gray-50 py-4 rounded-2xl border border-gray-100">
            <ShieldCheck size={16} className="text-green-500 shrink-0" />
            <span className="font-medium tracking-tight">Ambiente Seguro: Dados encriptados.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
