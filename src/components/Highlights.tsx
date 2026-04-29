import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, TrendingUp, Users, Cpu, Shield, Clock } from 'lucide-react';

const differentiators = [
  {
    icon: <Cpu className="text-cyber-blue" />,
    title: 'Perfil Full Stack Real',
    desc: 'Atuação completa do front ao back-end, com foco em entregar soluções escaláveis, performáticas e alinhadas ao negócio.'
  },
  {
    icon: <Users className="text-cyber-blue" />,
    title: 'Comunicação Ágil',
    desc: 'Traduzo necessidades de negócio em soluções técnicas claras, mantendo comunicação direta e eficiente com o time.'
  },
  {
    icon: <TrendingUp className="text-cyber-blue" />,
    title: 'Foco em Processos',
    desc: 'Especialista em transformar processos manuais em sistemas automatizados, reduzindo tempo, erros e custos operacionais.'
  },
  {
    icon: <Shield className="text-cyber-blue" />,
    title: 'Segurança & Performance',
    desc: 'Desenvolvimento orientado a performance e segurança, seguindo boas práticas e padrões utilizados em sistemas reais.'
  }
];

const results = [
  {
    stat: '95%',
    label: 'Automação de Processos',
    desc: 'Redução de tempo operacional com automação completa de fluxos manuais.'
  },
  {
    stat: '24/7',
    label: 'Estabilidade Total',
    desc: 'Sistemas funcionando em produção com máxima performance e confiabilidade.'
  },
  {
    stat: '+54',
    label: 'Projetos Entregues',
    desc: 'Soluções desenvolvidas para cenários comerciais e corporativos reais.'
  }
];

const Highlights: React.FC = () => {
  return (
    <section className="py-24 px-6 relative bg-cyber-blue/[0.01]">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Differentiators */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-3xl md:text-4xl font-black mb-12"
            >
              Por que empresas <span className="text-cyber-blue">confiam no meu trabalho?</span>
            </motion.h2>

            <div className="space-y-8">
              {differentiators.map((d, i) => (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 group"
                >
                   <div className="mt-1 transition-transform group-hover:scale-125">
                      {d.icon}
                   </div>
                   <div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-cyber-blue transition-colors">
                         {d.title}
                      </h3>
                      <p className="text-white/50 text-sm">{d.desc}</p>
                   </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Results / Stats */}
          <div className="glass-card p-10 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyber-blue/10 to-transparent" />
             
             <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
                   <Clock className="text-cyber-blue" />
                   Impacto & Resultados
                </h3>

                <div className="grid gap-12">
                   {results.map((r, i) => (
                     <div key={r.label} className="flex gap-8 items-center border-b border-white/5 pb-8 last:border-0 last:pb-0">
                        <motion.div 
                          initial={{ scale: 0.5, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          className="text-4xl md:text-5xl font-black text-cyber-blue font-mono min-w-[100px]"
                        >
                           {r.stat}
                        </motion.div>
                        <div>
                           <h4 className="font-bold text-white mb-1 uppercase tracking-wider text-xs">
                              {r.label}
                           </h4>
                           <p className="text-white/50 text-xs italic">
                              {r.desc}
                           </p>
                        </div>
                     </div>
                   ))}
                </div>
                
                <div className="mt-12 p-6 bg-white/5 rounded-2xl">
                   <p className="text-sm italic text-white/70">
                      "A automação desenvolvida reduziu horas de trabalho manual para segundos, trazendo mais eficiência e confiabilidade para o processo."
                   </p>
                   <p className="text-xs text-cyber-blue mt-4 font-bold">— Projeto real de automação</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
