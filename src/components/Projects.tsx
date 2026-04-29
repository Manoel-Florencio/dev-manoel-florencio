import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Layers } from 'lucide-react';

const projects = [
  {
    title: 'Automação de Materiais CSV',
    description: 'Transformação de fluxos complexos de engenharia em automações eficientes. O sistema processa dados CSV, consolida materiais e gera relatórios precisos em Excel/Word em segundos, eliminando erros humanos e aumentando drasticamente a produtividade.',
    highlight: 'Resultado: Redução de horas de trabalho manual para poucos segundos de processamento automatizado.',
    tags: ['Node.js', 'Express', 'CSV Parser', 'ExcelJS', 'DOCX', 'SQLite'],
    image: '/card1.png',
    link: 'https://integrare-arquitetura-estrat-gica-3taax878c.vercel.app/',
    github: 'https://github.com/Manoel-Florencio?tab=repositories'
  },
  {
    title: 'Desenvolvimento de Websites Profissionais',
    description: 'Interfaces de alto impacto focadas em conversão e autoridade digital. Soluções personalizadas que elevam a percepção de marca e transformam visitantes em clientes através de design estratégico e performance otimizada.',
    highlight: 'Diferencial: Websites otimizados para SEO e carregamento ultra-rápido para máxima retenção.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'UI/UX Design', 'Responsivo', 'SEO'],
    image: '/card2.png',
    link: 'https://w-m-servi-os-v91s.vercel.app/',
    github: 'https://github.com/Manoel-Florencio?tab=repositories'
  },
  {
    title: 'Sistema de E-commerce Completo',
    description: 'Ecossistema escalável para vendas online com alta performance. Desenvolvido para simular cenários comerciais reais, focando em navegação fluida, UX intuitivo e uma arquitetura robusta preparada para alta demanda.',
    highlight: 'Destaque: Experiência de compra otimizada com gestão eficiente de carrinho e dados.',
    tags: ['Next.js', 'React', 'Node.js', 'API REST', 'Tailwind CSS', 'Auth', 'DB'],
    image: '/card3.png',
    link: 'https://e-commerce-tech-67fw.vercel.app/',
    github: 'https://github.com/Manoel-Florencio?tab=repositories'
  },
  {
    title: 'Sistema Corporativo Colaborativo',
    description: 'Plataforma empresarial centralizada para gestão de fluxos internos e produtividade. O sistema unifica comunicação, gestão de tarefas e recursos em um ambiente robusto, escalável e focado em eficiência operacional.',
    highlight: 'Impacto: Centralização completa de processos e melhoria drástica na organização de equipes.',
    tags: ['Next.js', 'React', 'Node.js', 'API REST', 'Tailwind CSS', 'Auth', 'DB'],
    image: '/card4.png',
    link: 'https://sistema-colaborativo-rosy.vercel.app/',
    github: 'https://github.com/Manoel-Florencio?tab=repositories'
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-white/[0.01]">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-cyber-blue font-mono text-sm tracking-[0.3em] uppercase mb-4"
            >
              Portfólio Seletivo
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-black"
            >
              Projetos em Destaque
            </motion.h2>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center gap-2 text-white/40 font-mono text-xs"
          >
            <Layers size={14} />
            <span>EXIBINDO 4 DE 12 PROJETOS</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass-card overflow-hidden hover:neon-border transition-all duration-500"
            >
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={`Preview do projeto: ${project.title}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-navy via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 right-4 flex gap-2">
                   <a href={project.github} className="p-2 glass-card rounded-full text-white hover:text-cyber-blue transition-colors" target="_blank" rel="noreferrer">
                      <Github size={18} />
                   </a>
                   <a href={project.link} className="p-2 glass-card rounded-full text-white hover:text-cyber-blue transition-colors" target="_blank" rel="noreferrer">
                      <ExternalLink size={18} />
                   </a>
                </div>
              </div>
              
              <div className="p-8">
                 <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono text-cyber-blue border border-cyber-blue/30 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                 </div>
                 <h3 className="text-2xl font-bold mb-4 group-hover:text-cyber-blue transition-colors">{project.title}</h3>
                 <p className="text-white/60 text-sm mb-6 leading-relaxed">
                    {project.description}
                 </p>
                 
                 {'highlight' in project && project.highlight && (
                   <div className="mb-8 p-4 bg-cyber-blue/5 border-l-2 border-cyber-blue rounded-r-lg">
                      <p className="text-xs text-cyber-blue italic font-medium">
                         {project.highlight}
                      </p>
                   </div>
                 )}

                 <div className="flex items-center gap-6">
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-xs font-bold flex items-center gap-2 hover:text-cyber-blue transition-colors">
                       VER PROJETO <ExternalLink size={14} />
                    </a>
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-xs font-bold flex items-center gap-2 hover:text-cyber-blue transition-colors">
                       CÓDIGO FONTE <Github size={14} />
                    </a>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <a 
            href="https://github.com/Manoel-Florencio?tab=repositories" 
            target="_blank" 
            rel="noreferrer" 
            className="btn-secondary"
          >
             Ver mais no GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
