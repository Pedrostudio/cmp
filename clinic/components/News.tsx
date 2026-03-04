
import React from 'react';
import { ArrowRight, Calendar as CalendarIcon, Clock, ArrowUpRight } from 'lucide-react';
import { articles } from '../data/articles';

const News: React.FC<{ onMore?: () => void }> = ({ onMore }) => {
  // Fetch latest 3 articles
  const featured = articles[0];
  const secondary = articles.slice(1, 3);

  return (
    <section id="noticias" className="py-24 bg-[#F9FAFB]">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="ob flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <span className="text-[#00AEEF] font-black tracking-widest uppercase text-xs">Atualidades & Saúde</span>
            <h2 className="text-4xl md:text-5xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#C87A28] leading-none">O que acontece na CMP</h2>
          </div>
          <button 
            onClick={onMore}
            className="flex items-center space-x-3 bg-white border border-gray-200 px-6 py-3 rounded-2xl text-gray-900 font-bold hover:bg-[#00AEEF] hover:text-white hover:border-[#00AEEF] transition-all group"
          >
            <span>Ver Todas as Notícias</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Notícia de Destaque (Esquerda) */}
          <div className="ob lg:col-span-7 bg-white rounded-[20px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col group h-full cursor-pointer hover:-translate-y-1 transition-transform duration-300" onClick={onMore}>
            <div className="h-[450px] overflow-hidden relative bg-gray-100">
              <img 
                src={featured.img} 
                alt={featured.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" 
              />
              <div className="absolute top-8 left-8 bg-[#00AEEF] text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                Destaque
              </div>
            </div>
            <div className="p-10 lg:p-14 flex flex-col flex-grow">
              <div className="flex items-center space-x-6 text-gray-400 text-sm font-bold uppercase tracking-wider mb-6">
                 <span className="flex items-center space-x-2">
                   <CalendarIcon size={14} />
                   <span>{featured.date}</span>
                 </span>
                 <span className="flex items-center space-x-2 text-[#00AEEF]">
                   <TagIcon size={14} />
                   <span>{featured.category}</span>
                 </span>
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-poppins leading-tight group-hover:text-[#00AEEF] transition-colors">
                {featured.title}
              </h3>
              <p className="text-gray-500 leading-relaxed mb-10 text-lg line-clamp-3">
                {featured.excerpt}
              </p>
              <button className="text-[#00AEEF] font-black inline-flex items-center group-hover:translate-x-3 transition-transform mt-auto text-lg uppercase tracking-tighter">
                Continuar lendo <ArrowRight size={22} className="ml-3" strokeWidth={3} />
              </button>
            </div>
          </div>

          {/* Notícias Secundárias (Direita) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {secondary.map((article, idx) => (
              <div
                key={article.id}
                onClick={onMore}
                className="ob bg-white rounded-[20px] overflow-hidden shadow-lg group relative h-[320px] cursor-pointer"
                data-delay={idx * 120}
              >
                <img 
                  src={article.img} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                
                {/* Overlay Content */}
                <div className="absolute top-8 right-8 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 group-hover:bg-[#00AEEF] group-hover:border-[#00AEEF] transition-colors">
                   <ArrowUpRight size={20} />
                </div>

                <div className="absolute bottom-10 left-10 right-10">
                  <span className={`text-xs font-black uppercase tracking-[0.2em] mb-3 block ${
                    article.category === 'Inovação' ? 'text-purple-300' : 'text-cyan-400'
                  }`}>
                    {article.category}
                  </span>
                  <h4 className="text-white text-2xl font-bold font-poppins leading-tight group-hover:text-[#00AEEF] transition-colors">
                    {article.title}
                  </h4>
                  <div className="mt-4 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                     <span className="text-white/80 text-xs font-bold uppercase">{article.date}</span>
                     <span className="w-1 h-1 bg-white/50 rounded-full"></span>
                     <span className="text-white/80 text-xs font-bold uppercase">{article.author}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Pequeno helper para o ícone de Tag
const TagIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
    <line x1="7" y1="7" x2="7.01" y2="7"></line>
  </svg>
);

export default News;
