import React from 'react';
import { motion } from 'motion/react';
import { Globe, Layout, Settings, Activity, Link as LinkIcon, BarChart3, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <Globe size={24} />,
    title: 'Websites Profissionais',
    desc: 'Sites institucionais elegantes e modernos com foco em autoridade de marca.'
  },
  {
    icon: <Layout size={24} />,
    title: 'Landing Pages',
    desc: 'Páginas otimizadas para conversão com design focado no seu produto.'
  },
  {
    icon: <Settings size={24} />,
    title: 'Sistemas Web',
    desc: 'Desenvolvimento de aplicações robustas sob medida para seu negócio.'
  },
  {
    icon: <Activity size={24} />,
    title: 'Automações',
    desc: 'Transformação de processos manuais em robôs que economizam tempo e dinheiro.'
  },
  {
    icon: <LinkIcon size={24} />,
    title: 'Integrações API',
    desc: 'Conectamos seu sistema com qualquer serviço externo via APIs seguras.'
  },
  {
    icon: <BarChart3 size={24} />,
    title: 'Dashboards',
    desc: 'Visualização de dados complexos em painéis simples e intuitivos.'
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Manutenção',
    desc: 'Melhorias constantes, segurança e suporte para sistemas existentes.'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 bg-white/[0.02] relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            Serviços <span className="neon-text">&</span> Soluções
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/50 max-w-2xl mx-auto"
          >
            Ofereço uma gama completa de serviços para impulsionar sua presença digital 
            e otimizar suas operações internas com tecnologia de ponta.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 group relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-24 h-24 bg-cyber-blue/5 -mr-12 -mt-12 rounded-full blur-2xl group-hover:bg-cyber-blue/20 transition-all" />
               
               <div className="text-cyber-blue mb-6 p-4 bg-white/5 inline-block rounded-xl group-hover:neon-border transition-all">
                  {service.icon}
               </div>
               
               <h3 className="text-xl font-bold mb-4">{service.title}</h3>
               <p className="text-white/50 text-sm leading-relaxed">
                  {service.desc}
               </p>
               
               <div className="mt-8 flex justify-end">
                  <div className="w-8 h-[1px] bg-white/10 group-hover:w-16 group-hover:bg-cyber-blue transition-all" />
               </div>
            </motion.div>
          ))}
          
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             className="glass-card p-8 flex flex-col items-center justify-center text-center bg-cyber-blue/10 border-cyber-blue/20"
          >
             <h3 className="text-2xl font-black mb-4">Tem um projeto customizado?</h3>
             <p className="text-sm text-white/70 mb-6">Vamos conversar sobre como posso te ajudar especificamente.</p>
             <a href="#contact" className="px-6 py-2 bg-cyber-blue text-black font-bold rounded-full">
                MEU CONTATO
             </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
