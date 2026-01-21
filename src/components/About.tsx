import { Target, Eye, Heart, History } from 'lucide-react';

const About = () => {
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

          {/* Image/Stats */}
          <div className="order-1 lg:order-2">
            <div className="bg-primary rounded-2xl p-8 text-center">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-primary-foreground/10 rounded-xl p-6">
                  <span className="text-4xl font-heading font-bold text-accent">20+</span>
                  <p className="text-primary-foreground/80 text-sm mt-2">Anos de experiência</p>
                </div>
                <div className="bg-primary-foreground/10 rounded-xl p-6">
                  <span className="text-4xl font-heading font-bold text-accent">1000+</span>
                  <p className="text-primary-foreground/80 text-sm mt-2">Clientes atendidos</p>
                </div>
                <div className="bg-primary-foreground/10 rounded-xl p-6">
                  <span className="text-4xl font-heading font-bold text-accent">3</span>
                  <p className="text-primary-foreground/80 text-sm mt-2">Marcas parceiras</p>
                </div>
                <div className="bg-primary-foreground/10 rounded-xl p-6">
                  <span className="text-4xl font-heading font-bold text-accent">100%</span>
                  <p className="text-primary-foreground/80 text-sm mt-2">Comprometimento</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((item, index) => (
            <div
              key={item.title}
              className="bg-card rounded-xl p-8 shadow-lg card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
