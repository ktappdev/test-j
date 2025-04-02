import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
  } from "@/components/ui/carousel"
  import Autoplay from 'embla-carousel-autoplay';
  
  export default function CarouselDemo() {
    return (
        <Carousel className="h-[400px] w-3xl" plugins={[Autoplay({ delay: 2000 })]}>
        <CarouselContent>
          <CarouselItem><div className="flex h-[400px] bg-amber-300">image1</div></CarouselItem>
          <CarouselItem>image2</CarouselItem>
          <CarouselItem>image3</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
       
    )
  }
