
import React from 'react';
import { Smartphone, ChevronRight } from 'lucide-react';
import { getWhatsAppUrl } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid -z-10 opacity-30"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white rounded-full blur-[180px] opacity-10 -z-10 animate-pulse"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white text-xs font-bold tracking-widest uppercase mb-6 animate-bounce">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            Técnicos Especialistas
          </div>
          
          <h1 className="font-heading text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
            Seu celular quebrou? <br />
            <span className="text-gradient">A Vila Tech resolve.</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Conserto rápido, seguro e com garantia. Não deixe seu aparelho nas mãos de qualquer um. Tecnologia e precisão para o seu dia a dia.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a 
              href={getWhatsAppUrl("Olá! Gostaria de falar com um técnico sobre um reparo urgente na Vila Tech.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-200 text-[#0a0a0c] font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              Falar com um técnico agora
              <ChevronRight className="w-5 h-5" />
            </a>
            <a 
              href={getWhatsAppUrl("Olá! Gostaria de solicitar um orçamento grátis na Vila Tech para o meu aparelho.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-xl transition-all"
            >
              Solicitar orçamento grátis
            </a>
          </div>
          
          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60">
            <div className="text-center">
              <div className="font-heading text-2xl font-bold">5.0</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter">Avaliação Google</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="font-heading text-2xl font-bold">1h</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter">Média Reparo</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="font-heading text-2xl font-bold">90d</div>
              <div className="text-[10px] uppercase font-bold tracking-tighter">Garantia Total</div>
            </div>
          </div>
        </div>
        
        <div className="relative hidden lg:block">
          <div className="relative z-10 animate-[float_6s_ease-in-out_infinite]">
             <div className="bg-gradient-to-tr from-gray-900 to-black p-1 rounded-[3rem] shadow-2xl border border-white/10">
                <div className="bg-[#0a0a0c] rounded-[2.8rem] overflow-hidden aspect-[9/19] h-[550px] relative">
                    <img src="https://picsum.photos/id/160/400/800" alt="Tech device" className="w-full h-full object-cover opacity-50" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] to-transparent"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                       <div className="relative flex items-center justify-center mb-6">
                          <div className="absolute inset-0 bg-white blur-2xl opacity-10"></div>
                          <div className="relative bg-[#0a0a0c] border border-white/20 w-20 h-20 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                            <Zap className="w-10 h-10 text-white fill-white/10" />
                          </div>
                       </div>
                       <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-white/50 to-transparent mb-6"></div>
                       <p className="font-heading text-2xl font-black uppercase tracking-tighter text-white leading-tight">Vila Tech</p>
                       <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.4em] mt-2 opacity-80">Precision Repair</p>
                    </div>
                </div>
             </div>
             <div className="absolute -top-10 -right-10 w-40 h-40 border border-[#00f2ff]/20 rounded-full animate-spin-slow"></div>
             <div className="absolute -bottom-10 -left-10 w-64 h-64 border border-[#00f2ff]/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;