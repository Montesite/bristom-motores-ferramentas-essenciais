import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';

import gallery1 from '@/assets/gallery/gallery-1.jpg';
import gallery2 from '@/assets/gallery/gallery-2.jpg';
import gallery3 from '@/assets/gallery/gallery-3.jpg';
import gallery4 from '@/assets/gallery/gallery-4.jpg';
import gallery5 from '@/assets/gallery/gallery-5.jpg';
import gallery6 from '@/assets/gallery/gallery-6.jpg';
import gallery7 from '@/assets/gallery/gallery-7.jpg';
import gallery8 from '@/assets/gallery/gallery-8.jpg';
import gallery9 from '@/assets/gallery/gallery-9.jpg';
import gallery10 from '@/assets/gallery/gallery-10.jpg';
import gallery11 from '@/assets/gallery/gallery-11.jpg';
import gallery12 from '@/assets/gallery/gallery-12.jpg';
import gallery13 from '@/assets/gallery/gallery-13.jpg';
import gallery14 from '@/assets/gallery/gallery-14.jpg';
import gallery15 from '@/assets/gallery/gallery-15.jpg';
import gallery16 from '@/assets/gallery/gallery-16.jpg';
import gallery17 from '@/assets/gallery/gallery-17.jpg';

const images = [
  { src: gallery1, alt: 'Ferramentas e acessórios na loja' },
  { src: gallery2, alt: 'Peças e equipamentos diversos' },
  { src: gallery3, alt: 'Ferramentas manuais e elétricas' },
  { src: gallery4, alt: 'Motosserras e brocas Husqvarna' },
  { src: gallery5, alt: 'Óleos, lubrificantes e motobombas' },
  { src: gallery6, alt: 'Equipamentos e máquinas diversas' },
  { src: gallery7, alt: 'Motosserra Husqvarna 125' },
  { src: gallery8, alt: 'Motosserra Husqvarna 281 XP' },
  { src: gallery9, alt: 'Motobomba Branco 2.0' },
  { src: gallery10, alt: 'Sabres e lâminas para motosserras' },
  { src: gallery11, alt: 'Furadeiras Bristol para motosserra' },
  { src: gallery12, alt: 'Fio de nylon para roçadeiras KWS' },
  { src: gallery13, alt: 'Roçadeira Husqvarna 143RS' },
  { src: gallery14, alt: 'Limas e acessórios STIHL, Oregon e K&F' },
  { src: gallery15, alt: 'Limas com cabo para afiação' },
  { src: gallery16, alt: 'Fachada da loja Bristom Motores' },
  { src: gallery17, alt: 'Marcas parceiras - Husqvarna, Branco, Buffalo' },
];

const Gallery = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const scrollNext = useCallback(() => {
    if (api) {
      api.scrollNext();
    }
  }, [api]);

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      scrollNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [api, scrollNext]);

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Nossa <span className="text-accent">galeria</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conheça nossa loja e os produtos que oferecemos
          </p>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mt-6" />
        </div>

        {/* Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {images.map((image, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                <Card className="overflow-hidden border-0 shadow-lg">
                  <CardContent className="p-0">
                    <button
                      onClick={() => setSelectedImage(index)}
                      className="w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </button>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-4 bg-primary text-primary-foreground hover:bg-primary/90 border-0" />
          <CarouselNext className="hidden md:flex -right-4 bg-primary text-primary-foreground hover:bg-primary/90 border-0" />
        </Carousel>

        {/* Lightbox Dialog */}
        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 bg-transparent border-0 shadow-none">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 z-50 w-10 h-10 bg-primary/80 rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary transition-colors"
              aria-label="Fechar imagem"
            >
              <X className="w-6 h-6" />
            </button>
            {selectedImage !== null && (
              <img
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
                className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Gallery;
