import { Award, Target, Users, Sparkles } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { motion } from 'motion/react';

export function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f3f0] to-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm tracking-[0.2em] uppercase"
            >
              Sobre Nós
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl tracking-wide"
            >
              A LAPIDATION CLINIC
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              Muito mais que uma clínica. Uma experiência completa de transformação,
              performance e evolução pessoal.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <AnimatedSection className="space-y-6">
              <h2 className="text-3xl md:text-4xl tracking-wide">Nossa Filosofia</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A Lapidation Clinic nasceu da necessidade de ir além dos procedimentos estéticos tradicionais.
                Acreditamos que seu corpo não precisa mudar, precisa ser lapidado, transformado e elevado ao seu melhor potencial.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nosso posicionamento é premium e estratégico, focado em emagrecimento, definição corporal,
                performance e mudança de estilo de vida. Trabalhamos a transformação de dentro para fora,
                com foco em resultados reais, constância e alta performance física.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatedSection delay={0.1}>
                <div className="bg-[#f5f3f0] p-8 rounded-sm space-y-4">
                  <Award className="h-12 w-12 text-primary" />
                  <h3 className="text-xl tracking-wide">Experiência Premium</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Atendimento exclusivo e personalizado para um público que valoriza excelência,
                    resultado e percepção de marca.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="bg-[#f5f3f0] p-8 rounded-sm space-y-4">
                  <Target className="h-12 w-12 text-primary" />
                  <h3 className="text-xl tracking-wide">Metodologia Única</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Protocolos exclusivos que aliam tecnologia de ponta, ciência e acompanhamento
                    estratégico em cada etapa.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="bg-[#f5f3f0] p-8 rounded-sm space-y-4">
                  <Users className="h-12 w-12 text-primary" />
                  <h3 className="text-xl tracking-wide">Equipe Especializada</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Profissionais altamente qualificados, conectados ao universo wellness,
                    longevidade e alta performance.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.4}>
                <div className="bg-[#f5f3f0] p-8 rounded-sm space-y-4">
                  <Sparkles className="h-12 w-12 text-primary" />
                  <h3 className="text-xl tracking-wide">Transformação 360°</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Uma jornada completa que trabalha corpo, mente e estilo de vida para
                    resultados sustentáveis.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl tracking-wide">
              O Que Nos Diferencia
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Não somos uma clínica comum. Somos um ecossistema completo de transformação,
              unindo procedimentos estratégicos, suplementação de alta performance e
              acompanhamento personalizado para resultados excepcionais.
            </p>
            <div className="pt-8">
              <a
                href="/contato"
                className="inline-flex h-14 items-center gap-2 rounded-sm bg-white px-10 text-primary hover:bg-white/90 transition-colors tracking-[0.2em] uppercase text-sm"
              >
                Conheça Nossos Protocolos
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
