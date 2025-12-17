'use client';

import Link from 'next/link';
import {
  Heart,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  Plus,
  LayoutGrid,
  List,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product, type DisplayCategory } from '@/lib/types';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Loader } from '@/components/ui/loader';
import { useMemo, useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/layout/Header';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { useCategories } from '@/hooks/use-categories';
import { iconMap } from '@/lib/icons';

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

function ProductListCard({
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
    <Card className="bg-white p-3 rounded-2xl shadow-sm flex items-center w-full">
      <div className="bg-gray-100 rounded-xl mr-4 w-24 h-24 relative aspect-square">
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

type SortKey = 'name' | 'category';
type SortDirection = 'asc' | 'desc';
type ViewMode = 'card' | 'list';


export default function RecipesPage() {
  const { products, loading: productsLoading, toggleFavorite } = useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<ViewMode>('card');

  const displayCategories: DisplayCategory[] = useMemo(() => {
    return categories
      .map((c) => ({
        ...c,
        icon: iconMap[c.icon] || iconMap.Archive,
      }))
      .filter((c) => c.name !== 'Uncategorized');
  }, [categories]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    const categoryFiltered =
      selectedCategory === 'All'
        ? products
        : products.filter(
            (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
          );

    const searchFiltered = categoryFiltered.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return [...searchFiltered].sort((a, b) => {
      const dir = sortDirection === 'asc' ? 1 : -1;
      if (sortKey === 'name') {
        return a.name.localeCompare(b.name) * dir;
      }
      if (sortKey === 'category') {
        return (a.category || '').localeCompare(b.category || '') * dir;
      }
      return 0;
    });
  }, [products, sortKey, sortDirection, searchQuery, selectedCategory]);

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
        <Header title="Recipes" rightActionHref="/recipes/new" />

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
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                    <ArrowUpDown className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Sort by</DropdownMenuLabel>
                    <DropdownMenuItem
                    onSelect={() => handleSort('name')}
                    className={cn(sortKey === 'name' && 'font-bold text-primary')}
                    >
                    {sortKey === 'name' ? (
                        sortDirection === 'asc' ? (
                        <ArrowUp className="h-4 w-4 mr-2" />
                        ) : (
                        <ArrowDown className="h-4 w-4 mr-2" />
                        )
                    ) : (
                        <div className="w-6 mr-2" />
                    )}
                    Name
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                    onSelect={() => handleSort('category')}
                    className={cn(sortKey === 'category' && 'font-bold text-primary')}
                    >
                    {sortKey === 'category' ? (
                        sortDirection === 'asc' ? (
                        <ArrowUp className="h-4 w-4 mr-2" />
                        ) : (
                        <ArrowDown className="h-4 w-4 mr-2" />
                        )
                    ) : (
                        <div className="w-6 mr-2" />
                    )}
                    Category
                    </DropdownMenuItem>
                </DropdownMenuContent>
                </DropdownMenu>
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
                      <Plus className="h-6 w-6" />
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
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
