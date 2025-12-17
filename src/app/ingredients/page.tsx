'use client';

import Link from 'next/link';
import { ChevronLeft, Pencil, Trash2, Plus, ArrowUpDown, ArrowUp, ArrowDown, Search, Minus } from 'lucide-react';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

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
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

type SortKey = 'name' | 'price' | 'stock';
type SortDirection = 'asc' | 'desc';

export default function IngredientsPage() {
  const { ingredients, loading, addIngredient, deleteIngredient, updateIngredient, updateStock } = useIngredients();
  const { toast } = useToast();
  
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);
  const [editIngredientData, setEditIngredientData] = useState<Partial<Ingredient>>({});
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchQuery, setSearchQuery] = useState('');

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newIngredientData, setNewIngredientData] = useState<Partial<Ingredient>>({
    icon: iconList[0],
    unit: 'g',
    currency: 'Rp',
    stock: 0,
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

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

  const handleStockButton = (setter: React.Dispatch<React.SetStateAction<Partial<Ingredient>>>, amount: number) => {
    setter(d => ({...d, stock: Math.max(0, (d.stock || 0) + amount)}));
  }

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

  const calculateTotalStockValue = (data: Partial<Ingredient> | Ingredient): string | null => {
    if (data.price && data.weight && data.stock && data.weight > 0) {
      const pricePerWeight = data.price / data.weight;
      const totalValue = pricePerWeight * data.stock;
       return `${data.currency || ''} ${formatNumber(totalValue)}`;
    }
    return null;
  };

  const editPricePerUnit = useMemo(() => calculatePricePerUnit(editIngredientData), [editIngredientData]);
  const newPricePerUnit = useMemo(() => calculatePricePerUnit(newIngredientData), [newIngredientData]);
  
  const editTotalStockValue = useMemo(() => calculateTotalStockValue(editIngredientData), [editIngredientData]);
  const newTotalStockValue = useMemo(() => calculateTotalStockValue(newIngredientData), [newIngredientData]);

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
    const { name, icon, weight, unit, price, currency, stock } = newIngredientData;
    const finalNewName = name?.trim();
    if (finalNewName && icon && !ingredients.find(i => i.name.toLowerCase() === finalNewName.toLowerCase())) {
        addIngredient({ name: finalNewName, icon, weight, unit, price, currency, stock });
        toast({
            title: "Ingredient Added",
            description: `The ingredient "${finalNewName}" has been created.`,
        });
        setNewIngredientData({ icon: iconList[0], unit: 'g', currency: 'Rp', stock: 0 });
        setIsAddDialogOpen(false);
    }
  }

  const sortedIngredients = useMemo(() => {
    return [...displayIngredients]
      .filter(ingredient => 
        ingredient.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .sort((a, b) => {
        const dir = sortDirection === 'asc' ? 1 : -1;
        if (sortKey === 'name') {
          return a.name.localeCompare(b.name) * dir;
        }
        if (sortKey === 'price') {
          return ((a.price ?? 0) - (b.price ?? 0)) * dir;
        }
        if (sortKey === 'stock') {
            return ((a.stock ?? 0) - (b.stock ?? 0)) * dir;
        }
        return 0;
      });
  }, [displayIngredients, sortKey, sortDirection, searchQuery]);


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
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-stock" className="text-right">Stock</Label>
                <div className="col-span-3 flex items-center justify-between gap-2">
                  <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800" onClick={() => handleStockButton(setNewIngredientData, -1)}>
                      <Minus className="h-4 w-4" />
                  </Button>
                  <div className="relative flex-grow-0 w-20">
                    <Input id="add-stock" type="text" value={formatNumber(newIngredientData.stock)} onChange={handleNumericChange(setNewIngredientData, 'stock')} className="no-spinner text-center w-full" placeholder="e.g. 10" />
                    {newIngredientData.unit && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{newIngredientData.unit}</span>}
                  </div>
                  <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800" onClick={() => handleStockButton(setNewIngredientData, 1)}>
                      <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              {(newPricePerUnit || newTotalStockValue) && (
                <div className="grid grid-cols-4 items-start gap-4">
                    <div className="col-span-4">
                        <div className="flex justify-between items-start gap-2">
                            <div className="text-left border rounded-md p-2 flex-1">
                                <p className="text-xs text-muted-foreground">Price per unit</p>
                                <p className="text-sm font-bold">{newPricePerUnit || '-'}</p>
                            </div>
                            <div className="text-right border rounded-md p-2 flex-1">
                                <p className="text-xs text-muted-foreground">Stock Value</p>
                                <p className="text-sm font-bold">{newTotalStockValue || '-'}</p>
                            </div>
                        </div>
                    </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)} className="mt-2 sm:mt-0">Cancel</Button>
              <Button type="submit" onClick={handleAddIngredient}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <div className="flex items-center gap-2 -mt-4">
        <div className="relative flex-grow flex items-center bg-white rounded-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <Input 
            placeholder="Search ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => handleSort('name')} className={cn(sortKey === 'name' && 'font-bold text-primary')}>
              {sortKey === 'name' ? (
                  sortDirection === 'asc' ? <ArrowUp className="h-4 w-4 mr-2" /> : <ArrowDown className="h-4 w-4 mr-2" />
              ) : <div className="w-6 mr-2" />}
              Name
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => handleSort('price')} className={cn(sortKey === 'price' && 'font-bold text-primary')}>
              {sortKey === 'price' ? (
                  sortDirection === 'asc' ? <ArrowUp className="h-4 w-4 mr-2" /> : <ArrowDown className="h-4 w-4 mr-2" />
              ) : <div className="w-6 mr-2" />}
              Price
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => handleSort('stock')} className={cn(sortKey === 'stock' && 'font-bold text-primary')}>
              {sortKey === 'stock' ? (
                  sortDirection === 'asc' ? <ArrowUp className="h-4 w-4 mr-2" /> : <ArrowDown className="h-4 w-4 mr-2" />
              ) : <div className="w-6 mr-2" />}
              Stock
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="space-y-4">
        {sortedIngredients.map((ingredient) => (
          <Card key={ingredient.id} className="p-4 flex items-center justify-between rounded-xl shadow-sm">
            <div className="flex items-center">
              <ingredient.icon className="h-5 w-5 text-[hsl(var(--app-blue))] mr-4" />
              <div className="flex-grow">
                <h2 className="font-semibold text-base">{ingredient.name}</h2>
                <p className="text-sm text-gray-500">{renderIngredientDetails(ingredient)}</p>
                 {ingredient.stock !== undefined && (
                  <p className="text-sm text-gray-800 font-bold">
                    Stock: {formatNumber(ingredient.stock)} {ingredient.unit}
                    {calculateTotalStockValue(ingredient) && ` (${calculateTotalStockValue(ingredient)})`}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-0.5">
                <Button variant="ghost" size="icon" onClick={() => updateStock(ingredient.id, 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => updateStock(ingredient.id, -1)} disabled={(ingredient.stock || 0) <= 0}>
                  <Minus className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleEditClick(ingredients.find(i => i.id === ingredient.id)!)}>
                  <Pencil className="h-4 w-4 text-gray-400" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4 text-red-500" />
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
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-stock" className="text-right">Stock</Label>
              <div className="col-span-3 flex items-center justify-between gap-2">
                  <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800" onClick={() => handleStockButton(setEditIngredientData, -1)}>
                      <Minus className="h-4 w-4" />
                  </Button>
                  <div className="relative flex-grow-0 w-20">
                    <Input id="edit-stock" type="text" value={formatNumber(editIngredientData.stock)} onChange={handleNumericChange(setEditIngredientData, 'stock')} className="no-spinner text-center w-full" />
                    {editIngredientData.unit && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{editIngredientData.unit}</span>}
                  </div>
                  <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800" onClick={() => handleStockButton(setEditIngredientData, 1)}>
                      <Plus className="h-4 w-4" />
                  </Button>
              </div>
            </div>
             {(editPricePerUnit || editTotalStockValue) && (
                <div className="grid grid-cols-4 items-start gap-4">
                    <div className="col-span-4">
                        <div className="flex justify-between items-start gap-2">
                            <div className="text-left border rounded-md p-2 flex-1">
                                <p className="text-xs text-muted-foreground">Price per unit</p>
                                <p className="text-sm font-bold">{editPricePerUnit || '-'}</p>
                            </div>
                            <div className="text-right border rounded-md p-2 flex-1">
                                <p className="text-xs text-muted-foreground">Stock Value</p>
                                <p className="text-sm font-bold">{editTotalStockValue || '-'}</p>
                            </div>
                        </div>
                    </div>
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
