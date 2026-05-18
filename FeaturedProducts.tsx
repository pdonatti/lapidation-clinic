import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { Link } from 'react-router';
import multiVitaminasHomem from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_21_36.png';
import coenzimaQ10 from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_24_22.png';
import multiVitaminasMulher from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_31_47-1.png';
import inibidorApetite from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_36_39-1.png';

const featuredProducts = [
  {
    id: 1,
    name: 'Lapidation Clinic Multi Vitaminas Homem',
    description: 'Fórmula completa com vitaminas e minerais essenciais que auxiliam no funcionamento do organismo masculino',
    image: multiVitaminasHomem,
  },
  {
    id: 2,
    name: 'Clinic Coenzima Q10',
    description: 'Antioxidante poderoso que auxilia na produção de energia celular e contribui para a saúde do coração',
    image: coenzimaQ10,
  },
  {
    id: 3,
    name: 'Clinic Multi Vitaminas Mulher',
    description: 'Fórmula completa que promove energia, imunidade, equilíbrio hormonal e qualidade de vida',
    image: multiVitaminasMulher,
  },
  {
    id: 4,
    name: 'Clinic Inibidor de Apetite',
    description: 'Fórmula avançada com ativos naturais que auxiliam no controle da fome e promovem saciedade',
    image: inibidorApetite,
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
          <span className="inline-block px-3 md:px-4 py-1.5 md:py-2 bg-primary/10 text-primary rounded-full text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase">
            Protocolos Complementares
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-wide px-4">
            Protocolos que continuam além da consulta
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-base md:text-lg leading-relaxed px-4">
            Produtos selecionados para complementar o processo de emagrecimento, definição corporal e performance com mais praticidade, constância e resultado.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-12">
          {featuredProducts.map((product, index) => (
            <AnimatedSection key={product.id} delay={index * 0.1}>
              <div className="group bg-[#f5f3f0] rounded-sm overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="aspect-[4/5] overflow-hidden flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-lg tracking-wide">{product.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                  <Link
                    to="/produtos"
                    className="inline-flex items-center gap-2 text-sm tracking-wider text-primary hover:gap-3 transition-all"
                  >
                    Ver detalhes
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/produtos"
            className="inline-flex h-12 md:h-14 items-center justify-center gap-2 rounded-sm border-2 border-primary px-8 md:px-12 hover:bg-primary hover:text-primary-foreground transition-colors tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs md:text-sm"
          >
            Ver todos os produtos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
