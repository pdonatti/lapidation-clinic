import { useState } from 'react';
import { motion } from 'motion/react';
import { AnimatedSection } from '../components/AnimatedSection';
import { ChevronDown, Check } from 'lucide-react';
import multiVitaminasHomem from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_21_36.png';
import coenzimaQ10 from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_24_22.png';
import multiVitaminasMulher from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_31_47-1.png';
import wheyProtein from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_33_31-1.png';
import inibidorApetite from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_36_39-1.png';
import creatina from '@/imports/ChatGPT_Image_14_de_mai._de_2026__16_47_03-1.png';

const products = [
  {
    id: 1,
    name: 'Lapidation Clinic Multi Vitaminas Homem',
    category: 'Suplementação Vitamínica',
    image: multiVitaminasHomem,
    description: 'Fórmula completa com vitaminas e minerais essenciais que auxiliam no funcionamento do organismo masculino, promovendo mais energia, imunidade, disposição e qualidade de vida.',
    benefits: [
      'Fortalece a imunidade',
      'Mais energia e disposição',
      'Desempenho físico e mental',
      'Saúde hormonal e equilíbrio',
      'Foco e concentração',
      'Saúde do coração e do sistema'
    ],
    info: [
      '60 cápsulas',
      'Uso oral',
      '1 cápsula ao dia'
    ],
    usage: 'Ingerir 1 cápsula ao dia ou conforme orientação profissional.'
  },
  {
    id: 2,
    name: 'Clinic Coenzima Q10',
    category: 'Antioxidantes e Energia Celular',
    image: coenzimaQ10,
    description: 'A Coenzima Q10 é um antioxidante poderoso que auxilia na produção de energia celular, protege contra os radicais livres e contribui para a saúde do coração.',
    benefits: [
      'Auxilia na produção de energia',
      'Ação antioxidante',
      'Contribui para a saúde do coração'
    ],
    info: [
      '60 cápsulas',
      '100mg por cápsula'
    ],
    usage: 'Ingerir 1 cápsula ao dia ou conforme orientação profissional.'
  },
  {
    id: 3,
    name: 'Clinic Multi Vitaminas Mulher',
    category: 'Suplementação Vitamínica',
    image: multiVitaminasMulher,
    description: 'Fórmula completa com vitaminas e minerais essenciais que auxiliam no funcionamento do organismo feminino, promovendo mais energia, imunidade, equilíbrio hormonal e qualidade de vida.',
    benefits: [
      'Saúde da pele, cabelos e unhas',
      'Equilíbrio hormonal',
      'Mais energia e disposição',
      'Imunidade e proteção',
      'Saúde óssea e muscular',
      'Bem-estar e vitalidade'
    ],
    info: [
      '60 cápsulas',
      'Uso oral',
      '1 cápsula ao dia'
    ],
    usage: 'Ingerir 1 cápsula ao dia ou conforme orientação profissional.'
  },
  {
    id: 4,
    name: 'Clinic Whey Protein Isolado e Hidrolisado',
    category: 'Proteínas e Recuperação',
    image: wheyProtein,
    description: 'Suplemento proteico premium desenvolvido para auxiliar na recuperação muscular, performance e ingestão de proteínas de alta qualidade.',
    benefits: [
      'Alta performance',
      'Auxilia na recuperação muscular',
      'Qualidade premium'
    ],
    info: [
      '900g',
      'Sabor morango',
      '24g de proteína por porção',
      '5,4g de BCAA por porção',
      'Zero adição de açúcares'
    ],
    usage: 'Diluir 30g em 200ml de água ou bebida de sua preferência. Consumir 1 a 2 vezes ao dia ou conforme orientação profissional.'
  },
  {
    id: 5,
    name: 'Clinic Inibidor de Apetite',
    category: 'Controle de Peso',
    image: inibidorApetite,
    description: 'Fórmula avançada com ativos naturais que auxiliam no controle da fome, promovendo saciedade e equilíbrio para o seu corpo.',
    benefits: [
      'Controle da fome e ansiedade',
      'Auxilia no emagrecimento',
      'Acelera o metabolismo',
      'Mais saciedade por mais tempo',
      'Redução da compulsão',
      'Mais energia e disposição'
    ],
    info: [
      '60 cápsulas',
      'Uso oral'
    ],
    usage: 'Ingerir 2 cápsulas 30 minutos antes das principais refeições ou conforme orientação profissional.'
  },
  {
    id: 6,
    name: 'Clinic Creatina Monohidratada',
    category: 'Performance e Força',
    image: creatina,
    description: 'Creatina monohidratada premium voltada para aumento de força, desempenho muscular e melhora da performance física.',
    benefits: [
      'Desempenho muscular',
      'Mais força e energia',
      'Pureza e qualidade'
    ],
    info: [
      '300g',
      'Uso oral'
    ],
    usage: 'Ingerir 3g ao dia ou conforme orientação profissional.'
  }
];

