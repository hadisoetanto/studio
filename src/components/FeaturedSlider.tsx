"use client";

import Image from 'next/image';
import Link from 'next/link';
import { type Recipe } from '@/lib/types';
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Star } from 'lucide-react';
import Autoplay from "embla-carousel-autoplay"

interface FeaturedSliderProps {
  recipes: Recipe[];
}

export default function FeaturedSlider({ recipes }: FeaturedSliderProps) {
  if (!recipes.length) return null;

  return (
    <section aria-labelledby="featured-recipes-heading">
      <h2 id="featured-recipes-heading" className="text-2xl font-bold font-headline mb-4">Featured Recipes</h2>
      <Carousel
        plugins={[
            Autoplay({
            delay: 5000,
            stopOnInteraction: true,
            }),
        ]}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {recipes.map((recipe) => (
            <CarouselItem key={recipe.id}>
              <Link href={`/recipe/${recipe.id}`} className="block">
                <Card className="overflow-hidden border-0 shadow-md">
                  <CardContent className="relative aspect-[16/10] w-full p-0">
                    <Image
                      src={recipe.imageUrl}
                      alt={recipe.name}
                      fill
                      className="object-cover"
                      data-ai-hint={recipe.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-4 text-white">
                      <h3 className="text-xl font-bold font-headline">{recipe.name}</h3>
                      <p className="text-sm text-gray-200">{recipe.category}</p>
                       <div className="flex items-center gap-1 mt-1">
                          <Star className="w-4 h-4 fill-primary text-primary" />
                          <span className="text-sm font-bold">{recipe.rating}</span>
                        </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
