import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface FarmingGalleryProps {
  images: string[];
}

export default function FarmingGallery({ images }: FarmingGalleryProps) {
  return (
    <div className="relative w-full">
      <Carousel className="w-full" opts={{ loop: true }}>
        <CarouselContent>
          {images.map((src, idx) => (
            <CarouselItem key={idx}>
              <div className="h-[280px] md:h-[360px] lg:h-[420px] overflow-hidden rounded-xl">
                <img
                  src={src}
                  alt={`Farm image ${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>
    </div>
  );
}