export function Products() {
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);

  const toggleProduct = (id: number) => {
    setExpandedProduct(expandedProduct === id ? null : id);
  };

  const handleContact = (productName: string) => {
    const phoneNumber = '5519971013748';
    const message = `Olá! Gostaria de falar com um especialista sobre o produto: ${productName}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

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
              Produtos Disponíveis
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl tracking-wide"
            >
              PROTOCOLOS COMPLEMENTARES
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              Produtos premium selecionados para potencializar seus resultados em emagrecimento, definição corporal e alta performance
            </motion.p>
          </div>
        </div>
      </section>

      {/* Products List */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-6">
            {products.map((product, index) => (
              <AnimatedSection key={product.id} delay={index * 0.1}>
                <div className="border border-border rounded-sm overflow-hidden bg-white hover:shadow-lg transition-shadow">
                  {/* Product Header - Always Visible */}
                  <div
                    onClick={() => toggleProduct(product.id)}
                    className="cursor-pointer p-6 md:p-8 flex items-center gap-6 hover:bg-[#f5f3f0]/30 transition-colors"
                  >
                    <div className="w-32 h-40 md:w-40 md:h-48 flex-shrink-0 rounded-sm overflow-hidden flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm text-primary tracking-wider uppercase mb-2">
                        {product.category}
                      </p>
                      <h3 className="text-xl md:text-2xl tracking-wide mb-2">
                        {product.name}
                      </h3>
                      <p className="text-sm md:text-base text-muted-foreground line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-6 w-6 text-primary transition-transform flex-shrink-0 ${
                        expandedProduct === product.id ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  {/* Expanded Content */}
                  {expandedProduct === product.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-border"
                    >
                      <div className="p-6 md:p-8 space-y-8 bg-[#f5f3f0]/20">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                          {/* Left Column */}
                          <div className="space-y-6">
                            <div>
                              <h4 className="text-sm tracking-[0.15em] uppercase text-primary mb-4">
                                Benefícios
                              </h4>
                              <ul className="space-y-3">
                                {product.benefits.map((benefit, i) => (
                                  <li key={i} className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                    <span className="text-sm md:text-base text-muted-foreground">
                                      {benefit}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-sm tracking-[0.15em] uppercase text-primary mb-4">
                                Informações do Produto
                              </h4>
                              <ul className="space-y-3">
                                {product.info.map((info, i) => (
                                  <li key={i} className="flex items-start gap-3">
                                    <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                                    <span className="text-sm md:text-base text-muted-foreground">
                                      {info}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Right Column */}
                          <div className="space-y-6">
                            <div>
                              <h4 className="text-sm tracking-[0.15em] uppercase text-primary mb-4">
                                Sugestão de Uso
                              </h4>
                              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                                {product.usage}
                              </p>
                            </div>

                            <div className="pt-6 border-t border-border/50">
                              <button
                                onClick={() => handleContact(product.name)}
                                className="w-full h-12 md:h-14 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors tracking-[0.2em] uppercase text-xs md:text-sm"
                              >
                                Falar com Especialista
                              </button>
                              <p className="text-xs text-center text-muted-foreground mt-4">
                                Nossos especialistas irão orientar sobre o melhor protocolo para você
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-wide">
              Transformação Completa
            </h2>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Os produtos Lapidation Clinic são parte de um protocolo integrado de emagrecimento, definição e performance. Fale com nossos especialistas para uma recomendação personalizada.
            </p>
            <button
              onClick={() => handleContact('Consultoria Personalizada')}
              className="inline-flex h-12 md:h-14 items-center justify-center gap-2 rounded-sm bg-white text-primary px-8 md:px-12 hover:bg-white/90 transition-colors tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs md:text-sm mt-6"
            >
              Agendar Consultoria
            </button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
