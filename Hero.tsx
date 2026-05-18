import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import heroBgMobile from '@/imports/ChatGPT_Image_15_de_mai._de_2026__13_59_12.png';
import heroBgDesktop from '@/imports/ChatGPT_Image_15_de_mai._de_2026__14_02_18.png';
import logo from '@/imports/logo_sem_fundo.png';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image - Mobile */}
      <div
        className="md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBgMobile})` }}
      >
        <div className="absolute inset-0 bg-white/60"></div>
      </div>

      {/* Background Image - Desktop */}
      <div
        className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url(${heroBgDesktop})` }}
      >
        <div className="absolute inset-0 bg-white/60"></div>
      </div>

      <div className="container mx-auto px-4 pt-8 pb-16 md:pt-12 md:pb-40 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 md:space-y-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <img
              src={logo}
              alt="Lapidation Clinic"
              className="h-56 md:h-80 w-auto object-contain"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 text-xs md:text-sm text-muted-foreground tracking-[0.15em] md:tracking-[0.3em] uppercase"
          >
            <span className="hidden sm:inline">Transformação • Performance • Evolução</span>
            <span className="sm:hidden">Transformação</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl tracking-wide leading-tight px-2"
          >
            SEU CORPO NÃO PRECISA MUDAR,
            <span className="block mt-2">PRECISA SER LAPIDADO</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4"
          >
            Protocolos exclusivos de emagrecimento, definição corporal e alta performance.
            Transformação estratégica de dentro para fora.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 pt-4 md:pt-6 px-4"
          >
            <a
              href="#contato"
              className="inline-flex h-12 md:h-14 items-center justify-center gap-2 rounded-sm bg-primary px-6 md:px-10 text-primary-foreground hover:bg-primary/90 transition-colors tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs md:text-sm"
            >
              Iniciar Transformação
              <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
            </a>
            <a
              href="#diferenciais"
              className="inline-flex h-12 md:h-14 items-center justify-center rounded-sm border border-foreground/20 px-6 md:px-10 hover:bg-foreground/5 transition-colors tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs md:text-sm"
            >
              Conhecer Protocolos
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
