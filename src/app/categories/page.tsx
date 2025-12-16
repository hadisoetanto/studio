'use client';

import Link from 'next/link';
import { ChevronLeft, Pencil, Trash2, Plus } from 'lucide-react';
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
import React, { useState, useMemo } from 'react';
import { useCategories } from '@/hooks/use-categories';
import { type Category, type DisplayCategory } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { iconMap, iconList } from '@/lib/icons';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CategoriesPage() {
  const { products, deleteCategory: deleteProductCategory, updateCategory: updateProductCategory } = useProducts();
  const { categories, deleteCategory, updateCategory } = useCategories();
  
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState('');

  const displayCategories: DisplayCategory[] = useMemo(() => {
    return categories.map(c => ({
      ...c,
      icon: iconMap[c.icon] || iconMap.Archive
    }));
  }, [categories]);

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

  const handleEditClick = (category: Category) => {
    setEditingCategory(category);
    setNewCategoryName(category.name);
    setNewCategoryIcon(category.icon);
  };

  const handleSaveChanges = () => {
    if (editingCategory) {
      const finalNewName = newCategoryName.trim();
      if (finalNewName && (finalNewName !== editingCategory.name || newCategoryIcon !== editingCategory.icon)) {
        updateProductCategory(editingCategory.name, finalNewName);
        updateCategory(editingCategory.name, finalNewName, newCategoryIcon);
      }
    }
    setEditingCategory(null);
    setNewCategoryName('');
    setNewCategoryIcon('');
  };

  const sortedCategories = React.useMemo(() => {
    const allCategory = displayCategories.find(c => c.name === 'All');
    const otherCategories = displayCategories.filter(c => c.name !== 'All');
    otherCategories.sort((a, b) => a.name.localeCompare(b.name));
    return allCategory ? [allCategory, ...otherCategories] : otherCategories;
  }, [displayCategories]);

  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
      <header className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" passHref>
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <h1 className="font-serif text-2xl font-bold">Categories</h1>
        </div>
        <Button variant="ghost" size="icon">
          <Plus className="h-6 w-6" />
        </Button>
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
                <Button variant="ghost" size="icon" onClick={() => handleEditClick(categories.find(c => c.name === category.name)!)}>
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

      <Dialog open={!!editingCategory} onOpenChange={(isOpen) => !isOpen && setEditingCategory(null)}>
        <DialogContent hideCloseButton>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="icon" className="text-right">
                Icon
              </Label>
              <Select value={newCategoryIcon} onValueChange={setNewCategoryIcon}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select an icon" />
                </SelectTrigger>
                <SelectContent>
                  <div className="grid grid-cols-5 gap-2 p-2">
                    {iconList.map((iconName) => {
                      const IconComponent = iconMap[iconName];
                      return (
                        <SelectItem key={iconName} value={iconName} className="p-2 justify-center">
                          <IconComponent className="h-5 w-5" />
                        </SelectItem>
                      );
                    })}
                  </div>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
            </DialogClose>
            <Button type="submit" onClick={handleSaveChanges}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
