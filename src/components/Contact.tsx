import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Github, Linkedin, MessageSquare, Mail, MapPin, Instagram, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    tipo: 'Projeto',
    mensagem: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { nome, email, tipo, mensagem } = formData;
    
    const text = `Olá, Manoel! Vim pelo seu portfólio.

Nome: ${nome}
E-mail: ${email}
Tipo de contato: ${tipo}
Mensagem: ${mensagem}

Gostaria de conversar com você.`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/5592981395614?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6"
          >
            Vamos Iniciar um <br />
            <span className="text-cyber-blue">Novo Desafio?</span>
          </motion.h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Estou sempre aberto a oportunidades de projetos inovadores e parcerias estratégicas.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Info Card */}
          <div className="lg:col-span-1 space-y-6">
             <div className="glass-card p-8 neon-border">
                <h3 className="font-bold text-xl mb-8">Informações de Contato</h3>
                
                <div className="space-y-6">
                   <a href="mailto:dev.florencio98@gmail.com" className="flex items-center gap-4 group">
                      <div className="p-3 bg-white/5 rounded-xl group-hover:text-cyber-blue transition-colors">
                         <Mail size={20} />
                      </div>
                      <div>
                         <p className="text-xs text-white/40 uppercase">Email</p>
                         <p className="text-sm font-medium">dev.florencio98@gmail.com</p>
                      </div>
                   </a>

                   <a href="https://wa.me/5592981395614" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                      <div className="p-3 bg-white/5 rounded-xl group-hover:text-cyber-blue transition-colors">
                         <Phone size={20} />
                      </div>
                      <div>
                         <p className="text-xs text-white/40 uppercase">WhatsApp</p>
                         <p className="text-sm font-medium">+55 92 98139-5614</p>
                      </div>
                   </a>

                   <div className="flex items-center gap-4">
                      <div className="p-3 bg-white/5 rounded-xl text-cyber-blue">
                         <MapPin size={20} />
                      </div>
                      <div>
                         <p className="text-xs text-white/40 uppercase">Localização</p>
                         <p className="text-sm font-medium">Itapema / SC (Remote / Global)</p>
                      </div>
                   </div>
                </div>

                <div className="mt-12 flex flex-wrap gap-4">
                   <motion.a 
                     whileHover={{ y: -5 }}
                     href="https://github.com/Manoel-Florencio" 
                     target="_blank"
                     rel="noreferrer"
                     className="p-4 glass-card hover:bg-cyber-blue hover:text-black transition-all"
                   >
                      <Github size={20} />
                   </motion.a>
                   <motion.a 
                     whileHover={{ y: -5 }}
                     href="https://www.linkedin.com/in/manoel-florêncio" 
                     target="_blank"
                     rel="noreferrer"
                     className="p-4 glass-card hover:bg-cyber-blue hover:text-black transition-all"
                   >
                      <Linkedin size={20} />
                   </motion.a>
                   <motion.a 
                     whileHover={{ y: -5 }}
                     href="https://www.instagram.com/manoell_florencio" 
                     target="_blank"
                     rel="noreferrer"
                     className="p-4 glass-card hover:bg-cyber-blue hover:text-black transition-all"
                   >
                      <Instagram size={20} />
                   </motion.a>
                </div>
                
                <div className="mt-8 pt-8 border-t border-white/5">
                  <motion.a 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href="https://wa.me/5592981395614?text=Olá,%20Manoel!%20Vi%20seu%20portfólio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto%20ou%20oportunidade."
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-4 glass-card text-cyber-blue border-cyber-blue/30 hover:bg-cyber-blue/10 transition-all font-bold"
                  >
                    <MessageSquare size={18} /> Falar no WhatsApp
                  </motion.a>
                </div>
             </div>
             
             <div className="glass-card p-8 bg-green-500/5 border-green-500/20 text-center">
                <div className="text-xs text-green-400 font-mono mb-2 animate-pulse flex items-center justify-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-green-400" />
                   ESTADO: DISPONÍVEL
                </div>
                <p className="text-sm font-bold">Aceitando Novos Projetos</p>
             </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
             <div className="glass-card p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                   <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-xs font-mono text-white/50 uppercase">Nome</label>
                         <input 
                           required
                           type="text" 
                           name="nome"
                           value={formData.nome}
                           onChange={handleChange}
                           placeholder="Digite seu nome"
                           className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-cyber-blue transition-colors"
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-mono text-white/50 uppercase">Email</label>
                         <input 
                           required
                           type="email" 
                           name="email"
                           value={formData.email}
                           onChange={handleChange}
                           placeholder="seu@email.com"
                           className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-cyber-blue transition-colors"
                         />
                      </div>
                   </div>
                   
                   <div className="space-y-2">
                      <label className="text-xs font-mono text-white/50 uppercase">Tipo de contato</label>
                      <select 
                        name="tipo"
                        value={formData.tipo}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-cyber-blue transition-colors appearance-none"
                      >
                         <option value="Projeto" className="bg-cyber-navy">Projeto</option>
                         <option value="Oportunidade de trabalho" className="bg-cyber-navy">Oportunidade de trabalho</option>
                         <option value="Parceria" className="bg-cyber-navy">Parceria</option>
                         <option value="Outro" className="bg-cyber-navy">Outro</option>
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-xs font-mono text-white/50 uppercase">Mensagem</label>
                      <textarea 
                        required
                        rows={5}
                        name="mensagem"
                        value={formData.mensagem}
                        onChange={handleChange}
                        placeholder="Escreva sua mensagem aqui..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-cyber-blue transition-colors resize-none"
                      />
                   </div>

                   <motion.button 
                     whileHover={{ scale: 1.02 }}
                     whileTap={{ scale: 0.98 }}
                     type="submit"
                     className="w-full btn-primary py-5 flex items-center justify-center gap-3 font-black tracking-[0.2em]"
                   >
                      ENVIAR MENSAGEM <Send size={20} />
                   </motion.button>
                </form>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
