import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Send, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = "Full Stack Developer";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(prev => prev + fullText[index]);
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-4 text-cyber-blue font-mono">
            <Terminal size={18} />
            <span className="text-sm tracking-widest uppercase">System Initialized</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-display font-black leading-tight mb-6">
            Manoel <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-white">
              Florêncio
            </span>
          </h1>

          <div className="h-8 mb-8">
            <p className="text-xl md:text-2xl font-mono text-white/70">
              {typedText}
              <span className="inline-block w-2 h-6 bg-cyber-blue ml-1 animate-pulse" />
            </p>
          </div>

          <p className="text-lg text-white/60 max-w-lg mb-10">
            Desenvolvo soluções digitais modernas, performáticas e escaláveis. 
            Especialista em transformar processos em sistemas inteligentes.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2"
            >
              Ver projetos <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary flex items-center gap-2"
            >
              Entrar em contato <Send size={18} />
            </motion.a>
          </div>

          <div className="mt-12 flex gap-8 items-center opacity-40">
            <div className="flex flex-col">
              <span className="text-xs font-mono">EST. 2021</span>
              <span className="text-sm font-bold">BR / BRAZIL</span>
            </div>
            <div className="h-8 w-[1px] bg-white/20" />
            <div className="flex flex-col">
              <span className="text-xs font-mono">STATUS</span>
              <span className="text-sm font-bold text-green-400">AVAILABLE</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative hidden md:block"
        >
          {/* Abstract Cyber Shape */}
          <div className="relative z-10 w-full aspect-square max-w-md mx-auto">
             <div className="absolute inset-0 bg-cyber-blue/20 rounded-full blur-[100px] animate-pulse" />
             <div className="glass-card w-full h-full p-8 border-cyber-blue/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 font-mono text-[10px] opacity-40 text-cyber-blue">
                  SYS_STATUS: ONLINE<br />
                  PERFORMANCE: 100%
                </div>
                
                <div className="h-full flex flex-col justify-center gap-5 mt-4">
                  {[
                    { label: 'FRONT-END', value: '95%', p: 95, status: 'ACTIVE' },
                    { label: 'BACK-END', value: '90%', p: 90, status: 'ONLINE' },
                    { label: 'AUTOMAÇÃO', value: '92%', p: 92, status: 'ACTIVE' },
                    { label: 'UI/UX', value: '85%', p: 85, status: 'ONLINE' }
                  ].map((skill, i) => (
                    <div key={skill.label} className="space-y-1.5">
                       <div className="flex justify-between text-[9px] font-mono tracking-wider">
                          <span className="opacity-60">{skill.label} — {skill.value}</span>
                          <span className="text-cyber-blue animate-pulse">{skill.status}</span>
                       </div>
                       <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ 
                              width: [`${skill.p - 5}%`, `${skill.p}%`, `${skill.p - 2}%`, `${skill.p - 1}%`] 
                            }}
                            transition={{ 
                              duration: 3 + i, 
                              repeat: Infinity, 
                              repeatType: 'mirror',
                              ease: "easeInOut",
                              delay: i * 0.2
                            }}
                            className="h-full bg-cyber-blue shadow-[0_0_15px_rgba(0,229,255,0.6)]"
                          />
                       </div>
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                   <div className="flex gap-2 mb-4">
                      <div className="w-2 h-2 rounded-full bg-cyber-blue animate-ping" />
                      <div className="w-2 h-2 rounded-full bg-cyber-blue/50" />
                      <div className="w-2 h-2 rounded-full bg-cyber-blue/20" />
                   </div>
                   <div className="font-display font-bold text-2xl truncate">
                      MANOEL_FLORENCIO
                   </div>
                   <div className="text-xs font-mono opacity-50">
                      ID: 9823-XF-2024
                   </div>
                </div>
             </div>

             {/* Decorative orbits */}
             <div className="absolute -inset-4 border border-cyber-blue/10 rounded-full animate-[spin_15s_linear_infinite]" />
             <div className="absolute -inset-8 border border-cyber-blue/5 rounded-full animate-[spin_25s_linear_infinite_reverse]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
