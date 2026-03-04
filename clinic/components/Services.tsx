
import React, { useEffect, useRef } from 'react';
import { Microscope, Briefcase, Clipboard, HeartPulse, ChevronRight } from 'lucide-react';

const services = [
  {
    title: "Análises Clínicas",
    icon: <Microscope className="text-white" size={32} />,
    desc: "Exames de rotina e alta complexidade com tecnologia de ponta para o seu diagnóstico.",
    color: "bg-blue-500"
  },
  {
    title: "Medicina do Trabalho",
    icon: <Briefcase className="text-white" size={32} />,
    desc: "Saúde e bem-estar para a sua equipa, com gestão de exames periódicos e segurança.",
    color: "bg-cyan-500"
  },
  {
    title: "Exames de Imagem",
    icon: <Clipboard className="text-white" size={32} />,
    desc: "Vasta gama de exames de diagnóstico e imagiologia especializada.",
    color: "bg-[#00AEEF]"
  },
  {
    title: "Consultas",
    icon: <HeartPulse className="text-white" size={32} />,
    desc: "Especialistas qualificados em diversas áreas para o seu cuidado integral.",
    color: "bg-sky-500"
  }
];

const Services: React.FC<{ limit?: number; onMore?: () => void }> = ({ limit, onMore }) => {
  const displayServices = limit ? services.slice(0, limit) : services;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('opacity-0', 'translate-y-12');
          entry.target.classList.add('opacity-100', 'translate-y-0');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '50px' });

    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll('.service-card');
      cards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, [displayServices]);

  return (
    <section id="servicos" className="py-24 bg-[#F9FAFB]">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="ob text-center mb-16 space-y-4">
          <span className="text-[#00AEEF] font-bold tracking-widest uppercase text-sm">Os Nossos Serviços</span>
          <h2 className="text-4xl md:text-5xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#C87A28]">Cuidados de Saúde Completos</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Nas Clínicas CMP, oferecemos uma estrutura moderna para atender a todas as suas necessidades médicas.
          </p>
        </div>

        <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayServices.map((item, idx) => (
            <div 
              key={idx} 
              className="service-card opacity-0 translate-y-12 bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-4 transition-all duration-700 ease-out group cursor-pointer flex flex-col items-center text-center"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className={`${item.color} p-6 rounded-2xl mb-8 group-hover:rotate-12 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-poppins">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-8 flex-grow">
                {item.desc}
              </p>
              <div className="flex items-center text-[#00AEEF] font-bold group-hover:translate-x-2 transition-transform">
                <span>Saber Mais</span>
                <ChevronRight size={18} className="ml-1" />
              </div>
            </div>
          ))}
        </div>

        {onMore && (
          <div className="text-center mt-12">
            <button onClick={onMore} className="bg-white text-[#00AEEF] border-2 border-[#00AEEF] px-8 py-3 rounded-full font-bold hover:bg-[#00AEEF] hover:text-white transition-all">
              Ver Todas as Especialidades
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
