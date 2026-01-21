import { Cog, Wrench, Droplets, Zap, Link, Ruler } from 'lucide-react';

const Products = () => {
  const products = [
    {
      icon: Cog,
      title: 'Motosserras',
      description: 'Equipamentos de alta performance para corte de madeira com máxima eficiência.',
    },
    {
      icon: Zap,
      title: 'Roçadeiras',
      description: 'Roçadeiras potentes para manutenção de terrenos e áreas verdes.',
    },
    {
      icon: Droplets,
      title: 'Pulverizadores',
      description: 'Pulverizadores profissionais para aplicação precisa de produtos.',
    },
    {
      icon: Wrench,
      title: 'Motobombas',
      description: 'Motobombas robustas para captação e transferência de água.',
    },
    {
      icon: Link,
      title: 'Correntes e peças',
      description: 'Correntes, limas, parafusos e peças de reposição para todos os equipamentos.',
    },
    {
      icon: Ruler,
      title: 'Ferramentas',
      description: 'Chaves, martelos, trenas, lâminas, discos de amolar e videa.',
    },
  ];

  return (
    <section id="produtos" className="section-padding bg-background">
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.title}
              className="group bg-card rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-border hover:border-accent/30"
            >
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
                <product.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                {product.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>
          ))}
        </div>

        {/* Brands */}
        <div className="mt-20 text-center">
          <h3 className="text-xl font-heading font-semibold text-foreground mb-8">
            Trabalhamos com as melhores marcas
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="bg-secondary px-8 py-4 rounded-lg">
              <span className="text-2xl font-heading font-bold text-primary">Husqvarna</span>
            </div>
            <div className="bg-secondary px-8 py-4 rounded-lg">
              <span className="text-2xl font-heading font-bold text-primary">Branco</span>
            </div>
            <div className="bg-secondary px-8 py-4 rounded-lg">
              <span className="text-2xl font-heading font-bold text-primary">Buffalo</span>
            </div>
          </div>
          <p className="text-muted-foreground mt-6">
            Entrega técnica inclusa para máquinas destas marcas
          </p>
        </div>
      </div>
    </section>
  );
};

export default Products;
