import { motion } from 'motion/react';
import {
  SiJavascript, SiReact, SiTailwindcss,
  SiDotnet, SiPython, SiNodedotjs,
  SiPostgresql, SiMysql, SiMongodb,
  SiGit, SiDocker
} from 'react-icons/si';
import {
  FaServer, FaTachometerAlt,
  FaProjectDiagram, FaCubes,
  FaPuzzlePiece
} from 'react-icons/fa';
import { TbBrandCSharp } from 'react-icons/tb';

const technologies = {
  'Frontend': [
    { name: 'Javascript', icon: <SiJavascript className="text-yellow-400" /> },
    { name: 'React', icon: <SiReact className="text-blue-400" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-400" /> },
  ],
  'Backend': [
    { name: 'C#', icon: <TbBrandCSharp className="text-purple-600" /> },
    { name: '.NET', icon: <SiDotnet className="text-purple-500" /> },
    { name: 'APIs RESTful', icon: <FaServer className="text-green-500" /> },
    { name: 'Python', icon: <SiPython className="text-blue-500" /> },
    { name: 'Node.js', icon: <SiNodedotjs className="text-green-600" /> },
  ],
  'Banco de Dados': [
    { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-400" /> },
    { name: 'MySQL', icon: <SiMysql className="text-orange-500" /> },
    { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },
    { name: 'Otimização de Consultas', icon: <FaTachometerAlt className="text-red-500" /> },
  ],
  'Arquitetura': [
    { name: 'Design de Sistemas', icon: <FaProjectDiagram className="text-indigo-400" /> },
    { name: 'Microsserviços', icon: <FaCubes className="text-pink-500" /> },
  ],
  'DevOps / Ferramentas': [
    { name: 'Git', icon: <SiGit className="text-orange-600" /> },
    { name: 'Docker', icon: <SiDocker className="text-blue-500" /> },
    { name: 'Integração de Sistemas', icon: <FaPuzzlePiece className="text-yellow-500" /> },
  ],
};

export function TechnologiesSection() {
  return (
    <section id="tech" className="py-20 bg-black relative led-background">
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
            <span className="gradient-text">Tecnologias</span>
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full neon-glow"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Stack moderna de desenvolvimento com as melhores ferramentas do mercado
          </p>
        </motion.div>

        <div className="grid gap-12">
          {Object.entries(technologies).map(([category, techs], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-purple-400 mb-6 text-center">{category}</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {techs.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-[#111111] border border-purple-500/20 rounded-xl p-6 text-center neon-glow-hover cursor-pointer group w-36 h-36 flex flex-col items-center justify-center"
                  >
                    <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">
                      {tech.icon}
                    </div>
                    <p className="text-gray-300 text-sm group-hover:text-purple-400 transition-colors">
                      {tech.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}