import { AnimatedSection } from './AnimatedSection';
import beforeFemale from '@/imports/ChatGPT_Image_12_de_mai._de_2026__14_51_59.png';
import afterFemale from '@/imports/ChatGPT_Image_12_de_mai._de_2026__14_40_09.png';
import beforeMale from '@/imports/ChatGPT_Image_12_de_mai._de_2026__14_40_12.png';
import afterMale from '@/imports/ChatGPT_Image_12_de_mai._de_2026__14_43_16.png';

export function BeforeAfter() {
  const cases = [
    {
      id: 1,
      protocol: 'Protocolo de Emagrecimento Estratégico',
      before: beforeFemale,
      after: afterFemale,
      result: '-15kg em 90 dias'
    },
    {
      id: 2,
      protocol: 'Definição Corporal e Performance',
      before: beforeMale,
      after: afterMale,
      result: 'Transformação 360°'
    },
  ];

  return (
    <section id="resultados" className="py-20 md:py-32 bg-[#f5f3f0]">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
          <span className="inline-block px-3 md:px-4 py-1.5 md:py-2 bg-primary/10 text-primary rounded-full text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase">
            Transformações Reais
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-wide px-4">
            Resultados Que Inspiram
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed px-4">
            Cada evolução conta uma história de dedicação, estratégia e transformação completa
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cases.map((item, index) => (
            <AnimatedSection key={item.id} delay={index * 0.2}>
              <div className="bg-white rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={item.before}
                      alt="Antes"
                      className="w-full h-48 md:h-72 object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-center py-2 md:py-3 text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase">
                      Antes
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={item.after}
                      alt="Depois"
                      className="w-full h-48 md:h-72 object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-primary text-white text-center py-2 md:py-3 text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase">
                      Depois
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-6 space-y-1 md:space-y-2">
                  <p className="text-xs md:text-sm text-muted-foreground tracking-wider uppercase">{item.result}</p>
                  <h3 className="tracking-wide text-base md:text-lg">{item.protocol}</h3>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground tracking-wide">
            *Resultados podem variar de acordo com o metabolismo e comprometimento individual
          </p>
        </div>
      </div>
    </section>
  );
}
