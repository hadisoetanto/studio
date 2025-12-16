'use client';

import Link from 'next/link';
import { ChevronLeft, Pencil, Trash2, Plus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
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
import { type Ingredient, type DisplayIngredient } from '@/lib/types';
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
import { useIngredients } from '@/hooks/use-ingredients';

export default function IngredientsPage() {
  const { ingredients, loading, addIngredient, deleteIngredient, updateIngredient } = useIngredients();
  const { toast } = useToast();
  
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);
  const [editIngredientName, setEditIngredientName] = useState('');
  const [editIngredientIcon, setEditIngredientIcon] = useState('');

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newIngredientName, setNewIngredientName] = useState('');
  const [newIngredientIcon, setNewIngredientIcon] = useState(iconList[0]);

  const displayIngredients: DisplayIngredient[] = useMemo(() => {
    return ingredients.map(i => ({
      ...i,
      icon: iconMap[i.icon] || iconMap.Carrot
    }));
  }, [ingredients]);

  const handleDelete = (ingredient: Ingredient) => {
    deleteIngredient(ingredient.name);
    toast({
        title: "Ingredient Deleted",
        description: `The ingredient "${ingredient.name}" has been deleted.`,
    });
  };

  const handleEditClick = (ingredient: Ingredient) => {
    setEditingIngredient(ingredient);
    setEditIngredientName(ingredient.name);
    setEditIngredientIcon(ingredient.icon);
  };

  const handleEditSaveChanges = () => {
    if (editingIngredient) {
      const finalNewName = editIngredientName.trim();
      if (finalNewName && (finalNewName !== editingIngredient.name || editIngredientIcon !== editingIngredient.icon)) {
        updateIngredient(editingIngredient.name, finalNewName, editIngredientIcon);
        toast({
            title: "Ingredient Updated",
            description: `The ingredient "${editingIngredient.name}" has been updated.`,
        });
      }
    }
    setEditingIngredient(null);
    setEditIngredientName('');
    setEditIngredientIcon('');
  };

  const handleAddIngredient = () => {
    const finalNewName = newIngredientName.trim();
    if (finalNewName && !ingredients.find(i => i.name.toLowerCase() === finalNewName.toLowerCase())) {
        addIngredient(finalNewName, newIngredientIcon);
        toast({
            title: "Ingredient Added",
            description: `The ingredient "${finalNewName}" has been created.`,
        });
        setNewIngredientName('');
        setNewIngredientIcon(iconList[0]);
        setIsAddDialogOpen(false);
    }
  }

  const sortedIngredients = React.useMemo(() => {
    return [...displayIngredients].sort((a, b) => a.name.localeCompare(b.name));
  }, [displayIngredients]);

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
          <h1 className="font-serif text-2xl font-bold">Ingredients</h1>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon">
              <Plus className="h-6 w-6" />
            </Button>
          </DialogTrigger>
          <DialogContent hideCloseButton>
            <DialogHeader className="text-center">
              <DialogTitle>Add New Ingredient</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-name" className="text-right">
                  Name
                </Label>
                <Input
                  id="add-name"
                  value={newIngredientName}
                  onChange={(e) => setNewIngredientName(e.target.value)}
                  className="col-span-3"
                  placeholder="Ingredient name"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-icon" className="text-right">
                  Icon
                </Label>
                <Select value={newIngredientIcon} onValueChange={setNewIngredientIcon}>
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
              <Button type="submit" onClick={handleAddIngredient}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <div className="space-y-4">
        {sortedIngredients.map((ingredient) => (
          <Card key={ingredient.name} className="p-4 flex items-center justify-between rounded-xl shadow-sm">
            <div className="flex items-center">
              <ingredient.icon className="h-5 w-5 text-[hsl(var(--app-blue))] mr-4" />
              <div>
                <h2 className="font-semibold text-lg">{ingredient.name}</h2>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" onClick={() => handleEditClick(ingredients.find(i => i.name === ingredient.name)!)}>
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
                      This will permanently delete this ingredient.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="mt-2 sm:mt-0">Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleDelete(ingredient)} className={buttonVariants({ variant: "destructive" })}>Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={!!editingIngredient} onOpenChange={(isOpen) => !isOpen && setEditingIngredient(null)}>
        <DialogContent hideCloseButton>
          <DialogHeader className="text-center">
            <DialogTitle>Edit Ingredient</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={editIngredientName}
                onChange={(e) => setEditIngredientName(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="icon" className="text-right">
                Icon
              </Label>
              <Select value={editIngredientIcon} onValueChange={setEditIngredientIcon}>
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
            <Button type="button" variant="outline" onClick={() => setEditingIngredient(null)} className="mt-2 sm:mt-0">Cancel</Button>
            <Button type="submit" onClick={handleEditSaveChanges}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
