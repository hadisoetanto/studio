"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useRecipes } from '@/hooks/use-recipes';
import AppHeader from '@/components/AppHeader';
import FeaturedSlider from '@/components/FeaturedSlider';
import CategoryFilter from '@/components/CategoryFilter';
import RecipeCard from '@/components/RecipeCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

function LoadingSkeleton() {
  return (
    <div className="flex flex-col h-screen">
      <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-card/80 backdrop-blur-sm border-b">
        <Skeleton className="h-8 w-28" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </header>
      <div className="p-4 space-y-6">
        <Skeleton className="h-8 w-48 mb-4" />
        <Skeleton className="w-full aspect-[4/3] rounded-lg" />
        <Skeleton className="h-8 w-36 mb-4" />
        <div className="flex space-x-2">
          <Skeleton className="h-10 w-24 rounded-full" />
          <Skeleton className="h-10 w-24 rounded-full" />
          <Skeleton className="h-10 w-24 rounded-full" />
        </div>
        <Skeleton className="h-8 w-32 mb-4" />
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Skeleton className="w-full aspect-square rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <div className="space-y-2">
            <Skeleton className="w-full aspect-square rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { recipes, loading } = useRecipes();
  const [filter, setFilter] = useState('All');

  const featuredRecipes = recipes.filter(r => r.featured);
  const categories = ['All', ...Array.from(new Set(recipes.map(r => r.category)))];
  const filteredRecipes = filter === 'All' ? recipes : recipes.filter(r => r.category === filter);

  if (loading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="flex flex-col h-screen">
      <AppHeader />
      <div className="flex-grow overflow-y-auto pb-24">
        <div className="p-4 space-y-8">
          {featuredRecipes.length > 0 && <FeaturedSlider recipes={featuredRecipes} />}
          <CategoryFilter categories={categories} selectedCategory={filter} onSelectCategory={setFilter} />
          <div>
            <h2 className="text-2xl font-bold font-headline mb-4">Recipes</h2>
            {filteredRecipes.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {filteredRecipes.map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No recipes found in this category.</p>
            )}
          </div>
        </div>
      </div>
       <Link href="/add" passHref>
        <Button
          className="absolute bottom-6 right-6 h-16 w-16 rounded-full shadow-lg bg-accent hover:bg-accent/90"
          aria-label="Add new recipe"
        >
          <Plus className="h-8 w-8" />
        </Button>
      </Link>
    </div>
  );
}
