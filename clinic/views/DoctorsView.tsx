
import React from 'react';
import DoctorsAlt from '../components/DoctorsAlt';
import { Doctor } from '../components/Doctors';

interface DoctorsViewProps {
  onBook?: (doctor: Doctor) => void;
}

const DoctorsView: React.FC<DoctorsViewProps> = ({ onBook }) => {
  return (
    <div className="animate-view-entry min-h-screen bg-[#F9FAFB]">
      {/* O Hero e o Conteúdo agora são geridos pelo DoctorsAlt para manter o estado dos filtros e layout unificado */}
      <DoctorsAlt onBook={onBook} />
    </div>
  );
};

export default DoctorsView;
