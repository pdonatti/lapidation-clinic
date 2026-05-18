import { Target, Zap, Award, TrendingUp } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

const features = [
  {
    icon: Target,
    title: 'Protocolos Estratégicos',
    description: 'Metodologia exclusiva com foco em resultados reais e mensuráveis através de análise individualizada.'
  },
  {
    icon: Zap,
    title: 'Alta Performance',
    description: 'Tecnologia de ponta aliada a ciência da longevidade para transformação acelerada e sustentável.'
  },
  {
    icon: Award,
    title: 'Experiência Premium',
    description: 'Atendimento exclusivo com acompanhamento personalizado em cada etapa da sua evolução.'
  },
  {
    icon: TrendingUp,
    title: 'Transformação 360°',
    description: 'Abordagem completa que une emagrecimento, definição corporal, nutrição e mudança de lifestyle.'
  }
];

export function WhyChooseUs() {
  return (
    <section id="diferenciais" className="py-20 md:py-32 bg-gradient-to-br from-primary to-primary/90 text-white">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
          <span className="inline-block px-3 md:px-4 py-1.5 md:py-2 bg-white/20 text-white rounded-full text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase">
            Metodologia Lapidation
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-wide px-4">
            Além dos Procedimentos
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto text-base md:text-lg leading-relaxed px-4">
            Uma experiência completa de transformação, performance e evolução pessoal
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 md:p-8 space-y-3 md:space-y-4 hover:bg-white/20 transition-colors">
                <div className="h-12 w-12 md:h-16 md:w-16 rounded-full bg-white/20 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 md:h-8 md:w-8" />
                </div>
                <h3 className="text-lg md:text-xl tracking-wide">{feature.title}</h3>
                <p className="text-white/80 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-16 text-center px-4">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 sm:gap-8 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-full px-6 sm:px-8 py-6 sm:py-4 max-w-full">
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-light">+2.500</p>
              <p className="text-xs sm:text-sm text-white/80 tracking-wide uppercase">Transformações</p>
            </div>
            <div className="w-12 h-px sm:w-px sm:h-12 bg-white/20"></div>
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-light">97%</p>
              <p className="text-xs sm:text-sm text-white/80 tracking-wide uppercase">Resultados</p>
            </div>
            <div className="w-12 h-px sm:w-px sm:h-12 bg-white/20"></div>
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-light">Premium</p>
              <p className="text-xs sm:text-sm text-white/80 tracking-wide uppercase">Experiência</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
