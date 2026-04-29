import React from 'react';
import { Cpu } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-white/5 mt-12 bg-black/40 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Cpu className="text-cyber-blue w-6 h-6" />
            <span className="text-lg font-display font-bold">
              MF<span className="text-cyber-blue">.DEV</span>
            </span>
          </div>

          <div className="text-white/40 text-sm font-mono text-center">
            &copy; {currentYear} <span className="text-white">MANOEL FLORÊNCIO</span>. TODOS OS DIREITOS RESERVADOS.
          </div>

          <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#" className="text-xs text-white/50 hover:text-cyber-blue transition-colors">POLÍTICAS</a>
             <a href="#" className="text-xs text-white/50 hover:text-cyber-blue transition-colors">TERMOS</a>
             <div className="text-xs text-white/50 border-l border-white/10 pl-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                SERVER_ONLINE
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
