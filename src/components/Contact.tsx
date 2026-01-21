import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import storeExteriorImg from '@/assets/store-exterior.jpg';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'Avenida Adenilson Rogério De Oliveira, 1711',
    },
    {
      icon: Phone,
      title: 'Telefone',
      content: '(68) 98104-0658',
      href: 'https://wa.me/5568981040658',
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'eliza992441074@gmail.com',
      href: 'mailto:eliza992441074@gmail.com',
    },
    {
      icon: Clock,
      title: 'Horário de funcionamento',
      content: 'Seg-Sex: 06:00 às 17:00 | Sáb: 07:00 às 11:00',
    },
  ];

  return (
    <section id="contato" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Entre em <span className="text-accent">contato</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Estamos prontos para atender você. Entre em contato e tire suas dúvidas 
            ou faça seu pedido.
          </p>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="space-y-4 sm:space-y-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="bg-card rounded-xl p-4 sm:p-6 shadow-md flex items-start gap-3 sm:gap-4"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading font-semibold text-foreground text-sm sm:text-base mb-1">
                    {info.title}
                  </h3>
                  {info.href ? (
                    <a
                      href={info.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-accent transition-colors text-sm sm:text-base break-words"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm sm:text-base">{info.content}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="bg-card rounded-xl p-4 sm:p-6 shadow-md">
              <h3 className="font-heading font-semibold text-foreground text-sm sm:text-base mb-3 sm:mb-4">
                Siga-nos nas redes sociais
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/bristom_motores"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                </a>
              </div>
            </div>
          </div>

          {/* Store Image with CTA */}
          <div className="relative rounded-2xl overflow-hidden">
            <img 
              src={storeExteriorImg} 
              alt="Fachada da loja Bristom Motores" 
              className="w-full h-full object-cover min-h-[300px] sm:min-h-[400px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent flex flex-col justify-end p-6 sm:p-8 md:p-12">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-3 sm:mb-4">
                Precisando de ajuda?
              </h3>
              <p className="text-primary-foreground/80 text-sm sm:text-base mb-6 sm:mb-8 max-w-md">
                Fale diretamente conosco pelo WhatsApp. Estamos prontos para ajudar 
                você a encontrar a melhor solução.
              </p>
              <a
                href="https://wa.me/5568981040658"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base sm:text-lg px-6 sm:px-8 w-full sm:w-auto">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Chamar no WhatsApp
                </Button>
              </a>
              <p className="text-primary-foreground/60 text-xs sm:text-sm mt-4 sm:mt-6">
                Atendimento de segunda a sexta, das 06:00 às 17:00
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
