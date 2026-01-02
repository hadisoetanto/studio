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
import { useAuth, useUser } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Loader } from '@/components/ui/loader';
import { Separator } from '@/components/ui/separator';
import { Header } from '@/components/layout/Header';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

export default function Home() {
  const { products, featuredProducts, toggleFavorite, deleteProduct, loading: productsLoading } =
    useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const { toast } = useToast();
  
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth]);

  const displayCategories: DisplayCategory[] = useMemo(() => {
    if (!categories) return [];
    return categories
      .map((c) => ({
        ...c,
        icon: iconMap[c.icon] || iconMap.Archive,
      }))
      .filter((c) => c.name !== 'Uncategorized');
  }, [categories]);

  const handleDelete = (product: Product) => {
    deleteProduct(product.id);
    toast({
      title: 'Recipe Deleted',
      description: `${product.name} has been successfully deleted.`,
    });
  };

  const filteredProducts = useMemo(() => {
    let results = products;

    if (selectedCategory !== 'All' && !searchQuery) {
        results = products.filter(
            (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
        );
    }
    
    if (searchQuery) {
      results = results.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    return results;

  }, [products, selectedCategory, searchQuery]);


  if (productsLoading || categoriesLoading || isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const showSearchResults = isSearchFocused && searchQuery;

  return (
    <div data-page="home">
      <div className="flex flex-col min-h-screen p-6 space-y-8">
        <Header showSearch={false} />

        <section>
          <h1 className="font-serif text-4xl text-foreground/90">
            Find the
            <br />
            <span className="font-bold">Best Recipes.</span>
          </h1>
        </section>

        <section className="relative">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-gray-400 pointer-events-none" />
            <Input 
              placeholder="Search recipes..."
              className="w-full h-12 pl-12 pr-10 rounded-xl bg-white shadow-sm border-gray-200 text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 150)}
            />
            {searchQuery && (
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-2 h-8 w-8 rounded-full"
                onClick={() => setSearchQuery('')}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {showSearchResults && (
            <Card className="absolute top-full left-0 right-0 mt-2 z-20 max-h-80 overflow-y-auto p-2">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <Link href={`/recipes/${product.id}`} key={product.id} className="block">
                    <div className="p-3 hover:bg-gray-100 rounded-lg cursor-pointer">
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.category}</p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="p-4 text-center text-gray-500">
                  No recipes found.
                </div>
              )}
            </Card>
          )}
        </section>

        {!searchQuery && (
          <>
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
                        <Pencil className="h-6 w-6" />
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
                      <ProductCard product={product} onToggleFavorite={toggleFavorite} onDelete={handleDelete} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-serif mb-4">Featured</h2>
              <div className="space-y-4">
                {featuredProducts.map((product) => (
                  <FeaturedProductCard key={product.id} product={product} onDelete={handleDelete} />
                ))}
              </div>
            </section>
          </>
        )}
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
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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
      <div onClick={handleCardClick} className="cursor-pointer">
        <Card className="bg-white rounded-2xl p-3 shadow-sm relative overflow-visible flex flex-col">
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
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'absolute top-2 right-2 h-8 w-8 rounded-full z-10 transition-colors bg-white'
              )}
              onClick={handleFavoriteClick}
            >
              <Bookmark
                className={cn(
                  'h-4 w-4',
                  product.featured ? 'fill-destructive text-destructive' : 'text-gray-400'
                )}
              />
            </Button>
          </div>
          <div className="flex-grow flex flex-col h-20">
            <div className="h-14">
              <h3 className="font-bold text-sm line-clamp-2">{product.name}</h3>
              <p className="text-xs text-gray-500 truncate">{product.category}</p>
            </div>
            <div className="flex items-center justify-end mt-auto" onClick={stopPropagation} onTouchStart={stopPropagation} ref={menuRef}>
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

function FeaturedProductCard({ product, onDelete }: { product: Product, onDelete: (product: Product) => void; }) {
  const router = useRouter();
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
        <Card className="bg-white p-3 rounded-2xl shadow-sm flex items-center">
          <div className="bg-gray-100 rounded-xl mr-4 w-24 h-24 relative aspect-square flex items-center justify-center">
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
          </div>
          <div className="flex-grow h-[4.5rem] flex flex-col justify-center">
            <h3 className="font-bold text-sm truncate">{product.name}</h3>
            <p className="text-xs text-gray-500 truncate">{product.category}</p>
          </div>
          <div onClick={stopPropagation} onTouchStart={stopPropagation} ref={menuRef}>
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
              <Button variant="ghost" size="icon" className="h-10 w-10 flex-shrink-0" onClick={() => setIsMenuOpen(true)}>
                <MoreVertical className="h-5 w-5 text-black" />
              </Button>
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
