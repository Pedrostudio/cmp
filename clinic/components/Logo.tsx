
import React from 'react';
import logoSrc from '../assets/brand/logo_praca-saude-color.png';

interface LogoProps {
  className?: string;
  theme?: 'light' | 'dark'; // 'light' para fundo claro, 'dark' para fundo escuro
}

const Logo: React.FC<LogoProps> = ({ className, theme = 'light' }) => {
  // Aplica filtro para garantir legibilidade em fundos escuros (torna o logo branco)
  // Isto preserva o comportamento do design anterior no Footer
  const style = theme === 'dark'
    ? { filter: 'brightness(0) invert(1)' }
    : undefined;

  return (
    <img
      src={logoSrc}
      alt="Praça Saúde — Centro Médico da Praça"
      className={`${className} object-contain`}
      style={style}
    />
  );
};

export default Logo;
