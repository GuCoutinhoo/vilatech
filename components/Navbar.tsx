
import React, { useState, useEffect } from 'react';
import { Zap, ChevronRight } from 'lucide-react';
import { getWhatsAppUrl } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Altura aproximada do navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-3 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-white blur-md opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-[#0a0a0c] to-[#1a1a20] border border-white/20 w-10 h-10 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-all duration-500">
              <Zap className="w-5 h-5 text-white fill-white/10" />
            </div>
          </div>
          <div className="flex flex-col -gap-1">
            <span className="font-heading font-black text-xl tracking-tight uppercase leading-none">Vila</span>
            <span className="font-heading font-bold text-[10px] tracking-[0.3em] text-gray-400 uppercase leading-none ml-0.5">Technology</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a 
            href="#servicos" 
            onClick={(e) => scrollToSection(e, 'servicos')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Serviços
          </a>
          <a 
            href="#diferenciais" 
            onClick={(e) => scrollToSection(e, 'diferenciais')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Diferenciais
          </a>
          <a 
            href="#sobre" 
            onClick={(e) => scrollToSection(e, 'sobre')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Sobre
          </a>
        </div>

        <a 
          href={getWhatsAppUrl("Olá! Gostaria de entrar em contato com a Vila Tech para tirar algumas dúvidas sobre o meu celular.")}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white hover:bg-gray-200 text-[#0a0a0c] px-6 py-2 rounded-full font-bold text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        >
          CONTATO
        </a>
      </div>
    </nav>
  );
};

export default Navbar;