import React, { useEffect, useState } from 'react';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from 'embla-carousel-autoplay';

interface HeroSlide {
    title: string;
    subtitle: string;
    backgroundImage: string;
}

interface BusinessHeroProps {
    title: string;
    subtitle: string;
    backgroundImage: string;
    theme: {
        primary: string;
        secondary: string;
        accent: string;
    };
    slides?: HeroSlide[];
}

const BusinessHero: React.FC<BusinessHeroProps> = ({
    title,
    subtitle,
    backgroundImage,
    theme,
    slides
}) => {
    const [api, setApi] = useState<any>(null);
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: false })
    );

    // If no slides provided, use single slide with props
    const heroSlides = slides || [{
        title,
        subtitle,
        backgroundImage
    }];

    return (
        <div className="relative w-full h-[45vh] min-h-[400px] max-h-[45vh] overflow-hidden">
            <Carousel
                setApi={setApi}
                opts={{
                    align: "start",
                    loop: true,
                }}
                plugins={[plugin.current]}
                className="w-full h-full"
            >
                <CarouselContent className="h-full">
                    {heroSlides.map((slide, index) => (
                        <CarouselItem key={index} className="relative h-full w-full p-0">
                            <img
                                src={slide.backgroundImage}
                                alt="Hero image"
                                className="w-full h-full object-cover"
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-20 hidden md:flex" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-20 hidden md:flex" />
            </Carousel>
        </div>
    );
};

export default BusinessHero; 