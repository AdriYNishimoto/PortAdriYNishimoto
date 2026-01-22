import { motion } from 'motion/react';
import { Code2, Rocket, Target, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Código Limpo',
    description: 'Desenvolvimento com boas práticas e padrões de mercado',
  },
  {
    icon: Rocket,
    title: 'Performance',
    description: 'Otimização constante para melhor experiência do usuário',
  },
  {
    icon: Target,
    title: 'Foco em Soluções',
    description: 'Análise crítica para resolver problemas complexos',
  },
  {
    icon: Zap,
    title: 'Aprendizado Contínuo',
    description: 'Sempre atualizado com as tecnologias mais recentes',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#0a0a0a] relative">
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
            Sobre <span className="gradient-text">Mim</span>
          </h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full neon-glow"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-[#111111] border border-purple-500/20 rounded-2xl p-8 mb-12 neon-glow-hover"
          >
            <p className="text-gray-300 leading-relaxed mb-6">
              Sou Adriano Nishimoto, estudante de Engenharia de Software na FIAP e técnico em Desenvolvimento de Sistemas.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              Tenho experiência no desenvolvimento de APIs RESTful, aplicação de boas práticas de arquitetura de software, design patterns e modelagem de bancos de dados SQL Server, entregando soluções robustas e de fácil manutenção. Valorizo código bem estruturado, documentação clara e versionamento eficiente com Git e GitHub.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Estou em constante evolução, buscando aprendizado contínuo, desafios reais e colaboração com equipes multidisciplinares, com o objetivo de contribuir em projetos de alto impacto que gerem valor por meio da tecnologia.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="bg-[#111111] border border-purple-500/20 rounded-xl p-6 neon-glow-hover group"
              >
                <div className="w-14 h-14 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                  <item.icon className="text-purple-400" size={28} />
                </div>
                <h3 className="mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}