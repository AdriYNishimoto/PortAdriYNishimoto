import { motion } from 'motion/react';
import { Github } from 'lucide-react';

const projects = [
  {
    title: 'BlackjackProj',
    description: 'Um jogo de Blackjack desenvolvido em Javascript, oferecendo uma experiência clássica de cassino com interface interativa. BlackjackProj é uma implementação do famoso jogo de cartas Blackjack (também conhecido como 21). O jogo segue as regras tradicionais do cassino, permitindo que os jogadores testem suas habilidades contra o dealer.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/AdriYNishimoto/BlackjackProj',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Sistema Cadastral',
    description: 'Este projeto consiste em uma API REST desenvolvida em ASP.NET Core, voltada para o gerenciamento cadastral de Pessoas e Cidades. A aplicação segue boas práticas de desenvolvimento, utilizando arquitetura em camadas, Entity Framework Core e padrões de projeto para garantir organização, manutenibilidade e escalabilidade.',
    technologies: ['C#', 'Asp.net', 'Entity Framework', 'SQL Server'],
    github: 'https://github.com/AdriYNishimoto/SistemaCadastral',
    gradient: 'from-blue-500 to-purple-500',
  },
  {
    title: 'Tamagotchi Pokémon',
    description: 'Este projeto é uma aplicação inspirada no conceito de Tamagotchi, utilizando o universo Pokémon como tema. O objetivo é simular os cuidados básicos com um Pokémon virtual, permitindo interações como alimentar, cuidar, acompanhar status e evolução do personagem, de forma simples e interativa.',
    technologies: ['C#', 'Asp.net Core', 'PokeAPI'],
    github: 'https://github.com/AdriYNishimoto/TamagotchiPokemon',
    gradient: 'from-green-500 to-blue-500',
  },
  {
    title: 'PrintCalc3D',
    description: 'O PrintCalc 3D é um projeto desenvolvido para auxiliar no cálculo de custos de impressão 3D, permitindo estimar valores com base em parâmetros como tempo de impressão, consumo de filamento, custo por grama e outros fatores operacionais. O sistema tem como objetivo facilitar a precificação de peças impressas em 3D, sendo útil tanto para estudos quanto para quem trabalha ou pretende trabalhar com impressão 3D sob demanda. O projeto foca na lógica de cálculo, organização do código e clareza dos resultados apresentados ao usuário.',
    technologies: ['Python', 'PySide6'],
    github: 'https://github.com/AdriYNishimoto/PrintCalc3D',
    gradient: 'from-orange-500 to-red-500',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-black relative led-background">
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
            <span className="gradient-text">Projetos</span>
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full neon-glow"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Portfólio de projetos desenvolvidos com tecnologias modernas
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#111111] border border-purple-500/20 rounded-xl overflow-hidden neon-glow-hover group flex flex-col"
            >
              {/* Gradient Header */}
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors text-sm"
                  >
                    <Github size={18} />
                    <span>Código</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}