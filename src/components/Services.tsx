import { Wrench, CheckCircle, Truck, HeadphonesIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useParallax } from '@/hooks/use-parallax';
import workshopImg from '@/assets/workshop.jpg';

const Services = () => {
  const imageParallax = useParallax(0.1);
  const services = [
    'Conserto de motosserras',
    'Reparo de roçadeiras',
    'Manutenção de motobombas',
    'Conserto de moto geradores',
    'Entrega técnica de máquinas',
    'Orientação técnica especializada',
  ];

  const benefits = [
    {
      icon: Wrench,
      title: 'Oficina especializada',
      description: 'Técnicos qualificados para reparos em todas as marcas.',
    },
    {
      icon: Truck,
      title: 'Entrega técnica',
      description: 'Entrega com orientação completa para Husqvarna, Branco e Buffalo.',
    },
    {
      icon: HeadphonesIcon,
      title: 'Suporte contínuo',
      description: 'Acompanhamento e suporte mesmo após a compra.',
    },
  ];

  return (
    <section id="servicos" className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom">
        {/* Workshop Image Banner */}
        <div className="relative rounded-2xl overflow-hidden mb-12 h-48 sm:h-64 lg:h-80">
          <img 
            src={workshopImg} 
            alt="Oficina Bristom Motores" 
            className="w-full h-full object-cover will-change-transform scale-110"
            style={{ transform: `translateY(${imageParallax}px) scale(1.1)` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent flex items-center">
            <div className="p-6 sm:p-8 lg:p-12 max-w-xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-2 sm:mb-4">
                Serviços <span className="text-accent">especializados</span>
              </h2>
              <p className="text-primary-foreground/80 text-sm sm:text-base leading-relaxed">
                Nossa oficina conta com profissionais experientes para manutenção e reparo 
                de todos os tipos de equipamentos.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Content */}
          <div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-2 sm:gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                  <span className="text-primary-foreground/90 text-sm sm:text-base">{service}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/5568981040658"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold w-full sm:w-auto">
                Agendar serviço
              </Button>
            </a>
          </div>

          {/* Benefits Cards */}
          <div className="space-y-4 sm:space-y-6">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-primary-foreground mb-1 sm:mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-primary-foreground/70 text-xs sm:text-sm">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
