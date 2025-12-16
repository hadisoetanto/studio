'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { categoryIcons } from '@/lib/categories';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';

export default function CategoriesPage() {
  const { products } = useProducts();

  const getProductCountForCategory = (categoryName: string) => {
    if (categoryName === 'All') {
      return products.length;
    }
    return products.filter(p => p.category === categoryName).length;
  };

  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
      <header className="flex items-center justify-between">
        <Link href="/" passHref>
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="font-serif text-2xl font-bold">Categories</h1>
        <div className="w-10"></div>
      </header>

      <div className="space-y-4">
        {categoryIcons.map(({ name, icon: Icon }) => (
          <Card key={name} className="p-4 flex items-center justify-between rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="bg-gray-100 p-3 rounded-lg mr-4">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">{name}</h2>
                <p className="text-sm text-gray-500">{getProductCountForCategory(name)} items</p>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-gray-400" />
          </Card>
        ))}
      </div>
    </div>
  );
}
