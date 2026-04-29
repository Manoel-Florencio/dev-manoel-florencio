import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    company: 'Aspen Brasil',
    role: 'Full Stack Developer',
    period: '2025 - Presente',
    responsibilities: 'Arquitetura e desenvolvimento de sistemas corporativos escaláveis, otimizando dashboards financeiros de alta performance e integrando fluxos de sistemas legados via APIs robustas.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Cloud']
  },
  {
    company: 'MF Tech Solutions',
    role: 'Full Stack Developer',
    period: '2022 - 2025',
    responsibilities: 'Engenharia de interfaces de alto impacto focadas em conversão, implementação de automações inteligentes para processos de marketing e consultoria técnica especializada em escalabilidade.',
    tags: ['Next.js', 'Tailwind', 'Python', 'N8N']
  },
  {
    company: 'CodeLabz',
    role: 'Desenvolvedor Web Freelancer',
    period: '2021 - 2022',
    responsibilities: 'Desenvolvimento de aplicações interativas e sistemas de automação para processamento massivo de dados, garantindo máxima eficiência operacional e performance técnica.',
    tags: ['JavaScript', 'Node.js', 'WebSockets', 'Scripts']
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Experiência Profissional</h2>
            <p className="text-white/50">Uma trajetória de evolução técnica e entrega de valor.</p>
          </div>
          <div className="hidden md:block">
             <div className="p-4 glass-card neon-border font-mono text-sm tracking-tighter">
                EXPERIÊNCIA_TOTAL: <span className="text-cyber-blue font-bold">4+ ANOS</span>
             </div>
          </div>
        </div>

        <div className="relative">
          {/* Vertical line for the timeline */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-blue/50 via-cyber-blue/10 to-transparent transform md:-translate-x-1/2" />

          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company + exp.period}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  i % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyber-blue rounded-full shadow-[0_0_15px_rgba(0,229,255,0.8)] z-10" />

                <div className="w-full md:w-1/2 pl-8 md:pl-0 md:px-12">
                   <div className="glass-card p-8 hover:bg-white/[0.04] transition-all group">
                      <div className="flex flex-wrap justify-between items-start mb-6 gap-4">
                         <div>
                            <h3 className="text-2xl font-bold group-hover:text-cyber-blue transition-colors">
                               {exp.role}
                            </h3>
                            <div className="flex items-center gap-2 text-white/60 text-sm mt-1">
                               <Briefcase size={14} className="text-cyber-blue" />
                               <span>{exp.company}</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-2 text-[10px] font-mono py-1 px-3 bg-white/5 rounded-full">
                            <Calendar size={12} className="text-cyber-blue" />
                            <span>{exp.period}</span>
                         </div>
                      </div>

                      <p className="text-white/60 text-sm leading-relaxed mb-6">
                         {exp.responsibilities}
                      </p>

                      <div className="flex flex-wrap gap-2">
                         {exp.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-cyber-blue/10 text-cyber-blue text-[10px] rounded border border-cyber-blue/10 uppercase tracking-wider">
                               {tag}
                            </span>
                         ))}
                      </div>
                   </div>
                </div>

                {/* Spacer for mobile or side content */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
