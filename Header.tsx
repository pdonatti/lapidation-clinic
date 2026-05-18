import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Link, useLocation } from 'react-router';

interface HeaderProps {
  isMenuOpen: boolean;
  onMenuToggle: () => void;
}

export function Header({ isMenuOpen, onMenuToggle }: HeaderProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-primary' : '';
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 relative">
        <div className="flex h-16 md:h-20 items-center justify-between w-full">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 mx-auto">
            <Link to="/" className={`text-sm tracking-wider hover:text-primary transition-colors ${isActive('/')}`}>
              INÍCIO
            </Link>
            <Link to="/sobre" className={`text-sm tracking-wider hover:text-primary transition-colors ${isActive('/sobre')}`}>
              SOBRE
            </Link>
            <Link to="/protocolos" className={`text-sm tracking-wider hover:text-primary transition-colors ${isActive('/protocolos')}`}>
              PROTOCOLOS
            </Link>
            <Link to="/produtos" className={`text-sm tracking-wider hover:text-primary transition-colors ${isActive('/produtos')}`}>
              PRODUTOS
            </Link>
            <Link to="/contato" className={`text-sm tracking-wider hover:text-primary transition-colors ${isActive('/contato')}`}>
              CONTATO
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4 md:absolute md:right-4">
            <Button
              variant="default"
              className="hidden md:flex gap-2 tracking-wider rounded-sm"
              aria-label="Ligar"
            >
              <Phone className="h-4 w-4" />
              (19) 97101-3748
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuToggle}
              className="md:hidden ml-auto"
              aria-label="Menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden border-t py-4 space-y-3">
            <Link to="/" className="block py-2 tracking-wider hover:text-primary transition-colors" onClick={onMenuToggle}>
              INÍCIO
            </Link>
            <Link to="/sobre" className="block py-2 tracking-wider hover:text-primary transition-colors" onClick={onMenuToggle}>
              SOBRE
            </Link>
            <Link to="/protocolos" className="block py-2 tracking-wider hover:text-primary transition-colors" onClick={onMenuToggle}>
              PROTOCOLOS
            </Link>
            <Link to="/produtos" className="block py-2 tracking-wider hover:text-primary transition-colors" onClick={onMenuToggle}>
              PRODUTOS
            </Link>
            <Link to="/contato" className="block py-2 tracking-wider hover:text-primary transition-colors" onClick={onMenuToggle}>
              CONTATO
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
