
import React from 'react';

const partners = [
  "ADSE", "Médis", "Multicare", "AdvanceCare", "SAMS", "Saúde Prime", "Allianz", "MGEN"
];

const Partners: React.FC<{ onMore?: () => void }> = ({ onMore }) => {
  return (
    <section id="acordos" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="ob text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#C87A28]">Seguros e Acordos</h2>
          <p className="text-gray-500 mt-4 text-lg">Trabalhamos com as principais seguradoras e subsistemas de saúde em Portugal.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="ob bg-white border border-gray-100 p-8 rounded-2xl flex items-center justify-center h-32 shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 group cursor-pointer"
              data-delay={idx * 60}
            >
              <div className="text-center font-bold text-gray-300 group-hover:text-[#6C5CE7] transition-colors text-lg uppercase tracking-widest">
                {partner}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <button onClick={onMore} className="text-[#6C5CE7] font-bold hover:underline">Ver todos os acordos disponíveis</button>
        </div>
      </div>
    </section>
  );
};

export default Partners;
