
import React from 'react';
import { Linkedin, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';
// Use import type to avoid circular dependency
import type { ViewType } from '../App';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* About */}
          <div className="space-y-8">
            <button 
              onClick={() => onNavigate('home')}
              className="block outline-none group text-left"
            >
               <Logo className="h-10 md:h-12 w-auto group-hover:opacity-90 transition-opacity" theme="dark" />
            </button>
            <p className="text-gray-400 leading-relaxed">
              O Centro Médico da Praça dedica-se a oferecer excelência em cuidados de saúde, ligando-o aos melhores especialistas através de uma experiência humanizada e tecnológica.
            </p>
            <div className="flex space-x-4">
              {[Linkedin, Instagram, Twitter, Facebook].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#00AEEF] transition-all hover:-translate-y-1">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-8 font-poppins">Menu Rápido</h4>
            <ul className="space-y-4">
              <li><button onClick={() => onNavigate('home')} className="text-gray-400 hover:text-white transition-colors">Início</button></li>
              <li><button onClick={() => onNavigate('services')} className="text-gray-400 hover:text-white transition-colors">Serviços</button></li>
              <li><button onClick={() => onNavigate('doctors')} className="text-gray-400 hover:text-white transition-colors">Equipa Médica</button></li>
              <li><button onClick={() => onNavigate('news')} className="text-gray-400 hover:text-white transition-colors">Notícias & Saúde</button></li>
              <li><button onClick={() => onNavigate('partners')} className="text-gray-400 hover:text-white transition-colors">Seguros & Acordos</button></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xl font-bold mb-8 font-poppins">Informações</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Termos de Utilização</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Apoio ao Utente</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Recrutamento</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-8 font-poppins">Contacte-nos</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 group">
                <MapPin className="text-[#00AEEF] shrink-0 group-hover:scale-110 transition-transform" size={20} />
                <span className="text-gray-400">Rua da Praça, São João da Madeira, Portugal</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <Phone className="text-[#00AEEF] shrink-0 group-hover:scale-110 transition-transform" size={20} />
                <span className="text-gray-400">+351 256 000 000</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <Mail className="text-[#00AEEF] shrink-0 group-hover:scale-110 transition-transform" size={20} />
                <span className="text-gray-400">geral@clinicascmp.pt</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © 2024 Clínicas CMP - Centro Médico da Praça. Todos os direitos reservados.
          </p>
          <div className="flex space-x-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
