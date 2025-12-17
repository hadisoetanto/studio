'use client';

import { Pencil, Trash2, Plus } from 'lucide-react';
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
  DialogTrigger,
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
import { useToast } from '@/hooks/use-toast';
import { Loader } from '@/components/ui/loader';
import { Header } from '@/components/layout/Header';
import { cn } from '@/lib/utils';

const capitalizeWords = (str: string) => {
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export default function CategoriesPage() {
  const { products, loading: productsLoading, deleteCategory: deleteProductCategory, updateCategory: updateProductCategory } = useProducts();
  const { categories, loading: categoriesLoading, addCategory, deleteCategory, updateCategory } = useCategories();
  const { toast } = useToast();
  
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editCategoryName, setEditCategoryName] = useState('');
  const [editCategoryIcon, setEditCategoryIcon] = useState('');

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState(iconList[0]);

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
    toast({
        title: "Category Deleted",
        description: `The category "${category.name}" has been deleted.`,
    });
  };

  const handleEditClick = (category: Category) => {
    setEditingCategory(category);
    setEditCategoryName(category.name);
    setEditCategoryIcon(category.icon);
  };

  const handleEditSaveChanges = () => {
    if (editingCategory) {
      const finalNewName = capitalizeWords(editCategoryName.trim());
      if (finalNewName && (finalNewName !== editingCategory.name || editCategoryIcon !== editingCategory.icon)) {
        updateProductCategory(editingCategory.name, finalNewName);
        updateCategory(editingCategory.name, finalNewName, editCategoryIcon);
        toast({
            title: "Category Updated",
            description: `The category "${editingCategory.name}" has been updated to "${finalNewName}".`,
        });
      }
    }
    setEditingCategory(null);
    setEditCategoryName('');
    setEditCategoryIcon('');
  };

  const handleAddCategory = () => {
    const finalNewName = newCategoryName.trim();
    if (finalNewName && !categories.find(c => c.name.toLowerCase() === finalNewName.toLowerCase())) {
        addCategory(finalNewName, newCategoryIcon);
        toast({
            title: "Category Added",
            description: `The category "${finalNewName}" has been created.`,
        });
        setNewCategoryName('');
        setNewCategoryIcon(iconList[0]);
        setIsAddDialogOpen(false);
    }
  }

  const sortedCategories = React.useMemo(() => {
    const allCategory = displayCategories.find(c => c.name === 'All');
    const uncategorizedCategory = displayCategories.find(c => c.name === 'Uncategorized');
    const otherCategories = displayCategories.filter(c => c.name !== 'All' && c.name !== 'Uncategorized');
    
    otherCategories.sort((a, b) => a.name.localeCompare(b.name));
    
    const result: DisplayCategory[] = [];
    if (allCategory) result.push(allCategory);
    result.push(...otherCategories);
    if (uncategorizedCategory) result.push(uncategorizedCategory);

    return result;
  }, [displayCategories]);

  if (productsLoading || categoriesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div data-page="categories">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
        <Header
            title="Categories"
            rightAction={
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Plus className="h-6 w-6" />
                </Button>
                </DialogTrigger>
                <DialogContent hideCloseButton>
                <DialogHeader className="text-center">
                    <DialogTitle>Add New Category</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="add-name" className="text-right">
                        Name
                    </Label>
                    <Input
                        id="add-name"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(capitalizeWords(e.target.value))}
                        className="col-span-3"
                        placeholder="Category name"
                    />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="add-icon" className="text-right">
                        Icon
                    </Label>
                    <Select value={newCategoryIcon} onValueChange={setNewCategoryIcon}>
                        <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select an icon" />
                        </SelectTrigger>
                        <SelectContent>
                        <div className="grid grid-cols-4 gap-2 p-2">
                            {iconList.map((iconName) => {
                            const IconComponent = iconMap[iconName];
                            return (
                                <SelectItem key={iconName} value={iconName} className="p-2 justify-center data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground">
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
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="mt-2 sm:mt-0">Cancel</Button>
                    <Button type="submit" onClick={handleAddCategory}>Save</Button>
                </DialogFooter>
                </DialogContent>
            </Dialog>
            }
        />

        <div className="space-y-4">
            {sortedCategories.map((category) => (
            <Card key={category.name} className="p-4 flex items-center justify-between rounded-xl shadow-sm">
                <div className="flex items-center">
                <category.icon className="h-5 w-5 text-[hsl(var(--app-blue))] mr-4" />
                <div>
                    <h2 className="font-semibold text-base">{category.name}</h2>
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
                    <AlertDialogContent className="bg-destructive text-destructive-foreground border-destructive">
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription className="text-destructive-foreground/80">
                            This will permanently delete this category.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel className="bg-transparent text-destructive-foreground hover:bg-destructive-foreground/10 border-destructive-foreground/20">Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(category)} className={"bg-destructive-foreground text-destructive hover:bg-destructive-foreground/90"}>Delete</AlertDialogAction>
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
            <DialogHeader className="text-center">
                <DialogTitle>Edit Category</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                    Name
                </Label>
                <Input
                    id="name"
                    value={editCategoryName}
                    onChange={(e) => setEditCategoryName(capitalizeWords(e.target.value))}
                    className="col-span-3"
                />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="icon" className="text-right">
                    Icon
                </Label>
                <Select value={editCategoryIcon} onValueChange={setEditCategoryIcon}>
                    <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select an icon" />
                    </SelectTrigger>
                    <SelectContent>
                    <div className="grid grid-cols-4 gap-2 p-2">
                        {iconList.map((iconName) => {
                        const IconComponent = iconMap[iconName];
                        return (
                            <SelectItem key={iconName} value={iconName} className="p-2 justify-center data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground">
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
                <Button type="button" variant="outline" onClick={() => setEditingCategory(null)} className="mt-2 sm:mt-0">Cancel</Button>
                <Button type="submit" onClick={handleEditSaveChanges}>Save changes</Button>
            </DialogFooter>
            </DialogContent>
        </Dialog>
        </div>
    </div>
  );
}
