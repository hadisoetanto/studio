'use client';

import Link from 'next/link';
import { ChevronLeft, Pencil, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import React from 'react';
import { useCategories } from '@/hooks/use-categories';
import { type Category } from '@/lib/types';

export default function CategoriesPage() {
  const { products, deleteCategory: deleteProductCategory } = useProducts();
  const { categories, deleteCategory } = useCategories();

  const getProductCountForCategory = (categoryName: string) => {
    if (categoryName === 'All') {
      return products.length;
    }
    if (categoryName === 'Uncategorized') {
        return products.filter(p => p.category === 'Uncategorized' || !p.category).length;
    }
    return products.filter(p => p.category === categoryName).length;
  };

  const handleDelete = (category: Category) => {
    deleteProductCategory(category.name);
    deleteCategory(category.name);
  };

  const sortedCategories = React.useMemo(() => {
    const allCategory = categories.find(c => c.name === 'All');
    const otherCategories = categories.filter(c => c.name !== 'All');
    otherCategories.sort((a, b) => a.name.localeCompare(b.name));
    return allCategory ? [allCategory, ...otherCategories] : otherCategories;
  }, [categories]);

  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
      <header className="flex items-center space-x-4">
        <Link href="/" passHref>
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="font-serif text-2xl font-bold">Categories</h1>
      </header>

      <div className="space-y-4">
        {sortedCategories.map((category) => (
          <Card key={category.name} className="p-4 flex items-center justify-between rounded-xl shadow-sm">
            <div className="flex items-center">
              <category.icon className="h-5 w-5 text-[hsl(var(--app-blue))] mr-4" />
              <div>
                <h2 className="font-semibold text-lg">{category.name}</h2>
                <p className="text-sm text-gray-500">{getProductCountForCategory(category.name)} items</p>
              </div>
            </div>
            {category.name !== 'All' && category.name !== 'Uncategorized' && (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon">
                  <Pencil className="h-5 w-5 text-gray-400" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-5 w-5 text-red-500" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will permanently delete this category.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(category)} className={buttonVariants({ variant: "destructive" })}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
