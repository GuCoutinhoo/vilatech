
import React, { useState } from 'react';
import { Zap, Instagram, Facebook, Mail, MapPin, Phone, Check } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="pt-24 pb-12 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
             <div className="flex items-center gap-3 mb-6">
                <div className="relative bg-gradient-to-br from-[#0a0a0c] to-[#1a1a20] border border-white/20 w-10 h-10 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                  <Zap className="w-5 h-5 text-white fill-white/10" />
                </div>
                <div className="flex flex-col -gap-1">
                  <span className="font-heading font-black text-xl tracking-tight uppercase leading-none">Vila</span>
                  <span className="font-heading font-bold text-[10px] tracking-[0.3em] text-gray-400 uppercase leading-none ml-0.5">Technology</span>
                </div>
             </div>
             <p className="text-gray-500 text-sm leading-relaxed mb-6">
               Referência em manutenção avançada de smartphones. Tecnologia, agilidade e confiança no centro de tudo.
             </p>
             <div className="flex items-center gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white hover:text-[#0a0a0c] transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white hover:text-[#0a0a0c] transition-all"><Facebook className="w-5 h-5" /></a>
             </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white">Navegação</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a></li>
              <li><a href="#sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gray-400" />
                (11) 99999-9999
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gray-400" />
                contato@vilatech.com.br
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gray-400 mt-1 shrink-0" />
                Rua da Tecnologia, 123 <br/> São Paulo - SP
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-4">Receba dicas de como cuidar melhor do seu aparelho.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
               <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor e-mail" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-white/30" 
                required
               />
               <button 
                type="submit"
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center justify-center min-w-[60px] ${subscribed ? 'bg-green-500 text-white' : 'bg-white text-[#0a0a0c]'}`}
               >
                 {subscribed ? <Check className="w-4 h-4" /> : 'OK'}
               </button>
            </form>
            {subscribed && <p className="text-[10px] text-green-500 mt-2 font-bold uppercase tracking-widest animate-pulse">Inscrição realizada com sucesso!</p>}
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 text-center text-xs text-gray-600 font-medium uppercase tracking-[0.2em]">
           &copy; {new Date().getFullYear()} Vila Tech Precision Repair. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;