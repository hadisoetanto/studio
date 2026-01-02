'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bookmark,
  ArrowUpDown,
  Search,
  Pencil,
  LayoutGrid,
  List,
  MoreVertical,
  Camera,
  Trash2
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product, type DisplayCategory } from '@/lib/types';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Loader } from '@/components/ui/loader';
import { useMemo, useState, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/layout/Header';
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
import { useCategories } from '@/hooks/use-categories';
import { iconMap } from '@/lib/icons';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { useUser } from '@/firebase';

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
                className="absolute top-2 right-2 z-10 h-8 w-8 cursor-pointer"
                onClick={handleFavoriteClick}
              >
                <Bookmark
                  className={cn(
                    'h-8 w-8 transition-colors',
                    product.featured
                      ? 'fill-destructive text-destructive'
                      : 'fill-white text-white',
                    '[--tw-drop-shadow:drop-shadow(0_1px_1px_rgba(0,0,0,0.3))] filter'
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

function ProductListCard({
  product,
  onToggleFavorite,
  onDelete,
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
      <div onClick={handleCardClick} className="cursor-pointer">
        <Card className="bg-white p-3 rounded-2xl shadow-sm flex items-center w-full">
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
            {user && (
              <div
                className="absolute top-2 right-2 z-10 h-8 w-8 cursor-pointer"
                onClick={handleFavoriteClick}
              >
                <Bookmark
                  className={cn(
                    'h-8 w-8 transition-colors',
                    product.featured
                      ? 'fill-destructive text-destructive'
                      : 'fill-white text-white',
                    '[--tw-drop-shadow:drop-shadow(0_1px_1px_rgba(0,0,0,0.3))] filter'
                  )}
                  strokeWidth={1.5}
                />
              </div>
            )}
          </div>
          <div className="flex-grow h-[4.5rem] flex flex-col justify-center">
            <h3 className="font-bold text-sm truncate">{product.name}</h3>
            <p className="text-xs text-gray-500 truncate">{product.category}</p>
          </div>
          {user && (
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

type SortDirection = 'asc' | 'desc';
type ViewMode = 'card' | 'list';


export default function RecipesPage() {
  const { products, loading: productsLoading, toggleFavorite, deleteProduct } = useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const { toast } = useToast();
  const { user } = useUser();

  const displayCategories: DisplayCategory[] = useMemo(() => {
    return categories
      .map((c) => ({
        ...c,
        icon: iconMap[c.icon] || iconMap.Archive,
      }))
      .filter((c) => c.name !== 'Uncategorized');
  }, [categories]);

  const handleSort = () => {
    setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
  };

  const handleDelete = (product: Product) => {
    deleteProduct(product.id);
    toast({
      title: 'Recipe Deleted',
      description: `${product.name} has been successfully deleted.`,
    });
  };

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    let results = products;

    if (selectedCategory !== 'All') {
      results = results.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery) {
      results = results.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return [...results].sort((a, b) => {
      const dir = sortDirection === 'asc' ? 1 : -1;
      return a.name.localeCompare(b.name) * dir;
    });
  }, [products, sortDirection, searchQuery, selectedCategory]);

  if (productsLoading || categoriesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div data-page="recipes">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
        <Header 
          title="Recipes" 
          rightActionHref={user ? "/recipes/new" : undefined}
          rightAction={!user ? <div></div> : undefined}
          onSearch={setSearchQuery} 
          showSearch={false}
        />

        <div className="space-y-4 -mt-4">
            <div className="flex items-center gap-2">
            <div className="relative flex-grow flex items-center bg-white rounded-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm"
                />
            </div>
            <div className="flex items-center bg-white rounded-md p-1">
              <Button variant="ghost" size="icon" className={cn('h-8 w-8', viewMode === 'card' ? 'bg-gray-100' : '')} onClick={() => setViewMode('card')}>
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className={cn('h-8 w-8', viewMode === 'list' ? 'bg-gray-100' : '')} onClick={() => setViewMode('list')}>
                <List className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="ghost" size="icon" onClick={handleSort}>
                <ArrowUpDown className={cn('h-4 w-4 transition-transform', sortDirection === 'desc' ? 'rotate-180' : '')} />
            </Button>
            </div>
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
        </div>

        {viewMode === 'card' ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onToggleFavorite={toggleFavorite}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <ProductListCard
                key={product.id}
                product={product}
                onToggleFavorite={toggleFavorite}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
