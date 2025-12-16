"use client";

import { useState } from 'react';
import { useCategories } from '@/hooks/use-categories';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Edit, Trash, Plus } from 'lucide-react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type Category } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import * as LucideIcons from 'lucide-react';

const iconList = [
    'CakeSlice', 'Cookie', 'Cupcake', 'Croissant', 'Pizza',
    'Candy', 'Cherry', 'Grape', 'Apple', 'Banana',
    'PartyPopper', 'Sparkles', 'Gift', 'Coffee', 'GlassWater',
    'Heart', 'Star', 'Sun', 'Moon', 'Cloud',
    'Flower', 'Leaf', 'Sprout', 'TreePine', 'Crown',
    'Diamond', 'Gem', 'Trophy', 'Medal', 'Award',
    'Bone', 'Beef', 'Carrot', 'Fish', 'Egg',
    'IceCream2', 'Lollipop', 'Milk', 'Sandwich', 'Soup',
    'Wine', 'Beer', 'Cocktail', 'Blender', 'ChefHat',
    'Bell', 'Music', 'Smile', 'Mic', 'Book',
  ] as const;

// A type guard to check if a key is a valid Lucide icon name
function isLucideIcon(key: string): key is keyof typeof LucideIcons {
  return key in LucideIcons;
}

export default function CategoriesPage() {
  const { categories, addCategory, editCategory, deleteCategory, loading } = useCategories();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(iconList[0]);

  const openAddDialog = () => {
    setCurrentCategory(null);
    setCategoryName('');
    setSelectedIcon(iconList[0]);
    setIsDialogOpen(true);
  };

  const openEditDialog = (category: Category) => {
    setCurrentCategory(category);
    setCategoryName(category.name);
    setSelectedIcon(category.icon || iconList[0]);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (categoryName.trim() === '') return;

    if (currentCategory) {
      editCategory(currentCategory.id, categoryName, selectedIcon);
    } else {
      addCategory(categoryName, selectedIcon);
    }
    setIsDialogOpen(false);
    setCategoryName('');
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" size="icon">
            <ArrowLeft />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold font-serif">Categories</h1>
        <Button variant="ghost" size="icon" onClick={openAddDialog}>
          <Plus />
        </Button>
      </header>
      <div className="space-y-4">
        {categories.map(category => {
          const Icon = category.icon && isLucideIcon(category.icon) ? LucideIcons[category.icon] : 'div';
          return (
            <Card key={category.id} className="p-4 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <Icon className="h-6 w-6 text-gray-700" />
                <span className="font-medium">{category.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => openEditDialog(category)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => deleteCategory(category.id)}>
                  <Trash className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[80vw] max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>{currentCategory ? 'Edit Category' : 'Add Category'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="col-span-3"
              />
            </div>
             <div>
                <Label>Icon</Label>
                <ScrollArea className="h-48 mt-2">
                    <div className="grid grid-cols-6 gap-2 p-1">
                    {iconList.map(iconName => {
                        const Icon = LucideIcons[iconName];
                        return (
                        <Button
                            key={iconName}
                            variant="outline"
                            size="icon"
                            onClick={() => setSelectedIcon(iconName)}
                            className={cn(
                            "h-12 w-12",
                            selectedIcon === iconName && "ring-2 ring-primary"
                            )}
                        >
                            <Icon className="h-6 w-6" />
                        </Button>
                        );
                    })}
                    </div>
                </ScrollArea>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
