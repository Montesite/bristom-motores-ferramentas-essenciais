import { Target, Eye, Heart, History } from 'lucide-react';
import { useParallax } from '@/hooks/use-parallax';
import storeFront from '@/assets/store-front.jpg';

const About = () => {
  const imageParallax = useParallax(0.15);
  const values = [
    {
      icon: Eye,
      title: 'Visão',
      description: 'Ser referência em vendas de máquinas, peças e acessórios, provendo soluções para nossos clientes.',
    },
    {
      icon: Target,
      title: 'Missão',
      description: 'Fornecer as melhores peças, ferramentas e ferragens, garantindo que nossos clientes tenham tudo o que precisam para o dia a dia do seu trabalho.',
    },
    {
      icon: Heart,
      title: 'Valores',
      description: 'Não apenas vendemos o produto; entendemos do que o cliente precisa e oferecemos a orientação técnica correta.',
    },
  ];

  return (
    <section id="sobre" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Sobre a <span className="text-accent">Bristom Motores</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* History */}
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <History className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground">Nossa história</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nossa história não é feita apenas de parafusos, máquinas e peças; ela é feita de parcerias. 
              Há alguns anos estivemos presentes em canteiros de obras, na oficina e na casa de milhares de clientes.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Completar <span className="text-accent font-semibold">20 anos de mercado</span> só faz sentido porque 
              em cada ferramenta vendida, entregamos também a confiança de que o trabalho seria bem feito.
            </p>
          </div>

          {/* Store Image with Parallax */}
          <div className="order-1 lg:order-2 overflow-hidden">
            <div 
              className="rounded-2xl overflow-hidden shadow-xl will-change-transform"
              style={{ transform: `translateY(${-imageParallax}px)` }}
            >
              <img 
                src={storeFront} 
                alt="Fachada da loja Bristom Motores" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {values.map((item, index) => (
            <div
              key={item.title}
              className="bg-card rounded-xl p-6 md:p-8 shadow-lg card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 md:mb-6">
                <item.icon className="w-6 h-6 md:w-7 md:h-7 text-accent" />
              </div>
              <h3 className="text-lg md:text-xl font-heading font-bold text-foreground mb-3 md:mb-4">{item.title}</h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
