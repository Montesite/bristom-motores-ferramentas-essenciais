import { Cog, Wrench, Droplets, Zap, Link, Ruler } from 'lucide-react';
import { useParallax } from '@/hooks/use-parallax';

import motosserraImg from '@/assets/products/motosserra.jpg';
import rocadeiraImg from '@/assets/products/rocadeira.jpg';
import pulverizadorImg from '@/assets/products/pulverizador.jpg';
import motobombaImg from '@/assets/products/motobomba.jpg';
import correntesImg from '@/assets/products/correntes.jpg';
import ferramentasImg from '@/assets/products/ferramentas.jpg';

const Products = () => {
  const decorParallax = useParallax(0.08);
  const products = [
    {
      icon: Cog,
      title: 'Motosserras',
      description: 'Equipamentos de alta performance para corte de madeira com máxima eficiência.',
      image: motosserraImg,
    },
    {
      icon: Zap,
      title: 'Roçadeiras',
      description: 'Roçadeiras potentes para manutenção de terrenos e áreas verdes.',
      image: rocadeiraImg,
    },
    {
      icon: Droplets,
      title: 'Pulverizadores',
      description: 'Pulverizadores profissionais para aplicação precisa de produtos.',
      image: pulverizadorImg,
    },
    {
      icon: Wrench,
      title: 'Motobombas',
      description: 'Motobombas robustas para captação e transferência de água.',
      image: motobombaImg,
    },
    {
      icon: Link,
      title: 'Correntes e peças',
      description: 'Correntes, limas, parafusos e peças de reposição para todos os equipamentos.',
      image: correntesImg,
    },
    {
      icon: Ruler,
      title: 'Ferramentas',
      description: 'Chaves, martelos, trenas, lâminas, discos de amolar e videa.',
      image: ferramentasImg,
    },
  ];

  return (
    <section id="produtos" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative parallax elements */}
      <div 
        className="absolute -top-20 -right-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl will-change-transform"
        style={{ transform: `translateY(${-decorParallax}px)` }}
      />
      <div 
        className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl will-change-transform"
        style={{ transform: `translateY(${decorParallax}px)` }}
      />
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Nossos <span className="text-accent">produtos</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma linha completa de máquinas, peças e acessórios para atender 
            todas as necessidades do seu trabalho.
          </p>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mt-6" />
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product) => (
            <div
              key={product.title}
              className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-60 sm:h-72"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${product.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent" />
              
              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-4 sm:p-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <product.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent-foreground" />
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-primary-foreground mb-1 sm:mb-2">
                  {product.title}
                </h3>
                <p className="text-primary-foreground/80 text-xs sm:text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Brands */}
        <div className="mt-12 sm:mt-16 lg:mt-20 text-center">
          <h3 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-6 sm:mb-8">
            Trabalhamos com as melhores marcas
          </h3>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-8 md:gap-16">
            <div className="bg-secondary px-6 sm:px-8 py-3 sm:py-4 rounded-lg w-full sm:w-auto">
              <span className="text-xl sm:text-2xl font-heading font-bold text-primary">Husqvarna</span>
            </div>
            <div className="bg-secondary px-6 sm:px-8 py-3 sm:py-4 rounded-lg w-full sm:w-auto">
              <span className="text-xl sm:text-2xl font-heading font-bold text-primary">Branco</span>
            </div>
            <div className="bg-secondary px-6 sm:px-8 py-3 sm:py-4 rounded-lg w-full sm:w-auto">
              <span className="text-xl sm:text-2xl font-heading font-bold text-primary">Buffalo</span>
            </div>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base mt-4 sm:mt-6">
            Entrega técnica inclusa para máquinas destas marcas
          </p>
        </div>
      </div>
    </section>
  );
};

export default Products;
