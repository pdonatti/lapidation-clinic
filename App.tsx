import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { Header } from './components/Header';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Protocols } from './pages/Protocols';
import { Products } from './pages/Products';
import { Contact } from './pages/Contact';
import logo from '@/imports/logo_sem_fundo.png';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-background">
        <Header
          isMenuOpen={isMenuOpen}
          onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/protocolos" element={<Protocols />} />
            <Route path="/produtos" element={<Products />} />
            <Route path="/contato" element={<Contact />} />
          </Routes>
        </main>

        <footer className="border-t bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-6">
                <img
                  src={logo}
                  alt="Lapidation Clinic"
                  className="h-28 md:h-36 w-auto object-contain"
                />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Seu corpo não precisa mudar. Precisa ser lapidado.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="tracking-wider uppercase">Institucional</h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li><Link to="/sobre" className="hover:text-primary transition-colors">Sobre a Lapidation</Link></li>
                  <li><Link to="/sobre" className="hover:text-primary transition-colors">Metodologia</Link></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Blog Wellness</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="tracking-wider uppercase">Protocolos</h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li><Link to="/protocolos" className="hover:text-primary transition-colors">Emagrecimento</Link></li>
                  <li><Link to="/protocolos" className="hover:text-primary transition-colors">Definição Corporal</Link></li>
                  <li><Link to="/protocolos" className="hover:text-primary transition-colors">Alta Performance</Link></li>
                  <li><Link to="/produtos" className="hover:text-primary transition-colors">Produtos</Link></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="tracking-wider uppercase">Contato</h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>contato@lapidationclinic.com.br</li>
                  <li>(19) 97101-3748</li>
                  <li>Seg-Sex: 8h às 17h</li>
                  <li>Sáb: 8h às 12h</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground tracking-wider">
              <p>&copy; 2026 LAPIDATION CLINIC. TODOS OS DIREITOS RESERVADOS.</p>
            </div>
          </div>
        </footer>

        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
}
