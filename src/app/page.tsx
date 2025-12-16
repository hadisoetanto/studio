"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Heart, Plus, Search, Sofa, Lamp, Armchair, Table } from 'lucide-react';
import { useProducts } from '@/hooks/use-products';
import { type Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const WardrobeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 21V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v15"/><path d="M10 21v-5"/><path d="M14 21v-5"/><path d="M12 6V4"/><path d="M12 12h.01"/></svg>
)

const categoryIcons = [
  { name: 'Sofa', icon: Sofa },
  { name: 'Lamp', icon: Lamp },
  { name: 'Chair', icon: Armchair },
  { name: 'Table', icon: Table },
  { name: 'Wardrobe', icon: WardrobeIcon }, 
];

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

export default function Home() {
  const { products, featuredProducts } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState('Chair');

  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8">
      <header className="flex items-center justify-between">
        <Avatar>
          <AvatarImage src={userAvatar?.imageUrl} alt="User" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
        <Button variant="ghost" size="icon" className="bg-white rounded-full shadow-sm">
          <Search className="h-5 w-5 text-gray-500" />
        </Button>
      </header>

      <section>
        <h1 className="font-serif text-4xl text-foreground/90">
          Find the<br />
          <span className="font-bold">Best Furniture.</span>
        </h1>
      </section>

      <section className="flex items-center justify-between">
        {categoryIcons.map(({ name, icon: Icon }) => (
          <Button
            key={name}
            variant="ghost"
            onClick={() => setSelectedCategory(name)}
            className={cn(
              "flex flex-col items-center justify-center h-16 w-16 rounded-xl transition-colors duration-300",
              selectedCategory === name ? 'bg-primary text-primary-foreground' : 'bg-white text-gray-400'
            )}
          >
            <Icon className="h-14 w-14" />
          </Button>
        ))}
      </section>

      <section>
        <Carousel opts={{ align: "start", loop: false }} className="w-full -ml-4">
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.id} className="basis-1/2 pl-4">
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      <section>
        <h2 className="text-2xl font-bold font-serif mb-4">Featured</h2>
        <div className="space-y-4">
          {featuredProducts.map((product) => (
            <FeaturedProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="bg-white rounded-2xl p-3 shadow-sm relative overflow-visible">
       <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 bg-white/50 backdrop-blur-sm rounded-full text-red-400 hover:text-red-500 z-10">
        <Heart className="h-5 w-5 fill-current" />
      </Button>
      <div className="bg-gray-100 rounded-xl mb-3 aspect-[4/5] flex items-center justify-center">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={150}
          height={200}
          className="object-contain"
          data-ai-hint={product.imageHint}
        />
      </div>
      <h3 className="font-bold text-sm">{product.name}</h3>
      <p className="text-xs text-gray-500">{product.brand}</p>
      <div className="flex items-center justify-between mt-2">
        <p className="font-bold">${product.price.toFixed(2)}</p>
        <Button size="icon" className="h-8 w-8 rounded-full bg-primary text-primary-foreground shadow-md">
          <Plus className="h-5 w-5" />
        </Button>
      </div>
    </Card>
  );
}

function FeaturedProductCard({ product }: { product: Product }) {
    return (
        <Card className="bg-white p-3 rounded-2xl shadow-sm flex items-center">
            <div className="bg-gray-100 rounded-xl mr-4 w-24 h-24 flex items-center justify-center">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={80}
                    height={80}
                    className="object-contain"
                    data-ai-hint={product.imageHint}
                />
            </div>
            <div className="flex-grow">
                <h3 className="font-bold text-sm">{product.name}</h3>
                <p className="text-xs text-gray-500">{product.brand}</p>
                <p className="font-bold mt-1">${product.price.toFixed(2)}</p>
            </div>
            <Button size="icon" className="h-8 w-8 rounded-full bg-primary text-primary-foreground shadow-md flex-shrink-0">
                <Plus className="h-5 w-5" />
            </Button>
        </Card>
    );
}
