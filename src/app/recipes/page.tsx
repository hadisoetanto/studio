'use client';

import Link from 'next/link';
import { ChevronLeft, Plus, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product } from '@/lib/types';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Loader } from '@/components/ui/loader';
import { useMemo, useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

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

export default function RecipesPage() {
  const { products, loading, toggleFavorite } = useProducts();
  const [sortBy, setSortBy] = useState('name');

  const sortedProducts = useMemo(() => {
    if (!products) return [];
    return [...products].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'category') {
        return (a.category || '').localeCompare(b.category || '');
      }
      return 0;
    });
  }, [products, sortBy]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
      <header className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" passHref>
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <h1 className="font-serif text-2xl font-bold">Recipes</h1>
        </div>
        <Link href="/recipes/new" passHref>
            <Button variant="ghost" size="icon">
              <Plus className="h-6 w-6" />
            </Button>
        </Link>
      </header>

      <div className="flex justify-end">
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="category">Category</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} onToggleFavorite={toggleFavorite} />
        ))}
      </div>
    </div>
  );
}
