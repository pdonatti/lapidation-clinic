import { Button } from './ui/button';
import { Calendar, Phone, Mail } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export function ContactForm() {
  return (
    <section id="contato" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <AnimatedSection direction="left" className="space-y-6 md:space-y-8">
            <div className="space-y-3 md:space-y-4">
              <span className="inline-block px-3 md:px-4 py-1.5 md:py-2 bg-primary/10 text-primary rounded-full text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase">
                Comece Agora
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-wide">
                Sua Transformação Começa Aqui
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                Atendimento 100% online. Agende uma avaliação estratégica e descubra o protocolo ideal para sua evolução.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="tracking-wide mb-1 uppercase text-sm">Contato</h4>
                  <p className="text-muted-foreground">
                    (19) 97101-3748
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="tracking-wide mb-1 uppercase text-sm">E-mail</h4>
                  <p className="text-muted-foreground">
                    contato@lapidationclinic.com.br
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="tracking-wide mb-1 uppercase text-sm">Horário</h4>
                  <p className="text-muted-foreground">
                    Seg - Sex: 8h às 17h<br />
                    Sábado: 8h às 12h
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right - Form */}
          <AnimatedSection direction="right" className="bg-[#f5f3f0] rounded-sm p-8 md:p-10">
            <form className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm tracking-[0.1em] uppercase">
                  Nome Completo
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-4 py-3 rounded-sm border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Digite seu nome"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm tracking-[0.1em] uppercase">
                  Telefone
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="w-full px-4 py-3 rounded-sm border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="(19) 9 9999-9999"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm tracking-[0.1em] uppercase">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-4 py-3 rounded-sm border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="seu@email.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="goal" className="text-sm tracking-[0.1em] uppercase">
                  Objetivo
                </label>
                <select
                  id="goal"
                  className="w-full px-4 py-3 rounded-sm border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Selecione seu objetivo</option>
                  <option>Emagrecimento</option>
                  <option>Definição Corporal</option>
                  <option>Alta Performance</option>
                  <option>Transformação Completa</option>
                  <option>Outro</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm tracking-[0.1em] uppercase">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-sm border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Conte mais sobre seus objetivos..."
                />
              </div>

              <Button type="submit" size="lg" className="w-full tracking-[0.2em] rounded-sm h-12 uppercase">
                Iniciar Avaliação
              </Button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
