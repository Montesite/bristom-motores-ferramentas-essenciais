import { ArrowRight, Wrench, ShieldCheck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, hsl(212, 55%, 20%) 0%, hsl(212, 55%, 28%) 50%, hsl(212, 55%, 22%) 100%)',
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-2xl" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in">
              Bristom Motores
            </h1>
            <h2 className="text-xl md:text-2xl text-primary-foreground/90 mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Seu amigo todo dia há mais de 20 anos
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Especialistas em motosserras, roçadeiras, pulverizadores e muito mais. 
              Oferecemos não apenas produtos, mas a orientação técnica que você precisa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <a
                href="https://wa.me/5568981040658"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6">
                  Fale com a gente
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <a href="#produtos">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-primary-foreground text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground hover:text-primary font-semibold text-lg px-8 py-6"
                >
                  Ver produtos
                </Button>
              </a>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 mt-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Wrench className="w-6 h-6 text-accent" />
                </div>
                <p className="text-primary-foreground/80 text-sm font-medium">Oficina especializada</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck className="w-6 h-6 text-accent" />
                </div>
                <p className="text-primary-foreground/80 text-sm font-medium">20 anos de experiência</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <p className="text-primary-foreground/80 text-sm font-medium">Atendimento ágil</p>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="hidden lg:flex justify-center animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="w-80 h-80 bg-accent/20 rounded-full flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="Bristom Motores Logo"
                  className="w-48 h-48 object-contain"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <span className="text-3xl font-heading font-bold text-accent-foreground">20+</span>
                  <p className="text-accent-foreground/90 text-xs font-medium">Anos de mercado</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
