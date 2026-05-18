import { ContactForm } from '../components/ContactForm';
import { Phone, Mail, Instagram } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { motion } from 'motion/react';

export function Contact() {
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
              Contato
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl tracking-wide"
            >
              VAMOS CONVERSAR
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              Atendimento 100% online. Estamos prontos para iniciar sua jornada de transformação
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Informações Adicionais */}
      <section className="py-20 bg-[#f5f3f0]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <AnimatedSection delay={0.1}>
                <div className="bg-white p-8 rounded-sm space-y-4">
                  <Phone className="h-10 w-10 text-primary" />
                  <h3 className="text-xl tracking-wide">Telefone</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    WhatsApp: (19) 97101-3748<br />
                    <br />
                    Atendimento rápido via WhatsApp
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="bg-white p-8 rounded-sm space-y-4">
                  <Mail className="h-10 w-10 text-primary" />
                  <h3 className="text-xl tracking-wide">E-mail</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    contato@lapidationclinic.com.br<br />
                    comercial@lapidationclinic.com<br />
                    <br />
                    Respondemos em até 24h
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <div className="bg-white p-8 rounded-sm space-y-4">
                  <Instagram className="h-10 w-10 text-primary" />
                  <h3 className="text-xl tracking-wide">Redes Sociais</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    @lapidationclinic<br />
                    <br />
                    Acompanhe transformações reais,<br />
                    dicas e conteúdo exclusivo
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
