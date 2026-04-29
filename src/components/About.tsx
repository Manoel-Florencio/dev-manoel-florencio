import React from 'react';
import { motion } from 'motion/react';
import { User, Code2, Rocket, Zap } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    { icon: <Code2 size={24} />, title: 'Full Stack', text: 'Domínio de front e back end com as melhores práticas.' },
    { icon: <Zap size={24} />, title: 'Performance', text: 'Foco total em velocidade e otimização de recursos.' },
    { icon: <Rocket size={24} />, title: 'Inovação', text: 'Sempre explorando novas ferramentas e integrações.' },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-white/[0.02] relative">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 glass-card text-cyber-blue">
                <User size={24} />
              </div>
              <h2 className="text-3xl md:text-4xl">Sobre mim</h2>
            </div>
            
            <p className="text-lg text-white/70 leading-relaxed mb-6">
              Sou Manoel Florêncio, um desenvolvedor movido por desafios técnicos e pela busca incessante de soluções eficientes. Minha jornada na programação é marcada pela construção de ferramentas que realmente fazem a diferença na vida das pessoas e na operação de empresas.
            </p>

            <p className="text-white/60 mb-8">
              Com sólida experiência em ecossistemas modernos (React, Node.js, TS), me especializei em criar não apenas sites, mas sistemas completos que automatizam processos, integram APIs complexas e entregam experiências de usuário memoráveis.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="p-4 glass-card border-none bg-white/[0.03]"
                >
                  <div className="text-cyber-blue mb-2">{h.icon}</div>
                  <h3 className="font-bold mb-1 text-sm">{h.title}</h3>
                  <p className="text-xs text-white/40">{h.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:w-1/2 relative group"
          >
             <div className="relative z-10 glass-card p-3 rounded-3xl neon-border overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_25px_rgba(0,229,255,0.15)] hover:shadow-[0_0_35px_rgba(0,229,255,0.3)] transition-all duration-500">
                <motion.div 
                  whileHover={{ scale: 1.03 }}
                  className="rounded-2xl overflow-hidden relative aspect-[4/5]"
                >
                   <img 
                     src="/perfil.png" 
                     alt="Foto de Manoel Florêncio, desenvolvedor Full Stack" 
                     className="w-full h-full object-cover object-top"
                   />
                   
                   {/* HUD Overlay Style */}
                   <div className="absolute inset-0 border border-cyber-blue/20 rounded-2xl pointer-events-none" />
                   <div className="absolute top-4 right-4 bg-cyber-blue/10 backdrop-blur-md px-3 py-1 rounded-full border border-cyber-blue/20">
                      <p className="text-[10px] font-mono text-cyber-blue animate-pulse">STATUS: ONLINE</p>
                   </div>
                </motion.div>
             </div>
             
             {/* Neon Pulse/Glow Effects */}
             <div className="absolute -inset-4 bg-cyber-blue/5 rounded-[40px] blur-3xl animate-pulse -z-10" />
             
             {/* Decorative abstract elements */}
             <div className="absolute -top-6 -right-6 w-32 h-32 bg-cyber-blue/20 rounded-full blur-3xl opacity-40 animate-pulse" />
             <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-cyber-blue/10 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
