import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, Phone } from 'lucide-react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate form submission
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-[#0a0a0a] relative">
      {/* Purple accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Contato</span>
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full neon-glow"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Entre em contato para discutir projetos ou oportunidades
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white mb-6">Vamos conversar!</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Estou sempre aberto a novos desafios e oportunidades. Se você tem um projeto
              em mente ou quer apenas bater um papo sobre tecnologia, sinta-se à vontade
              para entrar em contato.
            </p>

            {/* Contact Details */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                  <Mail className="text-purple-400" size={20} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="text-gray-300">rnishimotoyudi123@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                  <Phone className="text-purple-400" size={20} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Telefone</p>
                  <p className="text-gray-300">+55 (67) 99328-5718</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-gray-400 mb-4">Redes Sociais</p>
              <div className="flex gap-4">
                <a
                  href="https://github.com/AdriYNishimoto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-[#111111] border border-purple-500/20 rounded-lg flex items-center justify-center hover:bg-purple-500/10 transition-all neon-glow-hover group"
                >
                  <Github className="text-gray-400 group-hover:text-purple-400 transition-colors" size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/adriano-nishimoto/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-[#111111] border border-purple-500/20 rounded-lg flex items-center justify-center hover:bg-purple-500/10 transition-all neon-glow-hover group"
                >
                  <Linkedin className="text-gray-400 group-hover:text-purple-400 transition-colors" size={24} />
                </a>
                <a
                  href="mailto:rnishimotoyudi123@gmail.com"
                  className="w-14 h-14 bg-[#111111] border border-purple-500/20 rounded-lg flex items-center justify-center hover:bg-purple-500/10 transition-all neon-glow-hover group"
                >
                  <Mail className="text-gray-400 group-hover:text-purple-400 transition-colors" size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-[#111111] border border-purple-500/20 rounded-xl p-8 neon-glow-hover">
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black border border-purple-500/30 rounded-lg text-gray-300 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black border border-purple-500/30 rounded-lg text-gray-300 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-300 mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-black border border-purple-500/30 rounded-lg text-gray-300 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  placeholder="Sua mensagem..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg neon-glow transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Enviando...</span>
                  </>
                ) : status === 'sent' ? (
                  <>
                    <span>✓ Mensagem Enviada!</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Enviar Mensagem</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}