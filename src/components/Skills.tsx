import React from 'react';
import { motion } from 'motion/react';
import { Layout, Server, Wrench, Database } from 'lucide-react';

const skillCategories = [
  {
    title: 'Front-end',
    icon: <Layout className="text-pink-500" />,
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML/CSS'],
    color: 'from-pink-500/20 to-transparent'
  },
  {
    title: 'Back-end',
    icon: <Server className="text-cyber-blue" />,
    skills: ['Node.js', 'Express', 'PHP', 'Python', 'Java', 'APIs REST', 'Microservices', 'WebSockets'],
    color: 'from-cyber-blue/20 to-transparent'
  },
  {
    title: 'Ferramentas',
    icon: <Wrench className="text-yellow-500" />,
    skills: ['Git/GitHub', 'Figma', 'N8N', 'WordPress', 'Elementor', 'Docker'],
    color: 'from-yellow-500/20 to-transparent'
  },
  {
    title: 'Banco de Dados',
    icon: <Database className="text-purple-500" />,
    skills: ['PostgreSQL', 'SQLite', 'Supabase', 'MySQL', 'Redis'],
    color: 'from-purple-500/20 to-transparent'
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-cyber-blue font-mono text-sm tracking-[0.3em] uppercase mb-4"
          >
            Stack Tecnológico
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black"
          >
            Minhas Especialidades
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-1 rounded-2xl bg-gradient-to-br ${cat.color} group`}
            >
               <div className="glass-card h-full p-8 border-white/5 hover:border-white/20 transition-all">
                  <div className="mb-6 p-4 rounded-xl bg-white/5 inline-block group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-6">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map(skill => (
                      <span 
                        key={skill}
                        className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-white/60 hover:bg-cyber-blue hover:text-black transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
