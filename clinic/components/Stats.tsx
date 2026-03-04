
import React from 'react';

const statsData = [
  { value: "15+", label: "Anos de Experiência" },
  { value: "100+", label: "Médicos Especialistas" },
  { value: "200+", label: "Exames Disponíveis" },
  { value: "400+", label: "Utentes Atendidos" },
];

const Stats: React.FC = () => {
  return (
    <section className="bg-white py-12 lg:py-20 border-b border-gray-100">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statsData.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#00AEEF] mb-3 font-poppins group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <p className="text-sm md:text-base text-gray-500 font-bold uppercase tracking-widest leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
