
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ArrowRight, Tag, Sparkles, Search, Calendar, User, X, ChevronLeft, ChevronRight, Clock, Share2, Bookmark, CheckCircle, MapPin, ShieldCheck, Award, Activity, Phone } from 'lucide-react';
import type { ViewType } from '../App';
import { articles } from '../data/articles';
import medicos2 from '../assets/v1/logo_3d.png';

const heroStyles = `
  @keyframes heroBlurIn {
    from { opacity: 0; filter: blur(14px); transform: translateX(28px); }
    to   { opacity: 1; filter: blur(0);    transform: translateX(0); }
  }
  .nhbi-1 { animation: heroBlurIn .65s .05s ease forwards; opacity: 0; }
  .nhbi-2 { animation: heroBlurIn .65s .22s ease forwards; opacity: 0; }
  .nhbi-3 { animation: heroBlurIn .65s .40s ease forwards; opacity: 0; }
  .nhbi-4 { animation: heroBlurIn .65s .55s ease forwards; opacity: 0; }
`;

const CATEGORIES = ["Todas", "Atualidade", "Novidades", "Saúde", "Inovação"];

// Componente Interno de Carrossel Relacionado
const RelatedArticlesCarousel: React.FC<{ currentId: number, onSelect: (id: number) => void }> = ({ currentId, onSelect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerScreen, setItemsPerScreen] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filtra artigos, excluindo o atual
  const related = useMemo(() => {
    return articles.filter(a => a.id !== currentId).slice(0, 6); // Limita a 6 sugestões
  }, [currentId]);

  // Atualiza items por tela com resize
  useEffect(() => {
    const handleResize = () => {
      setItemsPerScreen(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    };
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Autoplay
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => {
        const maxIndex = related.length - itemsPerScreen;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, related.length, itemsPerScreen]);

  if (related.length === 0) return null;

  return (
    <div 
      className="mt-24 border-t border-gray-100 pt-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
       <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold font-poppins text-gray-900">Leia também</h3>
          <div className="flex gap-2">
             <button 
               onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
               className={`w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center transition-all ${currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#00AEEF] hover:text-white hover:border-[#00AEEF]'}`}
               disabled={currentIndex === 0}
             >
                <ChevronLeft size={20} />
             </button>
             <button 
               onClick={() => setCurrentIndex(prev => Math.min(related.length - itemsPerScreen, prev + 1))}
               className={`w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center transition-all ${currentIndex >= related.length - itemsPerScreen ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#00AEEF] hover:text-white hover:border-[#00AEEF]'}`}
               disabled={currentIndex >= related.length - itemsPerScreen}
             >
                <ChevronRight size={20} />
             </button>
          </div>
       </div>

       <div className="overflow-hidden relative" ref={containerRef}>
          <div 
             className="flex transition-transform duration-500 ease-in-out gap-6"
             style={{ transform: `translateX(-${currentIndex * (100 / itemsPerScreen + (24 / containerRef.current?.offsetWidth! * 100 || 0))}%)` }} 
             // Note: A simpler approximate transform for the grid
             // style={{ transform: `translateX(-${currentIndex * (100 / itemsPerScreen)}%)` }}
          >
             {related.map((art) => (
               <div 
                 key={art.id} 
                 className="shrink-0 cursor-pointer group"
                 style={{ width: `calc(${100 / itemsPerScreen}% - ${(24 * (itemsPerScreen - 1)) / itemsPerScreen}px)` }}
                 onClick={() => onSelect(art.id)}
               >
                  <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                     <img src={art.img} alt={art.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                     <div className="absolute top-3 left-3">
                        <span className="bg-white/90 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-widest text-gray-800">
                           {art.category}
                        </span>
                     </div>
                  </div>
                  <h4 className="font-bold text-gray-900 leading-snug group-hover:text-[#00AEEF] transition-colors line-clamp-2 mb-2">
                     {art.title}
                  </h4>
                  <p className="text-xs text-gray-500 line-clamp-2">{art.excerpt}</p>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
};

interface NewsViewProps {
  onNavigate: (view: ViewType) => void;
}

const NewsView: React.FC<NewsViewProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedArticleId, setSelectedArticleId] = useState<number | null>(null);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [subscribeName, setSubscribeName] = useState("");
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focar no input quando a pesquisa é aberta
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Scroll to top when opening an article
  useEffect(() => {
    if (selectedArticleId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedArticleId]);

  // Filtragem
  const filteredArticles = useMemo(() => {
    return articles.filter(art => {
      const matchSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          art.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = selectedCategory === "Todas" || art.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [searchTerm, selectedCategory]);

  const featuredArticle = !searchTerm && selectedCategory === "Todas" ? filteredArticles[0] : null;
  const gridArticles = featuredArticle ? filteredArticles.slice(1) : filteredArticles;

  // View: Artigo Completo
  if (selectedArticleId) {
    const article = articles.find(a => a.id === selectedArticleId);
    if (!article) return null;

    return (
      <div className="animate-view-entry bg-white min-h-screen pb-20">
        {/* Hero do Artigo */}
        <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
          <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute top-0 left-0 p-6 z-20">
             <button 
               onClick={() => setSelectedArticleId(null)}
               className="bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-gray-900 px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-all"
             >
               <ChevronLeft size={18} /> Voltar às Notícias
             </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 container mx-auto px-6 max-w-[1000px] pb-12 z-20 text-white">
             <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#00AEEF] px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest">{article.category}</span>
                <span className="flex items-center gap-1 text-sm font-bold opacity-90"><Calendar size={14} /> {article.date}</span>
                <span className="flex items-center gap-1 text-sm font-bold opacity-90"><Clock size={14} /> 5 min leitura</span>
             </div>
             <h1 className="text-3xl md:text-5xl lg:text-6xl font-black font-poppins leading-tight mb-6">{article.title}</h1>
             <div className="flex items-center justify-between border-t border-white/20 pt-6">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold"><User size={20} /></div>
                   <div className="flex flex-col">
                      <span className="text-xs text-gray-300 uppercase font-bold tracking-widest">Autor</span>
                      <span className="font-bold">{article.author}</span>
                   </div>
                </div>
                <div className="flex gap-2">
                   <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#00AEEF] flex items-center justify-center transition-all"><Share2 size={18} /></button>
                   <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#00AEEF] flex items-center justify-center transition-all"><Bookmark size={18} /></button>
                </div>
             </div>
          </div>
        </div>

        {/* Conteúdo do Artigo */}
        <div className="container mx-auto px-6 max-w-[900px] py-16">
           <p className="text-2xl font-bold text-gray-900 leading-relaxed mb-10 font-poppins border-l-4 border-[#00AEEF] pl-6">
             {article.excerpt}
           </p>

           <div className="prose prose-lg prose-blue max-w-none">
             {article.content ? article.content(onNavigate) : (
               <div className="space-y-6 text-gray-600">
                 <p>Conteúdo detalhado do artigo indisponível na pré-visualização.</p>
               </div>
             )}
           </div>

           {/* CTA Section */}
           <div className="mt-20 bg-gradient-to-br from-[#00AEEF] to-blue-600 rounded-[16px] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden text-center md:text-left">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                 <div className="space-y-4 max-w-lg">
                    <h3 className="text-2xl md:text-3xl font-black font-poppins">A sua saúde em primeiro lugar.</h3>
                    <p className="text-blue-100 text-lg">Tem dúvidas ou identificou-se com este artigo? A nossa equipa médica está disponível para o ajudar.</p>
                 </div>
                 <button 
                   onClick={() => onNavigate('appointment')}
                   className="bg-white text-[#00AEEF] px-8 py-4 rounded-xl font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-transform flex items-center gap-2 whitespace-nowrap"
                 >
                   Marcar Consulta <ArrowRight size={20} />
                 </button>
              </div>
           </div>

           {/* Related Articles Carousel */}
           <RelatedArticlesCarousel currentId={article.id} onSelect={setSelectedArticleId} />

        </div>
      </div>
    );
  }

  // View: Lista de Notícias (Padrão)
  return (
    <>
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
                  <Sparkles size={10} />
                </div>
                <span className="text-[#00AEEF] font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">Blog & Atualidades</span>
              </div>
              <div className="space-y-4 max-w-2xl">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold font-poppins leading-[1.2] tracking-tight">
                  <span className="text-gray-900">Notícias</span>
                  <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C4FF] via-[#20A8E0] to-[#E07A00]">da Praça</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Acompanhe o futuro da saúde, as novidades da CMP e artigos especializados dos nossos médicos.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 pt-2">
                <button className="bg-[#00AEEF] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-[#0090c5] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group text-base">
                  <span>Ver Artigos</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button onClick={() => { setShowSubscribeModal(true); setSubscribeSuccess(false); }} className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:border-[#00AEEF] hover:text-[#00AEEF] hover:shadow-md transition-all flex items-center justify-center gap-2 text-base">
                  <Phone size={16} /><span>Subscrever</span>
                </button>
              </div>
              <div className="flex items-center gap-6 pt-2 justify-center lg:justify-start">
                {[{ val: '50+', label: 'Artigos' }, { val: 'Semanal', label: 'Publicação' }, { val: 'Médicos', label: 'Autores' }].map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <div className="text-lg font-black font-poppins text-[#00AEEF]">{s.val}</div>
                    <div className="text-xs text-gray-500 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0 px-4 sm:px-0">
              <div className="relative z-10 w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[520px]">
                <img src={medicos2} alt="Notícias CMP" className="nhbi-1 w-full h-auto object-contain drop-shadow-2xl" />
                <div className="nhbi-2 absolute z-20 flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-2xl -top-4 -right-2 sm:-right-8 p-3 sm:p-4 max-w-[150px] sm:max-w-[170px]">
                  <div className="w-10 h-10 rounded-full border-[3px] border-[#00AEEF] flex items-center justify-center text-[#00AEEF] font-bold bg-blue-50 shrink-0 text-xs">50+</div>
                  <div>
                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">Publicados</p>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">Artigos CMP</p>
                  </div>
                </div>
                <div className="nhbi-3 -bottom-8 left-4 sm:-left-8 p-4 w-[180px] sm:w-[200px] absolute z-20 bg-white border border-gray-100 flex flex-col gap-1.5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span></span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Novo Artigo</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img src="https://i.pravatar.cc/100?img=47" alt="Dra. Carla" className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100" />
                    <div>
                      <p className="text-sm font-bold text-gray-900 leading-tight">Dra. Carla</p>
                      <p className="text-[9px] text-gray-500 font-medium">Cardiologia</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden"><div className="bg-[#00AEEF] h-full w-[65%] rounded-full"></div></div>
                </div>
                <div className="nhbi-4 absolute -bottom-5 -right-5 sm:-bottom-8 sm:-right-8 bg-white rounded-full p-3 sm:p-4 shadow-lg animate-spin-slow hidden sm:block">
                  <Activity className="text-[#00AEEF]" size={24} />
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#00AEEF]/20 to-purple-200/20 rounded-full blur-[80px] -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* BARRA DE FILTROS FLUTUANTE */}
      <div className="container mx-auto px-6 max-w-[1440px] relative z-30 -mt-20">
         <div className="bg-[#00AEEF] rounded-[16px] shadow-[0_30px_60px_-15px_rgba(0,174,239,0.3)] p-3 md:p-4 flex items-center gap-4 max-w-5xl mx-auto animate-view-entry min-h-[80px]">
            
            {!isSearchOpen ? (
              <>
                {/* Categorias - Ocupam todo o espaço disponível quando não há pesquisa */}
                <div className="flex-grow overflow-x-auto custom-scrollbar flex items-center gap-2 pb-1 md:pb-0">
                   {CATEGORIES.map((cat) => (
                     <button 
                       key={cat}
                       onClick={() => setSelectedCategory(cat)}
                       className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap uppercase tracking-wide flex items-center gap-2 shrink-0 ${
                         selectedCategory === cat
                           ? 'bg-white text-[#00AEEF] shadow-lg transform scale-[1.02]' 
                           : 'text-white/80 hover:text-white hover:bg-white/10'
                       }`}
                     >
                       {selectedCategory === cat && <div className="w-1.5 h-1.5 rounded-full bg-[#00AEEF]"></div>}
                       {cat}
                     </button>
                   ))}
                </div>

                {/* Separador e Lupa */}
                <div className="h-8 w-px bg-white/20 shrink-0 mx-2"></div>
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="w-12 h-12 bg-white/10 hover:bg-white text-white hover:text-[#00AEEF] rounded-2xl flex items-center justify-center transition-all shadow-sm shrink-0"
                  title="Pesquisar"
                >
                   <Search size={22} />
                </button>
              </>
            ) : (
              /* Modo Pesquisa Expandido */
              <div className="w-full flex items-center gap-4 animate-fade-in px-2">
                 <Search size={24} className="text-white/70 shrink-0" />
                 <input 
                    ref={searchInputRef}
                    type="text" 
                    placeholder="Pesquisar artigos..."
                    className="flex-grow bg-transparent border-none outline-none text-white placeholder-white/50 text-xl font-bold font-poppins h-full py-2"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
                 <button 
                   onClick={() => { setIsSearchOpen(false); setSearchTerm(''); }}
                   className="w-10 h-10 bg-white/10 hover:bg-red-500 hover:text-white text-white rounded-full flex items-center justify-center transition-all shrink-0"
                  >
                    <X size={20} />
                 </button>
              </div>
            )}

         </div>
      </div>

      <div className="container mx-auto px-6 max-w-[1440px] py-20">
        
        {/* LAYOUT PRINCIPAL */}
        {filteredArticles.length > 0 ? (
          <div className="space-y-12">
            
            {/* 1. ARTIGO DESTAQUE */}
            {featuredArticle && (
               <div className="ob group relative w-full bg-white rounded-[20px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col lg:flex-row min-h-[500px] cursor-pointer" onClick={() => setSelectedArticleId(featuredArticle.id)}>
                  <div className="lg:w-7/12 relative overflow-hidden h-[300px] lg:h-auto">
                     <div className="absolute top-6 left-6 z-20">
                        <span className="bg-[#00AEEF] text-white px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest shadow-lg border border-white/20">
                           Destaque Principal
                        </span>
                     </div>
                     <img 
                        src={featuredArticle.img} 
                        alt={featuredArticle.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/10"></div>
                  </div>
                  
                  <div className="lg:w-5/12 p-8 lg:p-14 flex flex-col justify-center relative bg-white">
                     <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                        <span className="flex items-center gap-1.5 text-[#00AEEF] bg-blue-50 px-2 py-1 rounded-md">
                           <Tag size={12} /> {featuredArticle.category}
                        </span>
                        <span className="flex items-center gap-1.5">
                           <Calendar size={12} /> {featuredArticle.date}
                        </span>
                     </div>
                     
                     <h2 className="text-3xl lg:text-4xl font-black font-poppins text-gray-900 mb-6 leading-tight group-hover:text-[#00AEEF] transition-colors">
                        {featuredArticle.title}
                     </h2>
                     
                     <p className="text-gray-500 text-lg leading-relaxed mb-8 border-l-4 border-gray-100 pl-4">
                        {featuredArticle.excerpt}
                     </p>
                     
                     <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
                        <div className="flex items-center gap-2">
                           <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                              <User size={14} />
                           </div>
                           <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">{featuredArticle.author}</span>
                        </div>
                        <span className="w-10 h-10 rounded-full bg-[#00AEEF] text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-blue-200">
                           <ArrowRight size={20} />
                        </span>
                     </div>
                  </div>
               </div>
            )}

            {/* 2. GRELHA DE ARTIGOS SECUNDÁRIOS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gridArticles.map((art, idx) => (
                <article
                  key={art.id}
                  onClick={() => setSelectedArticleId(art.id)}
                  className="ob flex flex-col bg-white rounded-[16px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer hover:-translate-y-1 h-full"
                  data-delay={idx * 100}
                >
                  <div className="h-56 overflow-hidden relative">
                    <img src={art.img} alt={art.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border shadow-sm backdrop-blur-md ${
                        art.category === 'Inovação' ? 'bg-purple-100 text-purple-600 border-purple-200' :
                        art.category === 'Saúde' ? 'bg-green-100 text-green-600 border-green-200' :
                        art.category === 'Atualidade' ? 'bg-blue-100 text-blue-600 border-blue-200' :
                        'bg-yellow-100 text-yellow-700 border-yellow-200'
                      }`}>
                         {art.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 mb-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                       <span className="flex items-center gap-1"><Calendar size={12}/> {art.date}</span>
                       <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                       <span>{art.author}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold font-poppins text-gray-900 mb-3 leading-snug group-hover:text-[#00AEEF] transition-colors line-clamp-2">
                      {art.title}
                    </h3>
                    
                    <p className="text-sm text-gray-500 leading-relaxed mb-6 line-clamp-3">
                       {art.excerpt}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-gray-50 flex justify-end">
                      <span className="text-[#00AEEF] text-xs font-black uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
                        Ler Mais <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[20px] border-2 border-dashed border-gray-200 animate-fade-in">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300"><Search size={40}/></div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Sem notícias encontradas</h3>
            <p className="text-lg text-gray-500">Não encontramos artigos em "{selectedCategory}" com o termo "{searchTerm}".</p>
            <button 
               onClick={() => {setSearchTerm(''); setSelectedCategory('Todas'); setIsSearchOpen(false);}}
               className="mt-6 text-[#00AEEF] font-bold hover:underline"
            >
               Limpar Filtros
            </button>
          </div>
        )}
      </div>

    </div>

    {/* Modal Newsletter */}
    {showSubscribeModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowSubscribeModal(false)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0" />
          <div className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Topo gradiente */}
            <div className="h-2 w-full bg-gradient-to-r from-[#00C4FF] via-[#20A8E0] to-[#E07A00]" />
            <div className="p-8">
              <button onClick={() => setShowSubscribeModal(false)} className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
              {subscribeSuccess ? (
                <div className="flex flex-col items-center text-center gap-4 py-6">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle size={36} className="text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold font-poppins text-gray-900">Subscrição confirmada!</h3>
                  <p className="text-gray-500 text-sm">Obrigado, <span className="font-semibold text-gray-700">{subscribeName}</span>. Vais receber as novidades da Praça no teu email.</p>
                  <button onClick={() => setShowSubscribeModal(false)} className="mt-2 bg-[#00AEEF] text-white px-8 py-3 rounded-2xl font-bold hover:bg-[#0090c5] transition-colors">
                    Fechar
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#00AEEF]/10 flex items-center justify-center">
                      <Sparkles size={18} className="text-[#00AEEF]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#00AEEF] uppercase tracking-widest">Newsletter</p>
                      <h3 className="text-xl font-bold font-poppins text-gray-900 leading-tight">Notícias da Praça</h3>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                    Recebe semanalmente os melhores artigos de saúde, novidades da CMP e dicas dos nossos médicos.
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1 block">Nome</label>
                      <input
                        type="text"
                        value={subscribeName}
                        onChange={e => setSubscribeName(e.target.value)}
                        placeholder="O teu nome"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1 block">Email</label>
                      <input
                        type="email"
                        value={subscribeEmail}
                        onChange={e => setSubscribeEmail(e.target.value)}
                        placeholder="o.teu@email.com"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 transition-all"
                      />
                    </div>
                    <button
                      onClick={() => { if (subscribeName && subscribeEmail) setSubscribeSuccess(true); }}
                      className="w-full bg-gradient-to-r from-[#00AEEF] to-[#0090c5] text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:-translate-y-0.5 hover:shadow-blue-300 transition-all flex items-center justify-center gap-2 mt-2"
                    >
                      <span>Subscrever Newsletter</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                  <p className="text-[11px] text-gray-400 text-center mt-4">Sem spam. Podes cancelar a qualquer momento.</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NewsView;
