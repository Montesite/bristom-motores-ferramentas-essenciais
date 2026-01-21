import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 sm:mb-12">
          {/* Logo & About */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Logo Bristom Motores"
                className="h-10 sm:h-12 w-auto"
              />
              <span className="font-heading font-bold text-lg sm:text-xl">Bristom Motores</span>
            </div>
            <p className="text-primary-foreground/70 text-sm sm:text-base leading-relaxed mb-4 max-w-md">
              Seu amigo todo dia. Há mais de 20 anos fornecendo as melhores peças, 
              ferramentas e maquinário para o seu trabalho.
            </p>
            <p className="text-primary-foreground/60 text-xs sm:text-sm">
              CNPJ: 22.931.867/0001-01
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Links rápidos</h3>
            <ul className="space-y-3">
              {[
                { href: '#inicio', label: 'Início' },
                { href: '#sobre', label: 'Sobre' },
                { href: '#produtos', label: 'Produtos' },
                { href: '#servicos', label: 'Serviços' },
                { href: '#contato', label: 'Contato' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Av. Adenilson Rogério De Oliveira, 1711
                </span>
              </li>
              <li>
                <a
                  href="https://wa.me/5568981040658"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Phone className="w-5 h-5 text-accent" />
                  <span className="text-sm">(68) 98104-0658</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:eliza992441074@gmail.com"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Mail className="w-5 h-5 text-accent" />
                  <span className="text-sm">eliza992441074@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/bristom_motores"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Instagram className="w-5 h-5 text-accent" />
                  <span className="text-sm">@bristom_motores</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Bristom Motores. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
