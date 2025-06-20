import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from 'embla-carousel-autoplay';

interface BusinessHeroCarouselProps {
  images: string[];
  title: string;
  subtitle: string;
  theme: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

const BusinessHeroCarousel: React.FC<BusinessHeroCarouselProps> = ({
  images,
  title,
  subtitle,
  theme,
}) => {
  return (
    <div className="relative w-full h-[45vh] min-h-[400px] max-h-[45vh] overflow-hidden">
      <Carousel
        className="w-full h-full"
        plugins={[
          Autoplay({ delay: 3000 })
        ]}
        opts={{
          loop: true
        }}
      >
        <CarouselContent>
          {images.map((src, index) => (
            <CarouselItem key={index}>
              <div className="flex h-full items-center justify-center">
                <img
                  src={src}
                  alt={`Carousel item ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {index === 0 && (
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-center p-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
                    <p className="text-xl md:text-2xl text-white max-w-3xl">{subtitle}</p>
                  </div>
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </div>
  );
};

export default BusinessHeroCarousel;
