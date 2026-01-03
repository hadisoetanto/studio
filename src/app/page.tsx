'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Bookmark, Pencil, X, MoreVertical, Camera, Trash2, Search } from 'lucide-react';
import { useProducts } from '@/hooks/use-products';
import { type Product, type DisplayCategory } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { useCategories } from '@/hooks/use-categories';
import { iconMap } from '@/lib/icons';
import { useUser } from '@/firebase';
import { Loader } from '@/components/ui/loader';
import { Separator } from '@/components/ui/separator';
import { Header } from '@/components/layout/Header';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

export default function Home() {
  const { products, newestProducts, featuredProducts, toggleFavorite, deleteProduct, loading: productsLoading } =
    useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  
  const { user, isUserLoading } = useUser();

  const handleDelete = (product: Product) => {
    deleteProduct(product.id);
    toast({
      title: 'Recipe Deleted',
      description: `${product.name} has been successfully deleted.`,
    });
  };

  const filteredProducts = useMemo(() => {
    let results = products;
    
    if (searchQuery) {
      results = results.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    return results;

  }, [products, searchQuery]);


  if (productsLoading || categoriesLoading || isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const showSearchResults = searchQuery.length > 0;

  return (
    <div data-page="home">
      <div className="flex flex-col min-h-screen p-6 space-y-8">
        <Header onSearch={(q) => {
          setSearchQuery(q);
          setIsSearchFocused(q.length > 0);
        }} />

        {showSearchResults && (
          <Card className="p-4 space-y-2 -mt-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id} onClick={() => router.push(`/recipes/${product.id}`)} className="cursor-pointer p-2 rounded-md hover:bg-gray-100">
                  <p className="font-semibold">{product.name}</p>
                </div>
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

          <section className='mt-8'>
            <h2 className="text-2xl font-bold font-serif mb-4">New In</h2>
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

          {featuredProducts.length > 0 && (
            <section className='mt-8'>
              <h2 className="text-2xl font-bold font-serif mb-4">Featured</h2>
              <Carousel
                opts={{ align: 'start', loop: featuredProducts.length > 1 }}
                plugins={featuredProducts.length > 1 ? [Autoplay({ delay: 3000, stopOnInteraction: true })] : []}
                className="w-full"
              >
                <CarouselContent>
                  {featuredProducts.map((product) => (
                    <CarouselItem key={product.id}>
                      <FeaturedBannerCard product={product} onToggleFavorite={toggleFavorite} onDelete={handleDelete} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  onToggleFavorite,
  onDelete
}: {
  product: Product;
  onToggleFavorite: (id: string) => void;
  onDelete: (product: Product) => void;
}) {
  const router = useRouter();
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { user } = useUser();
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    onToggleFavorite(product.id);
  };
  
  const stopPropagation = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);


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
            {user && (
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
            )}
          </div>
          <div className="flex-grow flex flex-col justify-between min-h-[5rem]">
            <div>
              <h3 className="font-bold text-sm line-clamp-2">{product.name}</h3>
              <p className="text-xs text-gray-500 truncate">{product.category}</p>
            </div>
            {user && (
              <div className="flex items-center justify-end mt-2" onClick={stopPropagation} onTouchStart={stopPropagation} ref={menuRef}>
                {isMenuOpen ? (
                  <div className="w-auto p-0 bg-black text-white border-black rounded-lg flex items-center h-10">
                    <Link href={`/recipes/${product.id}/edit`} className="flex items-center justify-center h-10 w-10">
                      <Pencil className="h-4 w-4 text-white" />
                    </Link>
                    <Separator orientation="vertical" className="bg-gray-700 h-5" />
                    <Button variant="ghost" className="h-10 w-10 p-0" onClick={() => setIsDeleteAlertOpen(true)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                ) : (
                  <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => setIsMenuOpen(true)}>
                    <MoreVertical className="h-5 w-5 text-black" />
                  </Button>
                )}
              </div>
            )}
          </div>
        </Card>
      </div>
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent variant="destructive">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the recipe.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={(e) => { stopPropagation(e); onDelete(product); }}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function FeaturedBannerCard({ product, onToggleFavorite, onDelete }: { product: Product; onToggleFavorite: (id: string) => void; onDelete: (product: Product) => void; }) {
  const router = useRouter();
  const { user } = useUser();
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const stopPropagation = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    onToggleFavorite(product.id);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);
  
  return (
    <>
      <div onClick={handleCardClick} className="cursor-pointer">
        <Card className="bg-white rounded-2xl shadow-sm flex items-center relative h-32 overflow-hidden">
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="relative z-10 p-4 w-full self-end">
             <h3 className="font-bold text-lg text-white truncate">{product.name}</h3>
          </div>
           {user && (
            <div className="absolute top-2 right-2 z-20 flex items-center" onClick={stopPropagation} onTouchStart={stopPropagation} ref={menuRef}>
              <div className="h-8 w-8 cursor-pointer bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center mr-2" onClick={handleFavoriteClick}>
                <Bookmark
                  className={cn(
                    'h-5 w-5 transition-colors',
                    product.featured ? 'fill-destructive stroke-white' : 'fill-white stroke-black'
                  )}
                  strokeWidth={1.5}
                />
              </div>
              {isMenuOpen ? (
                <div className="w-auto p-0 bg-black/50 backdrop-blur-sm text-white border-white/20 rounded-full flex items-center h-8">
                  <Link href={`/recipes/${product.id}/edit`} className="flex items-center justify-center h-8 w-8">
                    <Pencil className="h-4 w-4 text-white" />
                  </Link>
                  <Separator orientation="vertical" className="bg-gray-500 h-4" />
                  <Button variant="ghost" className="h-8 w-8 p-0" onClick={() => setIsDeleteAlertOpen(true)}>
                    <Trash2 className="h-4 w-4 text-red-400" />
                  </Button>
                </div>
              ) : (
                 <Button variant="ghost" size="icon" className="h-8 w-8 bg-black/30 backdrop-blur-sm rounded-full" onClick={() => setIsMenuOpen(true)}>
                  <MoreVertical className="h-5 w-5 text-white" />
                </Button>
              )}
            </div>
          )}
        </Card>
      </div>
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent variant="destructive">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the recipe.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={(e) => { stopPropagation(e); onDelete(product); }}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
