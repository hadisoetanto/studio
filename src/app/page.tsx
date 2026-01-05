
'use client';

import { useState, useMemo, Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Utensils, Camera, Plus, ChevronRight, Blinds } from 'lucide-react';
import { useProducts } from '@/hooks/use-products';
import { useCategories } from '@/hooks/use-categories';
import { type Product } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Loader } from '@/components/ui/loader';
import { Header } from '@/components/layout/Header';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ActionMenu } from '@/components/layout/ActionMenu';
import { useHydrated } from '@/hooks/use-hydrated';
import { Bookmark } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const { products, newestProducts, featuredProducts, toggleFavorite, deleteProduct, loading: productsLoading } =
    useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { toast } = useToast();
  const isHydrated = useHydrated();

  const formatTwoDigits = (num: number) => num.toString().padStart(2, '0');

  const filteredProducts = useMemo(() => {
    let results = products;
    
    if (searchQuery) {
      results = results.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    return results;

  }, [products, searchQuery]);

  const handleDelete = (id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
        deleteProduct(id);
        toast({
            title: 'Recipe Deleted',
            description: `${product.name} has been successfully deleted.`,
        });
    }
  };


  if (productsLoading || categoriesLoading || !isHydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const showSearchResults = searchQuery.length > 0;

  if (products.length === 0 && !showSearchResults) {
    return (
      <div data-page="home-empty" className="flex flex-col min-h-screen">
        <div className="p-6">
          <Header onSearch={(q) => {
            setSearchQuery(q);
          }} />
        </div>
        <div className="flex-1 flex flex-col items-center justify-center -mt-16">
          <Button onClick={() => router.push('/recipes/new')}>
            <Plus className="h-4 w-4 mr-2"/>
            Make new recipe
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div data-page="home">
      <div className="flex flex-col min-h-screen p-6 space-y-8">
        <Header onSearch={(q) => {
          setSearchQuery(q);
        }} />

        {showSearchResults && (
          <Card className="p-4 space-y-2 -mt-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <Fragment key={product.id}>
                  <div onClick={() => router.push(`/recipes/${product.id}`)} className="cursor-pointer p-2 rounded-md">
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.category}</p>
                  </div>
                  {index < filteredProducts.length - 1 && <Separator />}
                </Fragment>
              ))
            ) : (
              <p className="text-gray-500 text-center">No recipes found.</p>
            )}
          </Card>
        )}

        <div className={cn(showSearchResults ? 'hidden' : 'block')}>
          <section>
            <h1 className="font-serif text-4xl text-foreground/90">
              Find the
              <br />
              <span className="font-bold">Best Recipes.</span>
            </h1>
          </section>

          {featuredProducts.length > 0 && (
            <section className='mt-8'>
              <Carousel
                opts={{ align: 'start', loop: featuredProducts.length > 1 }}
                plugins={featuredProducts.length > 1 ? [Autoplay({ delay: 3000, stopOnInteraction: true })] : []}
                className="w-full"
              >
                <CarouselContent>
                  {featuredProducts.map((product) => (
                    <CarouselItem key={product.id}>
                      <FeaturedBannerCard product={product} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </section>
          )}

          <section className='mt-4'>
            <Card className="w-full p-4 rounded-2xl bg-white shadow-sm">
                <div className="flex justify-between items-start">
                    <div className="flex-1 text-left">
                        <div className="flex flex-col items-start">
                          <Blinds className='w-4 h-4 text-gray-400' />
                          <p className="text-sm text-gray-500">Categories</p>
                        </div>
                        <p className="font-normal text-6xl mt-10">{formatTwoDigits(categories.length)}</p>
                    </div>
                    <div className="w-px h-20 bg-gray-200 mx-4 self-center"></div>
                    <div className="flex-1 text-right">
                        <div className="flex flex-col items-end">
                          <Utensils className='w-4 h-4 text-gray-400' />
                          <p className="text-sm text-gray-500">Recipes</p>
                        </div>
                        <p className="font-normal text-6xl mt-10">{formatTwoDigits(products.length)}</p>
                    </div>
                </div>
            </Card>
          </section>

          <section className='mt-8'>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold font-serif">New In</h2>
              <Link href="/recipes" passHref>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </Link>
            </div>
            <Carousel
              opts={{ align: 'start', loop: false }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {newestProducts.map((product) => (
                  <CarouselItem key={product.id} className="basis-1/2 pl-4">
                    <ProductCard product={product} onToggleFavorite={toggleFavorite} onDelete={handleDelete} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </section>
          <div className="pb-8"></div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  onToggleFavorite,
  onDelete,
}: {
  product: Product;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const router = useRouter();
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(product.id);
  };
  
  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };

  return (
    <>
      <div onClick={handleCardClick} className="cursor-pointer h-full">
        <Card className="bg-white rounded-2xl p-3 shadow-sm relative overflow-visible flex flex-col h-full">
          <div className="bg-gray-100 rounded-xl mb-3 aspect-square relative flex items-center justify-center">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover rounded-xl"
                data-ai-hint={product.imageHint}
              />
            ) : (
              <Camera className="h-10 w-10 text-gray-300" />
            )}
            <div
              className="absolute top-2 right-2 z-10 h-6 w-6 cursor-pointer"
              onClick={handleFavoriteClick}
            >
              <Bookmark
                className={cn(
                  'h-full w-full transition-colors',
                  product.featured
                    ? 'fill-destructive stroke-white'
                    : 'fill-white stroke-black'
                )}
                strokeWidth={1.5}
              />
            </div>
          </div>
          <div className="flex-grow flex flex-col justify-between min-h-[5rem]">
            <div>
              <h3 className="font-bold text-sm line-clamp-2">{product.name}</h3>
              <p className="text-xs text-gray-500 truncate">{product.category}</p>
            </div>
          </div>
           <div className="absolute bottom-1 right-1 z-10">
              <ActionMenu product={product} onDelete={onDelete} />
            </div>
        </Card>
      </div>
    </>
  );
}

function FeaturedBannerCard({ product }: { product: Product; }) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };
  
  return (
    <div onClick={handleCardClick} className="cursor-pointer">
      <div className="bg-white rounded-2xl overflow-hidden">
        <div className="relative aspect-video">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={product.imageHint}
            />
          ) : (
            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
              <Camera className="h-10 w-10 text-gray-300" />
            </div>
          )}
        </div>
        <div className="py-4 bg-background">
          <h3 className="font-serif font-bold text-xl">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.category}</p>
          <p className="text-sm text-gray-500 mt-1 line-clamp-4">{product.description}</p>
        </div>
      </div>
    </div>
  );
}
