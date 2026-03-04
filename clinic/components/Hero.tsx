
import React, { useState, useEffect } from 'react';
import { Star, ArrowRight, Play, Activity, ChevronLeft, ChevronRight } from 'lucide-react';
import medicos2 from '../assets/brand/medicos2.png';
import lab2 from '../assets/v1/lab2.png';
import shst from '../assets/brand/shst.png';
import exames from '../assets/v1/exames.png';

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

const slides = [
  {
    id: 1,
    badge: "Laboratório Central",
    title: "Análises Clínicas",
    subtitle: "Com Precisão",
    desc: "Realize as suas colheitas com todo o conforto e confiança. Resultados disponíveis digitalmente na App ou por Email em tempo recorde.",
    image: lab2,
    imgAlt: "Microscópio em Laboratório",
    noBox: true,
    stats: {
      val: "24h",
      label: "Resultados Rápidos"
    },
    floating: {
      name: "Dra. Sofia",
      role: "Patologia Clínica",
      status: "Laboratório",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200"
    }
  },
  {
    id: 2,
    badge: "Diagnóstico Avançado",
    title: "Exames Médicos",
    subtitle: "Tecnologia de Ponta",
    desc: "Ecografias, Cardiologia, Raio-X e muito mais. Equipamentos modernos para um diagnóstico seguro, rápido e detalhado.",
    image: exames,
    imgAlt: "Médicos Praça Saúde",
    noBox: true,
    stats: {
      val: "50+",
      label: "Tipos de Exames"
    },
    floating: {
      name: "Téc. Joana",
      role: "Radiologia",
      status: "Em Exame",
      img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200"
    }
  },
  {
    id: 3,
    badge: "Saúde Corporativa",
    title: "Medicina do Trabalho",
    subtitle: "Para a Sua Empresa",
    desc: "Gestão integrada da saúde ocupacional dos seus colaboradores. Exames de admissão, periódicos e ocasionais com rapidez e eficiência.",
    image: shst,
    imgAlt: "Consulta Medicina do Trabalho",
    noBox: true,
    stats: {
      val: "500+",
      label: "Empresas Parceiras"
    },
    floating: {
      name: "Dr. Manuel",
      role: "Med. Trabalho",
      status: "Disponível",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200"
    }
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); 
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative overflow-hidden" style={{background: 'radial-gradient(ellipse at 10% 0%, rgba(0,174,239,0.22) 0%, transparent 50%), radial-gradient(ellipse at 90% 0%, rgba(200,122,40,0.14) 0%, transparent 45%), radial-gradient(ellipse at 50% 100%, rgba(0,120,200,0.12) 0%, transparent 55%), #daeef8'}}>
      <style>{heroStyles}</style>
      <div className="relative pt-12 pb-28 lg:pt-16 lg:pb-52 min-h-[auto] lg:min-h-[800px] flex items-center">

        {/* Background Shapes (Fundo) */}
        <div className="absolute top-0 right-0 w-[50vh] h-[50vh] lg:w-[800px] lg:h-[800px] bg-[#00AEEF]/20 rounded-full blur-[90px] lg:blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[40vh] h-[40vh] lg:w-[600px] lg:h-[600px] bg-[#C87A28]/10 rounded-full blur-[70px] lg:blur-[90px] -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 w-[30vh] h-[30vh] lg:w-[400px] lg:h-[400px] bg-[#00AEEF]/8 rounded-full blur-[60px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative z-10 w-full flex items-center">
          
          {/* Seta Esquerda (Desktop) */}
          <button 
            onClick={prevSlide}
            className="hidden lg:flex absolute -left-16 top-1/2 -translate-y-1/2 z-40 w-12 h-12 bg-white/50 hover:bg-white backdrop-blur-md rounded-full items-center justify-center text-gray-600 hover:text-[#00AEEF] transition-all shadow-sm hover:shadow-lg group"
          >
            <ChevronLeft size={24} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {slides.map((slide, index) => (
            <div 
              key={slide.id}
              className={`flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16 w-full transition-all duration-700 ease-out ${
                index === currentSlide 
                  ? 'opacity-100 translate-x-0 relative' 
                  : 'opacity-0 translate-x-8 absolute inset-0 pointer-events-none'
              }`}
            >
              
              {/* Lado Esquerdo: Texto */}
              <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-8 z-20">
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-blue-100 shadow-sm animate-fade-in">
                  <div className="w-5 h-5 rounded-full bg-[#00AEEF] flex items-center justify-center text-white shrink-0">
                    <Star size={10} fill="currentColor" />
                  </div>
                  <span className="text-[#00AEEF] font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">{slide.badge}</span>
                </div>

                {/* Título Principal */}
                <div className="space-y-4 max-w-2xl">
                  <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#C87A28] leading-[1.15] tracking-tight">
                    {slide.title} <br className="hidden md:block" />
                    <span className="block mt-1">
                      {slide.subtitle}
                    </span>
                  </h1>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                    {slide.desc}
                  </p>
                </div>

                {/* Botões de Ação */}
                <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                  <button className="bg-[#00AEEF] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-[#0090c5] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base">
                    <span>Saber Mais</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:border-[#00AEEF] hover:text-[#00AEEF] hover:shadow-md transition-all flex items-center justify-center gap-3 group text-base">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[#00AEEF] group-hover:scale-110 transition-transform">
                      <Play size={10} fill="currentColor" />
                    </div>
                    <span>Como funciona</span>
                  </button>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-4 pt-2 justify-center lg:justify-start">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-[3px] border-[#E6F6FC] overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-[3px] border-[#E6F6FC] bg-gray-900 text-white flex items-center justify-center text-[10px] font-bold">+5k</div>
                  </div>
                  <p className="text-sm font-medium text-gray-500 text-left">
                    <span className="font-bold text-gray-900 block sm:inline">Clientes satisfeitos</span> este mês.
                  </p>
                </div>
              </div>

              {/* Lado Direito: Imagem e Cartões Flutuantes */}
              <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0 px-4 sm:px-0">
                <div key={currentSlide} className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">

                  {/* Container da Imagem Principal */}
                  {(slide as any).noBox ? (
                    <img
                      src={slide.image}
                      alt={slide.imgAlt}
                      className="hbi-1 w-full h-auto object-contain drop-shadow-2xl"
                    />
                  ) : (
                    <div className="hbi-1 relative rounded-[16px] sm:rounded-[20px] overflow-hidden border-[6px] sm:border-8 border-white shadow-[0_30px_60px_-15px_rgba(0,174,239,0.3)] bg-white aspect-[4/3]">
                      <img
                        src={slide.image}
                        alt={slide.imgAlt}
                        className="w-full h-full object-cover object-center transform scale-100 hover:scale-105 transition-transform duration-1000"
                      />
                    </div>
                  )}

                  {/* Cartão Superior-Direito (Estatística) */}
                  <div className="hbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-6 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[140px] sm:max-w-[170px]">
                    <div className="w-10 h-10 rounded-full border-[3px] border-[#00AEEF] flex items-center justify-center text-[#00AEEF] font-bold bg-blue-50 shrink-0 text-xs">
                      {slide.stats.val}
                    </div>
                    <div>
                      <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Métrica</p>
                      <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">{slide.stats.label}</p>
                    </div>
                  </div>

                  {/* Cartão Inferior-Esquerdo (Perfil) */}
                  <div className="hbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{slide.floating.status}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src={slide.floating.img} alt={slide.floating.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100" />
                      <div>
                        <p className="text-sm font-bold text-gray-900 leading-tight">{slide.floating.name}</p>
                        <p className="text-[9px] text-gray-500 font-medium">{slide.floating.role}</p>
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
                
                {/* Blur Backdrop atrás da imagem */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10"></div>
              </div>

            </div>
          ))}

          {/* Seta Direita (Desktop) */}
          <button 
            onClick={nextSlide}
            className="hidden lg:flex absolute -right-16 top-1/2 -translate-y-1/2 z-40 w-12 h-12 bg-white/50 hover:bg-white backdrop-blur-md rounded-full items-center justify-center text-gray-600 hover:text-[#00AEEF] transition-all shadow-sm hover:shadow-lg group"
          >
            <ChevronRight size={24} className="group-hover:translate-x-0.5 transition-transform" />
          </button>


        </div>
      </div>
    </section>
  );
};

export default Hero;
