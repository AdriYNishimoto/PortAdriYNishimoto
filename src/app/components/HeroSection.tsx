import { motion } from 'motion/react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import characterImage from '../../assets/perso3d.png';
import heroBgImage from '../../assets/hero-bg.jpg';

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative led-background bg-black overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgImage}
          alt="Cyberpunk Background"
          className="w-full h-full object-cover opacity-60 blur-[2px]"
        />
        <div className="absolute inset-0 bg-black/70"></div> {/* Shading overlay */}
      </div>

      {/* Animated background gradient - kept for extra ambience */}
      <div className="absolute inset-0 opacity-30 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block mb-4 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full"
            >
              <span className="text-purple-400">Desenvolvedor Full Stack</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 gradient-text leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Software em
              <br />
              Produção
            </motion.h1>

            <motion.p
              className="text-lg text-gray-400 mb-8 max-w-xl leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Criação de aplicações Full Stack escaláveis, seguras e eficientes, utilizando boas práticas de arquitetura e desenvolvimento.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a
                href="#projects"
                className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg neon-glow-hover transition-all"
              >
                Ver Projetos
              </a>
              <a
                href="#contact"
                className="px-8 py-3 bg-transparent border border-purple-500 text-purple-400 hover:bg-purple-500/10 rounded-lg transition-all"
              >
                Entrar em Contato
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href="https://github.com/AdriYNishimoto"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-purple-600 rounded-lg transition-all neon-glow-hover"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/adriano-nishimoto/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-purple-600 rounded-lg transition-all neon-glow-hover"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:rnishimotoyudi123@gmail.com"
                className="w-12 h-12 flex items-center justify-center bg-gray-800 hover:bg-purple-600 rounded-lg transition-all neon-glow-hover"
              >
                <Mail size={20} />
              </a>
            </motion.div>
          </motion.div>


          {/* Character Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Glow effect behind character */}
              <div className="absolute inset-0 bg-purple-500/30 blur-3xl rounded-full scale-110 z-0"></div>
              <motion.img
                src={characterImage}
                alt="Character 3D"
                className="relative z-10 w-full max-w-md lg:max-w-lg drop-shadow-2xl"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-purple-400"
          >
            <ArrowDown size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}