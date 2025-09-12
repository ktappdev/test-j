import React from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface ListingGalleryModalProps {
  title: string;
  images: string[];
  cover: string;
  meta?: string;
  price?: string;
}

export default function ListingGalleryModal({ title, images, cover, meta, price }: ListingGalleryModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <a className="block group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-slate-100 transition-shadow cursor-pointer">
          <div className="h-48 overflow-hidden">
            <img src={cover} alt={title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform" />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-1">{title}</h3>
            {meta && <p className="text-slate-600 text-sm mb-2">{meta}</p>}
            {price && <p className="text-blue-600 font-semibold">{price}</p>}
          </div>
        </a>
      </DialogTrigger>
      <DialogContent className="max-w-3xl w-[90vw] p-0 overflow-hidden">
        <DialogHeader className="p-4 pb-0">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="p-4">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {images.map((src, idx) => (
                <CarouselItem key={idx}>
                  <div className="h-[300px] md:h-[480px] overflow-hidden rounded-lg">
                    <img
                      src={src}
                      alt={`${title} image ${idx + 1}`}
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
      </DialogContent>
    </Dialog>
  );
}
