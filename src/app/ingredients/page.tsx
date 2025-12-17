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
import { cn } from '@/lib/utils';

const units = ['g', 'kg', 'ml', 'L', 'oz'];
const currencies = ['Rp', '$'];

const unitFullNameMap: { [key: string]: string } = {
  g: 'gram',
  kg: 'kilogram',
  ml: 'milliliter',
  L: 'liter',
  oz: 'ounce',
};

const capitalizeWords = (str: string) => {
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export default function IngredientsPage() {
  const { ingredients, loading, addIngredient, deleteIngredient, updateIngredient } = useIngredients();
  const { toast } = useToast();
  
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);
  const [editIngredientData, setEditIngredientData] = useState<Partial<Ingredient>>({});
  const [sortBy, setSortBy] = useState('name-asc');

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newIngredientData, setNewIngredientData] = useState<Partial<Ingredient>>({
    icon: iconList[0],
    unit: 'g',
    currency: 'Rp',
  });

  const formatNumber = (num: number | undefined | null) => {
    if (num === null || num === undefined) return '';
    return num.toLocaleString('de-DE');
  };

  const parseNumber = (str: string) => {
    const parsed = parseFloat(str.replace(/\./g, '').replace(',', '.'));
    return isNaN(parsed) ? undefined : parsed;
  };

  const handleNumericChange = (setter: React.Dispatch<React.SetStateAction<Partial<Ingredient>>>, field: keyof Ingredient) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const numericValue = parseNumber(value);
    
    if (value === '' || (numericValue !== undefined && !isNaN(numericValue))) {
        setter(d => ({ ...d, [field]: numericValue }));
    }
  };

  const handleNameChange = (setter: React.Dispatch<React.SetStateAction<Partial<Ingredient>>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(d => ({ ...d, name: capitalizeWords(e.target.value) }));
  };

  const calculatePricePerUnit = (data: Partial<Ingredient>): string | null => {
    if (data.price && data.weight && data.unit && data.currency) {
      const { price, weight, unit, currency } = data;
      let baseWeight = weight;
      let baseUnit = unit;

      if (unit === 'kg') {
        baseWeight *= 1000;
        baseUnit = 'g';
      } else if (unit === 'L') {
        baseWeight *= 1000;
        baseUnit = 'ml';
      } else if (unit === 'oz') {
        baseWeight *= 28.35; // Approximation
        baseUnit = 'g';
      }

      if (baseWeight > 0) {
        const pricePerBaseUnit = price / baseWeight;
        const fullUnitName = unitFullNameMap[baseUnit] || baseUnit;
        return `${currency} ${pricePerBaseUnit.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} / ${fullUnitName}`;
      }
    }
    return null;
  };

  const editPricePerUnit = useMemo(() => calculatePricePerUnit(editIngredientData), [editIngredientData]);
  const newPricePerUnit = useMemo(() => calculatePricePerUnit(newIngredientData), [newIngredientData]);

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
    setEditIngredientData(ingredient);
  };

  const handleEditSaveChanges = () => {
    if (editingIngredient && editIngredientData.name) {
      const finalData = { ...editIngredientData, name: capitalizeWords(editIngredientData.name.trim()) };
      updateIngredient(editingIngredient.name, finalData);
      toast({
          title: "Ingredient Updated",
          description: `The ingredient "${editingIngredient.name}" has been updated.`,
      });
    }
    setEditingIngredient(null);
    setEditIngredientData({});
  };
  
  const handleAddIngredient = () => {
    const { name, icon, weight, unit, price, currency } = newIngredientData;
    const finalNewName = name?.trim();
    if (finalNewName && icon && !ingredients.find(i => i.name.toLowerCase() === finalNewName.toLowerCase())) {
        addIngredient({ name: finalNewName, icon, weight, unit, price, currency });
        toast({
            title: "Ingredient Added",
            description: `The ingredient "${finalNewName}" has been created.`,
        });
        setNewIngredientData({ icon: iconList[0], unit: 'g', currency: 'Rp' });
        setIsAddDialogOpen(false);
    }
  }

  const sortedIngredients = useMemo(() => {
    return [...displayIngredients].sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'price-desc':
          return (b.price ?? -1) - (a.price ?? -1);
        case 'price-asc':
          return (a.price ?? -1) - (b.price ?? -1);
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [displayIngredients, sortBy]);


  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const renderIngredientDetails = (ingredient: DisplayIngredient) => {
    const details = [];
    if (ingredient.weight && ingredient.unit) {
      details.push(`${formatNumber(ingredient.weight)} ${ingredient.unit}`);
    }
    if (ingredient.price && ingredient.currency) {
      details.push(`${ingredient.currency} ${formatNumber(ingredient.price)}`);
    }
    return details.join(' - ');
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
        <div className='flex items-center gap-2'>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc">Name (A-Z)</SelectItem>
            <SelectItem value="name-desc">Name (Z-A)</SelectItem>
            <SelectItem value="price-desc">Price (High-Low)</SelectItem>
            <SelectItem value="price-asc">Price (Low-High)</SelectItem>
          </SelectContent>
        </Select>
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
                <Label htmlFor="add-name" className="text-right">Name</Label>
                <Input id="add-name" value={newIngredientData.name || ''} onChange={handleNameChange(setNewIngredientData)} className="col-span-3" placeholder="Ingredient name" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-icon" className="text-right">Icon</Label>
                <Select value={newIngredientData.icon} onValueChange={(v) => setNewIngredientData(d => ({ ...d, icon: v }))}>
                  <SelectTrigger className="col-span-3"><SelectValue placeholder="Select an icon" /></SelectTrigger>
                  <SelectContent><div className="grid grid-cols-4 gap-2 p-2">{iconList.map((iconName) => { const IconComponent = iconMap[iconName]; return (<SelectItem key={iconName} value={iconName} className="p-2 justify-center data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"><IconComponent className="h-5 w-5" /></SelectItem>); })}</div></SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-weight" className="text-right">Weight</Label>
                <div className="grid grid-cols-5 col-span-3 gap-2">
                  <Input id="add-weight" type="text" value={formatNumber(newIngredientData.weight)} onChange={handleNumericChange(setNewIngredientData, 'weight')} className="col-span-3 no-spinner" placeholder="e.g. 100" />
                  <Select value={newIngredientData.unit} onValueChange={(v) => setNewIngredientData(d => ({ ...d, unit: v as any}))}>
                    <SelectTrigger className="col-span-2"><SelectValue /></SelectTrigger>
                    <SelectContent position="popper">{units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-price" className="text-right">Price</Label>
                <div className="grid grid-cols-5 col-span-3 gap-2">
                   <Input id="add-price" type="text" value={formatNumber(newIngredientData.price)} onChange={handleNumericChange(setNewIngredientData, 'price')} className="col-span-3 no-spinner" placeholder="e.g. 10.99" />
                  <Select value={newIngredientData.currency} onValueChange={(v) => setNewIngredientData(d => ({ ...d, currency: v as any}))}>
                    <SelectTrigger className="col-span-2"><SelectValue /></SelectTrigger>
                    <SelectContent position="popper">{currencies.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              {newPricePerUnit && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <div />
                  <p className="col-span-3 text-sm text-muted-foreground text-right font-bold pr-1">{newPricePerUnit}</p>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="mt-2 sm:mt-0">Cancel</Button>
              <Button type="submit" onClick={handleAddIngredient}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        </div>
      </header>

      <div className="space-y-4">
        {sortedIngredients.map((ingredient) => (
          <Card key={ingredient.name} className="p-4 flex items-center justify-between rounded-xl shadow-sm">
            <div className="flex items-center">
              <ingredient.icon className="h-5 w-5 text-[hsl(var(--app-blue))] mr-4" />
              <div>
                <h2 className="font-semibold text-base">{ingredient.name}</h2>
                <p className="text-sm text-gray-500">{renderIngredientDetails(ingredient)}</p>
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
              <Label htmlFor="edit-name" className="text-right">Name</Label>
              <Input id="edit-name" value={editIngredientData.name || ''} onChange={handleNameChange(setEditIngredientData)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-icon" className="text-right">Icon</Label>
              <Select value={editIngredientData.icon} onValueChange={(v) => setEditIngredientData(d => ({ ...d, icon: v }))}>
                <SelectTrigger className="col-span-3"><SelectValue placeholder="Select an icon" /></SelectTrigger>
                <SelectContent><div className="grid grid-cols-4 gap-2 p-2">{iconList.map((iconName) => { const IconComponent = iconMap[iconName]; return (<SelectItem key={iconName} value={iconName} className="p-2 justify-center data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"><IconComponent className="h-5 w-5" /></SelectItem>); })}</div></SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-weight" className="text-right">Weight</Label>
              <div className="grid grid-cols-5 col-span-3 gap-2">
                <Input id="edit-weight" type="text" value={formatNumber(editIngredientData.weight)} onChange={handleNumericChange(setEditIngredientData, 'weight')} className="col-span-3 no-spinner" />
                <Select value={editIngredientData.unit} onValueChange={(v) => setEditIngredientData(d => ({...d, unit: v as any}))}>
                  <SelectTrigger className="col-span-2"><SelectValue /></SelectTrigger>
                  <SelectContent position="popper">{units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-price" className="text-right">Price</Label>
              <div className="grid grid-cols-5 col-span-3 gap-2">
                <Input id="edit-price" type="text" value={formatNumber(editIngredientData.price)} onChange={handleNumericChange(setEditIngredientData, 'price')} className="col-span-3 no-spinner" />
                <Select value={editIngredientData.currency} onValueChange={(v) => setEditIngredientData(d => ({ ...d, currency: v as any}))}>
                  <SelectTrigger className="col-span-2"><SelectValue /></SelectTrigger>
                  <SelectContent position="popper">{currencies.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
             {editPricePerUnit && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <div />
                  <p className="col-span-3 text-sm text-muted-foreground text-right font-bold pr-1">{editPricePerUnit}</p>
                </div>
              )}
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
