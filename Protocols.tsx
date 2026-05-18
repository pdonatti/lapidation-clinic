import { TrendingDown, Zap, Target, Flame } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { motion } from 'motion/react';

const protocols = [
  {
    icon: TrendingDown,
    title: 'Emagrecimento Estratégico',
    description: 'Protocolo completo para perda de gordura de forma sustentável e saudável.',
    features: [
      'Análise corporal detalhada',
      'Plano nutricional personalizado',
      'Procedimentos estéticos específicos',
      'Suplementação Lapidation',
      'Acompanhamento semanal'
    ]
  },
  {
    icon: Zap,
    title: 'Definição Corporal',
    description: 'Transforme seu corpo com definição muscular e redução de medidas.',
    features: [
      'Modelagem corporal avançada',
      'Tonificação e firmeza',
      'Tratamentos de alta tecnologia',
      'Protocolo de performance',
      'Resultados em 90 dias'
    ]
  },
  {
    icon: Target,
    title: 'Alta Performance',
    description: 'Maximize sua energia, disposição e performance física no dia a dia.',
    features: [
      'Otimização metabólica',
      'Aumento de energia',
      'Melhora da composição corporal',
      'Longevidade e bem-estar',
      'Coaching de lifestyle'
    ]
  },
  {
    icon: Flame,
    title: 'Transformação 360°',
    description: 'Programa completo que une todos os pilares para resultados excepcionais.',
    features: [
      'Emagrecimento + Definição',
      'Nutrição estratégica',
      'Suplementação premium',
      'Mindset e hábitos',
      'Acompanhamento exclusivo'
    ]
  }
];

export function Protocols() {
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
              Nossos Protocolos
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl tracking-wide"
            >
              METODOLOGIA LAPIDATION
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              Protocolos exclusivos desenvolvidos para transformação real, sustentável e estratégica
            </motion.p>
          </div>
        </div>
      </section>

      {/* Protocolos */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {protocols.map((protocol, index) => (
              <AnimatedSection key={index} delay={index * 0.15}>
                <div className="bg-[#f5f3f0] rounded-sm p-8 md:p-10 space-y-6 hover:shadow-xl transition-shadow">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <protocol.icon className="h-8 w-8 text-primary" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl tracking-wide">{protocol.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {protocol.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border">
                    <p className="text-sm tracking-wider uppercase text-muted-foreground">
                      O que está incluído:
                    </p>
                    <ul className="space-y-2">
                      {protocol.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg
                            className="h-5 w-5 text-primary flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl tracking-wide">
              Pronto Para Começar?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Agende uma avaliação estratégica e descubra qual protocolo é ideal para você
            </p>
            <div className="pt-4">
              <a
                href="/contato"
                className="inline-flex h-14 items-center gap-2 rounded-sm bg-white px-10 text-primary hover:bg-white/90 transition-colors tracking-[0.2em] uppercase text-sm"
              >
                Agendar Avaliação
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
