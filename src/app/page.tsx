'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { Heart, Plus, X } from 'lucide-react';
import { useProducts } from '@/hooks/use-products';
import { type Product, type DisplayCategory } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { useCategories } from '@/hooks/use-categories';
import { iconMap } from '@/lib/icons';
import { useAuth, useUser } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Loader } from '@/components/ui/loader';
import { useDataSeeder } from '@/hooks/use-data-seeder';
import { Separator } from '@/components/ui/separator';

const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

export default function Home() {
  const { products, featuredProducts, toggleFavorite, loading: productsLoading } =
    useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  useDataSeeder();

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth]);

  const displayCategories: DisplayCategory[] = useMemo(() => {
    return categories
      .map((c) => ({
        ...c,
        icon: iconMap[c.icon] || iconMap.Archive,
      }))
      .filter((c) => c.name !== 'Uncategorized');
  }, [categories]);

  if (productsLoading || categoriesLoading || isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(
          (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8">
      <header className="flex items-center justify-between">
        <Avatar>
          <AvatarImage src={userAvatar?.imageUrl} alt="User" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
        <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="bg-white rounded-full shadow-sm relative h-9 w-9"
            >
              <Plus
                className={cn(
                  "h-5 w-5 transition-all duration-300",
                  isPopoverOpen ? "text-black [transform:rotate(133deg)]" : "text-gray-500"
                )}
                strokeWidth={isPopoverOpen ? 3 : 2}
              />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-48 p-0 bg-black text-white border-black flex flex-col gap-1">
            <Link href="/categories" passHref>
              <Button variant="ghost" className="justify-start text-white font-bold w-full rounded-none px-4 py-2">
                Categories
              </Button>
            </Link>
            <Separator className="bg-gray-700" />
            <Link href="/recipes" passHref>
              <Button variant="ghost" className="justify-start text-white font-bold w-full rounded-none px-4 py-2">
                Recipes
              </Button>
            </Link>
            <Separator className="bg-gray-700" />
            <Link href="/ingredients" passHref>
              <Button variant="ghost" className="justify-start text-white font-bold w-full rounded-none px-4 py-2">
                Ingredients
              </Button>
            </Link>
          </PopoverContent>
        </Popover>
      </header>

      <section>
        <h1 className="font-serif text-4xl text-foreground/90">
          Find the
          <br />
          <span className="font-bold">Best Recipes.</span>
        </h1>
      </section>

      <section>
        <Carousel
          opts={{ align: 'start', loop: false, dragFree: true }}
          className="w-full no-scrollbar"
        >
          <CarouselContent className="-ml-2">
            {displayCategories.map(({ name, icon: Icon }) => (
              <CarouselItem key={name} className="basis-1/4 pl-2">
                <div
                  onClick={() => setSelectedCategory(name)}
                  className={cn(
                    'flex items-center justify-center w-full aspect-square rounded-xl transition-colors duration-300 cursor-pointer',
                    selectedCategory === name
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-white text-gray-400'
                  )}
                >
                  <Icon
                    className="h-6 w-6"
                  />
                </div>
              </CarouselItem>
            ))}
            <CarouselItem className="basis-1/4 pl-2">
              <Link href="/categories" className="w-full">
                <div className="flex items-center justify-center w-full aspect-square rounded-xl bg-white text-gray-400">
                  <Plus className="h-6 w-6" />
                </div>
              </Link>
            </CarouselItem>
          </CarouselContent>
        </Carousel>
      </section>

      <section>
        <h2 className="text-2xl font-bold font-serif mb-4">New In</h2>
        <Carousel
          opts={{ align: 'start', loop: false }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {filteredProducts.map((product) => (
              <CarouselItem key={product.id} className="basis-1/2 pl-4">
                <ProductCard product={product} onToggleFavorite={toggleFavorite} />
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

function ProductCard({
  product,
  onToggleFavorite,
}: {
  product: Product;
  onToggleFavorite: (id: string) => void;
}) {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  return (
    <Card className="bg-white rounded-2xl p-3 shadow-sm relative overflow-visible flex flex-col">
      <div className="bg-gray-100 rounded-xl mb-3 aspect-square relative">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover rounded-xl"
          data-ai-hint={product.imageHint}
        />
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            'absolute top-2 right-2 h-8 w-8 rounded-full z-10 transition-colors',
            product.featured ? 'bg-red-500' : 'bg-white'
          )}
          onClick={handleFavoriteClick}
        >
          <Heart
            className={cn(
              'h-4 w-4',
              product.featured ? 'fill-white text-white' : 'text-gray-400'
            )}
          />
        </Button>
      </div>
      <div className="flex-grow flex flex-col h-20">
        <div className="h-14">
          <h3 className="font-bold text-sm line-clamp-2">{product.name}</h3>
          <p className="text-xs text-gray-500 truncate">{product.source}</p>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <p className="font-bold">${product.price.toFixed(2)}</p>
          <Button
            size="icon"
            className="h-8 w-8 rounded-full bg-primary text-primary-foreground shadow-md"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

function FeaturedProductCard({ product }: { product: Product }) {
  return (
    <Card className="bg-white p-3 rounded-2xl shadow-sm flex items-center">
      <div className="bg-gray-100 rounded-xl mr-4 w-24 h-24 relative aspect-square">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover rounded-xl"
          data-ai-hint={product.imageHint}
        />
      </div>
      <div className="flex-grow h-[4.5rem]">
        <h3 className="font-bold text-sm truncate">{product.name}</h3>
        <p className="text-xs text-gray-500 truncate">{product.source}</p>
        <p className="font-bold mt-1">${product.price.toFixed(2)}</p>
      </div>
      <Button
        size="icon"
        className="h-8 w-8 rounded-full bg-primary text-primary-foreground shadow-md flex-shrink-0"
      >
        <Plus className="h-5 w-5" />
      </Button>
    </Card>
  );
}
