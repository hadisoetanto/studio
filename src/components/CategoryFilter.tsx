"use client";

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Coffee, Salad, Fish, Beef, Cookie, Soup } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const categoryIcons: { [key: string]: LucideIcon } = {
  "Breakfast": Coffee,
  "Vegetarian": Salad,
  "Seafood": Fish,
  "Main Course": Beef,
  "Dessert": Cookie,
  "All": Soup,
};

export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <section aria-labelledby="categories-heading">
      <h2 id="categories-heading" className="text-2xl font-bold font-headline mb-4">Categories</h2>
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-2 pb-4">
          {categories.map((category) => {
            const Icon = categoryIcons[category];
            return (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className={cn(
                  "h-auto rounded-full px-5 py-2.5 flex-shrink-0 border-2 transition-all duration-200",
                  selectedCategory === category && "bg-primary border-primary text-primary-foreground"
                )}
                onClick={() => onSelectCategory(category)}
              >
                {Icon && <Icon className="mr-2 h-4 w-4" />}
                <span className="text-sm font-medium">{category}</span>
              </Button>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="h-2"/>
      </ScrollArea>
    </section>
  );
}
