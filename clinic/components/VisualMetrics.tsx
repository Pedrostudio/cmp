
import React from 'react';
import { CheckCircle, ThumbsUp } from 'lucide-react';

const VisualMetrics: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="ob text-center mb-20 space-y-4">
          <span className="text-[#00AEEF] font-black tracking-widest uppercase text-xs">Métricas de Excelência</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#C87A28] leading-none">Resultados que cuidam de si</h2>
        </div>

        {/* Grid Assimétrico Estilo Masonry (2 Linhas, 2 Grandes + 2 Médios) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto lg:h-[700px]">
          
          {/* Card 1: Grande (Equipe Cirúrgica) */}
          <div className="ob md:col-span-8 rounded-[20px] overflow-hidden shadow-2xl relative group h-[300px] md:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200&h=800" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s] grayscale-[0.2] group-hover:grayscale-0" 
              alt="Bloco Operatório" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#003d5b]/90 via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10 right-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-[#00AEEF] rounded-xl flex items-center justify-center">
                   <CheckCircle className="text-white" size={24} />
                </div>
                <span className="text-white font-black uppercase tracking-widest text-xs">Segurança Máxima</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white font-poppins">Tecnologia Médica Avançada</h3>
              <p className="text-blue-100/80 mt-2 max-w-md">Equipamentos de última geração em São João da Madeira.</p>
            </div>
          </div>

          {/* Card 2: Médio (Estatística 96%) */}
          <div className="ob md:col-span-4 cta-gradient rounded-[20px] p-10 flex flex-col justify-center text-white shadow-2xl relative overflow-hidden group" data-delay="100">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full group-hover:scale-125 transition-transform duration-700"></div>
            <div className="relative z-10">
              <ThumbsUp className="mb-6 opacity-40" size={48} />
              <p className="text-7xl font-black mb-4 font-poppins tracking-tighter">96%</p>
              <h4 className="text-xl font-bold mb-2">Recomendação</h4>
              <p className="text-blue-50/80 text-sm leading-relaxed">Dos nossos pacientes recomendam os serviços das Clínicas CMP aos seus familiares e amigos.</p>
            </div>
          </div>

          {/* Card 3: Médio (Estatística 85%) */}
          <div className="ob md:col-span-4 bg-[#06B6D4] rounded-[20px] p-10 flex flex-col justify-center text-white shadow-2xl relative overflow-hidden group" data-delay="0">
             <div className="absolute -left-10 -top-10 w-48 h-48 bg-white/10 rounded-full group-hover:scale-125 transition-transform duration-700"></div>
             <div className="relative z-10">
               <p className="text-7xl font-black mb-4 font-poppins tracking-tighter">85%</p>
               <h4 className="text-xl font-bold mb-2">Redução de Espera</h4>
               <p className="text-cyan-50/80 text-sm leading-relaxed">Otimização de processos para que o seu tempo seja respeitado em cada consulta.</p>
             </div>
          </div>

          {/* Card 4: Grande (Consulta Médica) */}
          <div className="ob md:col-span-8 rounded-[20px] overflow-hidden shadow-2xl relative group h-[300px] md:h-auto" data-delay="100">
            <img 
              src="https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=1200&h=800" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]" 
              alt="Consulta Próxima" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#003d5b]/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10 right-10">
               <h3 className="text-3xl md:text-4xl font-bold text-white font-poppins">Medicina de Proximidade</h3>
               <p className="text-blue-100/80 mt-2">Um ambiente acolhedor desenhado para o seu conforto.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VisualMetrics;
