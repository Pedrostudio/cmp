
import React from 'react';
import { Award, Calendar, CheckCircle, ArrowRight, MapPin, Sparkles, Tag, ShieldCheck } from 'lucide-react';

// Definimos um tipo simplificado para evitar dependências circulares com App.tsx
type NavigateFunction = (view: any) => void;

export interface Article {
  id: number;
  title: string;
  category: string;
  date: string;
  author: string;
  img: string;
  excerpt: string;
  content?: (onNavigate: NavigateFunction) => React.ReactNode;
}

export const articles: Article[] = [
  { 
    id: 1, 
    title: 'Clínicas CMP distinguida com Prémio Inovação em Saúde 2026', 
    category: 'Novidades', 
    date: '12 Out, 2026', 
    author: 'Redação CMP', 
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200',
    excerpt: 'O nosso compromisso com a tecnologia e humanização valeu-nos o reconhecimento nacional na gala da Saúde deste ano.',
    content: (onNavigate) => (
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          É com enorme orgulho que anunciamos que o <strong>Centro Médico da Praça (Clínicas CMP)</strong> foi galardoado com o prestigiado 
          <span className="text-[#00AEEF] font-bold"> "Prémio Nacional de Inovação em Saúde 2026"</span>, na categoria de Medicina de Ambulatório.
        </p>
        <p>
          Este reconhecimento, atribuído pela Associação Portuguesa de Gestores de Saúde, vem validar a nossa estratégia de unir a mais alta tecnologia diagnóstica a um atendimento profundamente humanizado.
        </p>

        <div className="bg-yellow-50 p-8 rounded-2xl border border-yellow-100 my-8 shadow-sm">
          <Award className="text-yellow-500 mb-4" size={32} />
          <p className="italic font-serif text-xl text-gray-800">
            "As Clínicas CMP demonstraram que é possível escalar cuidados de saúde de excelência sem perder a proximidade com o doente, utilizando a tecnologia como ponte e não como barreira."
          </p>
          <p className="text-sm text-gray-500 mt-4 font-bold uppercase tracking-widest">— Júri do Prémio Inovação 2026</p>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">O que nos distinguiu?</h3>
        <ul className="space-y-4">
          <li className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#00AEEF] shrink-0 font-bold">1</div>
            <div>
              <h4 className="font-bold text-gray-900">Portal do Utente Integrado</h4>
              <p className="text-sm mt-1">A nossa nova plataforma permite a gestão total da saúde familiar num único local.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#00AEEF] shrink-0 font-bold">2</div>
            <div>
              <h4 className="font-bold text-gray-900">IA no Diagnóstico</h4>
              <p className="text-sm mt-1">Implementação pioneira de algoritmos de apoio à decisão em imagiologia.</p>
            </div>
          </li>
          <li className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#00AEEF] shrink-0 font-bold">3</div>
            <div>
              <h4 className="font-bold text-gray-900">Sustentabilidade</h4>
              <p className="text-sm mt-1">Redução de 40% na pegada de carbono com as novas instalações eco-eficientes.</p>
            </div>
          </li>
        </ul>

        <p className="mt-6">
          Este prémio pertence a toda a nossa equipa médica, enfermeiros, técnicos e assistentes, mas acima de tudo, pertence a si, que confia na <button onClick={() => onNavigate('clinics')} className="text-[#00AEEF] font-bold hover:underline">CMP</button> para cuidar do seu bem mais precioso.
        </p>
      </div>
    )
  },
  { 
    id: 2, 
    title: 'O impacto da Inteligência Artificial no diagnóstico precoce', 
    category: 'Inovação', 
    date: '10 Out, 2026', 
    author: 'Dr. Roberto Silva', 
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200',
    excerpt: 'Como os novos algoritmos estão a ajudar a detetar patologias cardíacas meses antes dos sintomas aparecerem.',
    content: (onNavigate) => (
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          A medicina está a atravessar uma revolução silenciosa, mas profunda. Nas Clínicas CMP, a integração de sistemas de 
          <strong> Inteligência Artificial (IA)</strong> nos nossos processos de diagnóstico não é apenas uma tendência futurista, 
          mas uma realidade diária que está a salvar vidas.
        </p>
        
        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Mais do que rapidez, precisão.</h3>
        <p>
          Recentemente, implementámos novos algoritmos de análise de imagem na nossa unidade de <button onClick={() => onNavigate('services')} className="text-[#00AEEF] font-bold hover:underline">Imagiologia</button>. 
          Estes sistemas conseguem detetar microcalcificações em mamografias ou pequenos nódulos pulmonares em estadios muito precoces, 
          muitas vezes impercetíveis ao olho humano numa primeira análise rápida.
        </p>
        <p>
          Isto não substitui o médico. Pelo contrário, funciona como uma "segunda opinião" instantânea que permite ao radiologista focar a sua atenção em áreas suspeitas com uma precisão cirúrgica.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Cardiologia Preditiva</h3>
        <p>
          Na área da <button onClick={() => onNavigate('services')} className="text-[#00AEEF] font-bold hover:underline">Cardiologia</button>, a IA tem sido fundamental. 
          Ao analisarmos milhares de Eletrocardiogramas e Holters, o nosso sistema consegue identificar padrões de arritmia complexos que antecedem eventos cardíacos graves.
        </p>
        <ul className="list-disc pl-6 space-y-2 marker:text-[#00AEEF]">
          <li>Deteção de fibrilhação auricular silenciosa.</li>
          <li>Predição de risco de insuficiência cardíaca a 5 anos.</li>
          <li>Personalização da terapêutica baseada em dados genéticos e clínicos.</li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">O Futuro é Humano e Tecnológico</h3>
        <p>
          Acreditamos que a tecnologia deve servir para libertar tempo ao médico para o que realmente importa: a relação com o paciente. 
          Quanto mais rápido e preciso for o diagnóstico tecnológico, mais tempo temos para explicar, confortar e planear o tratamento consigo.
        </p>
      </div>
    )
  },
  { 
    id: 3, 
    title: 'Campanha de Vacinação Sazonal 2026: O que saber', 
    category: 'Saúde', 
    date: '08 Out, 2026', 
    author: 'Enf.ª Carla Dias', 
    img: 'https://images.unsplash.com/photo-1633613286991-611fe299c4be?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Horários, novos grupos de risco e tudo o que precisa de saber para se proteger neste inverno.',
    content: (onNavigate) => (
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          Com a chegada das estações mais frias, a prevenção torna-se a nossa melhor defesa. A campanha de vacinação sazonal de 2026 já arrancou em todas as unidades das 
          <button onClick={() => onNavigate('clinics')} className="text-[#00AEEF] font-bold hover:underline mx-1">Clínicas CMP</button>, 
          com foco na Gripe e no reforço COVID-19.
        </p>

        <div className="bg-blue-50 p-6 rounded-2xl my-6">
          <h4 className="font-bold text-[#00AEEF] mb-4 flex items-center gap-2"><Calendar size={20} /> Datas Importantes</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between border-b border-blue-100 pb-2">
              <span>Grupos de Risco (+65 anos)</span>
              <span className="font-bold">Já disponível</span>
            </li>
            <li className="flex justify-between border-b border-blue-100 pb-2">
              <span>Doentes Crónicos</span>
              <span className="font-bold">A partir de 15 Out</span>
            </li>
            <li className="flex justify-between pt-2">
              <span>População Geral</span>
              <span className="font-bold">A partir de 01 Nov</span>
            </li>
          </ul>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Porquê vacinar-se na CMP?</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <CheckCircle className="text-green-500 mt-1 shrink-0" size={18} />
            <span className="text-sm"><strong>Agendamento Online:</strong> Escolha a hora exata, sem filas de espera.</span>
          </li>
          <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <CheckCircle className="text-green-500 mt-1 shrink-0" size={18} />
            <span className="text-sm"><strong>Equipa Especializada:</strong> Enfermeiros com formação específica em imunização.</span>
          </li>
          <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <CheckCircle className="text-green-500 mt-1 shrink-0" size={18} />
            <span className="text-sm"><strong>Ambiente Seguro:</strong> Circuitos separados para vacinação.</span>
          </li>
        </ul>

        <p className="mt-6 text-sm text-gray-500 italic">
          * Para utentes com seguro de saúde, consulte as condições de comparticipação do seu plano.
        </p>
        
        <div className="mt-8 text-center">
            <button onClick={() => onNavigate('appointment')} className="bg-[#00AEEF] text-white px-6 py-3 rounded-full font-bold hover:bg-[#0090c5] transition-colors inline-flex items-center gap-2">
               Agendar Vacinação <ArrowRight size={18} />
            </button>
        </div>
      </div>
    )
  },
  { 
    id: 4, 
    title: 'Abertura da nova unidade high-tech em Santa Maria da Feira', 
    category: 'Atualidade', 
    date: '05 Out, 2026', 
    author: 'Administração', 
    img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Estamos mais perto de si com equipamentos de última geração. Conheça as valências da nossa mais recente clínica.',
    content: (onNavigate) => (
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          A expansão da rede CMP continua com a inauguração da nossa mais recente unidade em <strong>Santa Maria da Feira</strong>. 
          Este novo espaço foi desenhado de raiz para ser um modelo de eficiência, conforto e tecnologia médica.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
           <div className="bg-gray-100 rounded-3xl h-64 overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Equipamento MRI" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                 <p className="text-white font-bold">Ressonância Magnética 3 Tesla</p>
                 <p className="text-gray-300 text-xs">Maior detalhe, exames mais rápidos</p>
              </div>
           </div>
           <div className="bg-gray-100 rounded-3xl h-64 overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Sala de Espera" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                 <p className="text-white font-bold">Conforto Premium</p>
                 <p className="text-gray-300 text-xs">Design focado no bem-estar</p>
              </div>
           </div>
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Principais Valências</h3>
        <p>
          A clínica CMP Feira oferece um serviço completo de <strong>Atendimento Permanente</strong> (08h-22h), ideal para situações urgentes de baixa gravidade, evitando idas desnecessárias ao hospital.
        </p>
        <p>
          Além disso, dispomos de um centro avançado de <button onClick={() => onNavigate('services')} className="text-[#00AEEF] font-bold hover:underline">Fisioterapia</button> com ginásio de reabilitação totalmente equipado e hidroterapia.
        </p>

        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200 mt-6">
           <MapPin className="text-[#00AEEF]" size={24} />
           <div>
              <p className="font-bold text-gray-900">Visite-nos</p>
              <p className="text-sm text-gray-600">Av. Sá Carneiro, Junto ao Europarque, Santa Maria da Feira.</p>
           </div>
        </div>
      </div>
    )
  },
  { 
    id: 5, 
    title: 'Dermatologia Regenerativa: Cuidados pós-verão', 
    category: 'Saúde', 
    date: '02 Out, 2026', 
    author: 'Dra. Ana Martins', 
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Novos tratamentos para recuperar a hidratação e saúde da sua pele após a exposição solar intensa.',
    content: (onNavigate) => (
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          O fim do verão traz consigo memórias de dias de sol, mas também as marcas visíveis e invisíveis na nossa pele. A desidratação, manchas solares (lentigos) e a perda de luminosidade são queixas frequentes nas nossas consultas de 
          <button onClick={() => onNavigate('services')} className="text-[#00AEEF] font-bold hover:underline mx-1">Dermatologia</button>.
        </p>
        
        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">O Plano de Recuperação CMP</h3>
        <p>
          Nas Clínicas CMP, adotamos uma abordagem de "Dermatologia Regenerativa", focada não apenas em tratar o sintoma, mas em restaurar a barreira cutânea.
        </p>

        <div className="space-y-6 my-8">
           <div className="flex gap-4">
              <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center shrink-0">
                 <Sparkles size={20} />
              </div>
              <div>
                 <h4 className="font-bold text-gray-900 text-lg">Bioestimulação com Laser</h4>
                 <p className="text-sm text-gray-600 mt-1">Utilizamos tecnologia laser de baixa intensidade para estimular a produção natural de colagénio, melhorando a textura da pele sem tempo de recuperação.</p>
              </div>
           </div>
           <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center shrink-0">
                 <Tag size={20} />
              </div>
              <div>
                 <h4 className="font-bold text-gray-900 text-lg">Mesoterapia de Hidratação Profunda</h4>
                 <p className="text-sm text-gray-600 mt-1">Microinjeções de ácido hialurónico e vitaminas diretamente na derme, devolvendo o "glow" natural perdido com o sol e sal.</p>
              </div>
           </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Rastreio de Sinais</h3>
        <p>
          Outubro é o mês ideal para realizar o seu check-up anual de sinais (Dermatoscopia Digital). A exposição solar intensa é o principal fator de risco para alterações cutâneas. 
          A deteção precoce é a chave.
        </p>
        <p>
          Agende a sua avaliação com a nossa equipa de dermatologia e entre no outono com uma pele renovada e saudável.
        </p>
      </div>
    )
  },
  { 
    id: 6, 
    title: 'Telemonitorização 2.0: O futuro do acompanhamento', 
    category: 'Inovação', 
    date: '01 Out, 2026', 
    author: 'Dr. Gonçalo Xavier', 
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Novos dispositivos conectados permitem aos nossos médicos acompanhar sinais vitais em tempo real.',
    content: (onNavigate) => (
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          Imagine ter o seu médico sempre consigo, monitorizando a sua saúde sem interferir no seu dia-a-dia. A <strong>Telemonitorização 2.0</strong> já é uma realidade nas Clínicas CMP para doentes crónicos.
        </p>
        
        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Como funciona?</h3>
        <p>
          Através de dispositivos wearables discretos (relógios inteligentes, medidores de tensão conectados e oxímetros Bluetooth), os dados vitais do paciente são enviados em tempo real para a nossa Central de Monitorização Médica.
        </p>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 my-6">
           <h4 className="font-bold text-gray-900 mb-4">Parâmetros Monitorizados:</h4>
           <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div>Ritmo Cardíaco</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div>Tensão Arterial</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div>Glicémia</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-orange-500"></div>Saturação de O2</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500"></div>Qualidade do Sono</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-500"></div>Atividade Física</div>
           </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Benefícios Reais</h3>
        <p>
          Este sistema permite aos nossos médicos de <button onClick={() => onNavigate('services')} className="text-[#00AEEF] font-bold hover:underline">Medicina Geral</button> e Cardiologia detetar descompensações antes de se tornarem emergências.
        </p>
        <ul className="list-disc pl-6 space-y-2 marker:text-[#00AEEF]">
          <li>Ajuste da medicação em tempo real, sem necessidade de consulta presencial.</li>
          <li>Redução de 60% nas idas às urgências para doentes com insuficiência cardíaca.</li>
          <li>Maior tranquilidade para o doente e família.</li>
        </ul>
        <p>
          Fale com o seu médico assistente na próxima consulta para saber se é elegível para o programa de Telemonitorização CMP.
        </p>
      </div>
    )
  },
  { 
    id: 7, 
    title: 'Parceria exclusiva com a seguradora Allianz', 
    category: 'Atualidade', 
    date: '28 Set, 2026', 
    author: 'Dep. Financeiro', 
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Beneficiários Allianz têm agora acesso a condições premium em cirurgias de ambulatório.',
    content: (onNavigate) => (
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          As Clínicas CMP reforçaram a sua parceria estratégica com a <strong>Allianz Saúde</strong>, trazendo novas vantagens exclusivas para os beneficiários desta seguradora.
        </p>
        
        <div className="flex items-center gap-6 p-6 bg-blue-50 rounded-2xl border-2 border-blue-100 my-6">
           <ShieldCheck size={48} className="text-[#003781]" />
           <div>
              <h4 className="font-bold text-[#003781] text-xl">Cliente Allianz?</h4>
              <p className="text-sm text-blue-800">Usufrua do estatuto "Via Verde" na CMP.</p>
           </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Vantagens da Nova Parceria</h3>
        <ul className="space-y-4">
           <li className="flex gap-4 items-start">
              <CheckCircle className="text-[#00AEEF] mt-1 shrink-0" size={20} />
              <div>
                 <h4 className="font-bold text-gray-900">Pré-autorização Automática</h4>
                 <p className="text-sm text-gray-600">Para a maioria dos exames de diagnóstico (RX, Ecografias, TAC), a aprovação é imediata ao balcão.</p>
              </div>
           </li>
           <li className="flex gap-4 items-start">
              <CheckCircle className="text-[#00AEEF] mt-1 shrink-0" size={20} />
              <div>
                 <h4 className="font-bold text-gray-900">Cirurgia de Ambulatório sem Copagamento*</h4>
                 <p className="text-sm text-gray-600">Condições especiais para pequenas cirurgias (Dermatologia, Oftalmologia, Ortopedia) em planos selecionados.</p>
              </div>
           </li>
           <li className="flex gap-4 items-start">
              <CheckCircle className="text-[#00AEEF] mt-1 shrink-0" size={20} />
              <div>
                 <h4 className="font-bold text-gray-900">Check-up Anual</h4>
                 <p className="text-sm text-gray-600">Acesso a um check-up preventivo anual com condições especiais.</p>
              </div>
           </li>
        </ul>

        <p className="mt-6">
          Esta parceria abrange todas as unidades do grupo. Para usufruir, basta apresentar o seu cartão digital ou físico da Allianz no ato da marcação.
        </p>
        <p className="text-xs text-gray-400 mt-4">
          * Sujeito às condições particulares da apólice contratada. Contacte a nossa linha de apoio ou consulte a nossa página de <button onClick={() => onNavigate('partners')} className="text-[#00AEEF] font-bold hover:underline">Acordos</button> para mais detalhes.
        </p>
      </div>
    )
  },
  { 
    id: 8, 
    title: 'Burnout Digital: Sinais de alerta no trabalho remoto', 
    category: 'Saúde', 
    date: '25 Set, 2026', 
    author: 'Dra. Inês Pires', 
    img: 'https://images.unsplash.com/photo-1513159446162-54eb8bdaa79b?auto=format&fit=crop&q=80&w=1200',
    excerpt: 'Aprenda a identificar os sintomas de exaustão digital e quando deve procurar ajuda especializada.',
    content: (onNavigate) => (
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <p>
          O trabalho remoto trouxe flexibilidade, mas também dissolveu as fronteiras entre a vida pessoal e profissional. 
          O fenómeno do <strong>"Burnout Digital"</strong> é cada vez mais frequente nas nossas consultas de 
          <button onClick={() => onNavigate('services')} className="text-[#00AEEF] font-bold hover:underline mx-1">Psiquiatria</button> e 
          <button onClick={() => onNavigate('services')} className="text-[#00AEEF] font-bold hover:underline mx-1">Psicologia</button>.
        </p>

        <div className="bg-blue-50 p-6 rounded-2xl border-l-4 border-[#00AEEF] my-6">
          <h4 className="font-bold text-gray-900 mb-2">O que é o Burnout Digital?</h4>
          <p className="text-sm">
            Não é apenas cansaço. É um estado de exaustão emocional, física e mental causado pelo uso excessivo e prolongado de tecnologias digitais e pela hiperconectividade.
          </p>
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Sinais de Alerta a não ignorar</h3>
        <p>
          Muitas vezes, os sintomas são confundidos com stress passageiro. Esteja atento a estes sinais:
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <li className="flex items-start gap-3">
            <CheckCircle className="text-red-400 mt-1 shrink-0" size={18} />
            <span><strong>Insónia Tecnológica:</strong> Dificuldade em adormecer após uso de ecrãs.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="text-red-400 mt-1 shrink-0" size={18} />
            <span><strong>Cefaleias Tensionais:</strong> Dores de cabeça frequentes ao final do dia.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="text-red-400 mt-1 shrink-0" size={18} />
            <span><strong>Cinismo e Desapego:</strong> Sentimento negativo constante em relação ao trabalho.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="text-red-400 mt-1 shrink-0" size={18} />
            <span><strong>Fadiga Ocular:</strong> Visão turva ou olhos secos constantes.</span>
          </li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Estratégias de Prevenção</h3>
        <p>
          A recuperação passa por estabelecer limites claros. Recomendamos a regra 20-20-20 para a visão, pausas ativas a cada hora e, fundamentalmente, o "Digital Detox" ao fim de semana.
        </p>
        <p>
          Se sente que a ansiedade digital está a afetar a sua qualidade de vida, não hesite em marcar uma consulta de 
          <button onClick={() => onNavigate('services')} className="text-[#00AEEF] font-bold hover:underline mx-1">Medicina Geral</button> 
          para um check-up inicial. A sua saúde mental é tão importante como a física.
        </p>
      </div>
    )
  },
];
