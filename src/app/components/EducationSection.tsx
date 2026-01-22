import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const education = [
  {
    icon: GraduationCap,
    type: 'Graduação',
    title: 'Engenharia de Software',
    institution: 'FIAP - Faculdade de Informática e Administração Paulista',
    period: '2022 - 2026',
    description: 'Formação completa em desenvolvimento de software, algoritmos e estruturas de dados.',
  },
  {
    icon: GraduationCap,
    type: 'Tecnico',
    title: 'Tecnico em Desenvolvimento de Sistemas',
    institution: 'Senac Hub Academy',
    period: '2024 - 2025',
    description: 'Formação em desenvolvimento de sistemas, algoritmos e estruturas de dados.',
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-20 bg-[#0a0a0a] relative">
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
            <span className="gradient-text">Formação</span>
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full neon-glow"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Educação contínua e certificações que validam conhecimento técnico
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-purple-500/50 via-purple-500/30 to-transparent"></div>

            <div className="space-y-12">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                >
                  {/* Card */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <div className="bg-[#111111] border border-purple-500/20 rounded-xl p-6 neon-glow-hover group">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-purple-500/20 transition-colors">
                          <item.icon className="text-purple-400" size={24} />
                        </div>
                        <div>
                          <span className="text-purple-400 text-sm">{item.type}</span>
                          <h3 className="text-white mt-1">{item.title}</h3>
                        </div>
                      </div>
                      <p className="text-gray-300 mb-2">{item.institution}</p>
                      <p className="text-purple-400 text-sm mb-3">{item.period}</p>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-500 rounded-full neon-glow z-10"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}