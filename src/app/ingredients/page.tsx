'use client';

import { Pencil, Trash2, Plus, ArrowUpDown, ArrowUp, ArrowDown, Search, Minus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
import { Header } from '@/components/layout/Header';
import { ScrollArea } from '@/components/ui/scroll-area';

const units = ['g', 'kg', 'ml', 'L', 'oz', 'pcs'];
const currencies = ['Rp', '$'];

const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

type SortKey = 'name' | 'price' | 'stock';
type SortDirection = 'asc' | 'desc';

export default function IngredientsPage() {
  const { ingredients, loading, addIngredient, deleteIngredient, updateIngredient } = useIngredients();
  const { toast } = useToast();
  
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);
  const [editIngredientData, setEditIngredientData] = useState<Partial<Ingredient>>({});
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchQuery, setSearchQuery] = useState('');

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newIngredientData, setNewIngredientData] = useState<Partial<Ingredient>>({
    unit: 'g',
    currency: 'Rp',
    stock: 0,
  });
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [ingredientToDelete, setIngredientToDelete] = useState<Ingredient | null>(null);
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
    setIsSortMenuOpen(false);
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
        const displayUnit = baseUnit;
        if (unit === 'pcs') {
          return `${currency} ${price.toLocaleString('de-DE', { maximumFractionDigits: 0 })} / pcs`;
        }
        return `${currency} ${pricePerBaseUnit.toLocaleString('de-DE', { maximumFractionDigits: 0 })} / ${displayUnit}`;
      }
    }
    return null;
  };

  const calculateNetValue = (data: Partial<Ingredient>): string | null => {
    if (data.price && data.weight && data.stock && data.currency) {
      const { price, weight, stock, currency } = data;
      if (weight > 0) {
        const netValue = (price / weight) * stock;
        return `${currency} ${netValue.toLocaleString('de-DE', { maximumFractionDigits: 0 })}`;
      }
    }
    return null;
  };

  const editPricePerUnit = useMemo(() => calculatePricePerUnit(editIngredientData), [editIngredientData]);
  const newPricePerUnit = useMemo(() => calculatePricePerUnit(newIngredientData), [newIngredientData]);
  
  const editNetValue = useMemo(() => calculateNetValue(editIngredientData), [editIngredientData]);
  const newNetValue = useMemo(() => calculateNetValue(newIngredientData), [newIngredientData]);

  const displayIngredients: DisplayIngredient[] = useMemo(() => {
    return ingredients.map(i => ({
      ...i,
    }));
  }, [ingredients]);

  const handleDeleteRequest = (ingredient: Ingredient) => {
    setIngredientToDelete(ingredient);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (ingredientToDelete) {
      deleteIngredient(ingredientToDelete.name);
      toast({
          title: "Ingredient Deleted",
          description: `The ingredient "${ingredientToDelete.name}" has been deleted.`,
      });
    }
    setIsDeleteDialogOpen(false);
    setIngredientToDelete(null);
  };


  const handleEditClick = (ingredient: Ingredient) => {
    setEditingIngredient(ingredient);
    setEditIngredientData(ingredient);
    setIsEditDialogOpen(true);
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
    setIsEditDialogOpen(false);
  };
  
  const handleAddIngredient = () => {
    const { name, weight, unit, price, currency, stock } = newIngredientData;
    const finalNewName = name?.trim();
    if (finalNewName && !ingredients.find(i => i.name.toLowerCase() === finalNewName.toLowerCase())) {
        const ingredientToAdd = {
          name: finalNewName,
          weight: weight === undefined ? null : weight,
          unit: unit === undefined ? null : unit,
          price: price === undefined ? null : price,
          currency: currency === undefined ? null : currency,
          stock: stock === undefined ? null : stock,
        };
        addIngredient(ingredientToAdd);
        toast({
            title: "Ingredient Added",
            description: `The ingredient "${finalNewName}" has been created.`,
        });
        setNewIngredientData({ unit: 'g', currency: 'Rp', stock: 0 });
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
    <div data-page="ingredients">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
        <Header 
          title="Ingredients"
          rightAction={
              <div className="flex items-center space-x-2">
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Plus className="h-6 w-6" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent hideCloseButton>
                    <DialogHeader>
                      <DialogTitle>Add New Ingredient</DialogTitle>
                    </DialogHeader>
                    <ScrollArea className="max-h-[60vh] -mx-6 px-6">
                      <div className="space-y-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="add-name" className="text-right">Name</Label>
                          <Input id="add-name" value={newIngredientData.name || ''} onChange={handleNameChange(setNewIngredientData)} className="col-span-3" placeholder="Ingredient name" />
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
                            <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800 flex-shrink-0" onClick={() => handleStockButton(setNewIngredientData, -1)}>
                                <Minus className="h-4 w-4" />
                            </Button>
                            <div className="relative flex-grow-0 w-20">
                              <Input id="add-stock" type="text" value={formatNumber(newIngredientData.stock)} onChange={handleNumericChange(setNewIngredientData, 'stock')} className="no-spinner text-center w-full" />
                              {newIngredientData.unit && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{newIngredientData.unit}</span>}
                            </div>
                            <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800 flex-shrink-0" onClick={() => handleStockButton(setNewIngredientData, 1)}>
                                <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex justify-between items-start gap-2">
                          <div className="border rounded-md p-2 flex-1">
                              <p className="text-xs text-muted-foreground">Price per unit</p>
                              <p className="font-bold">{newPricePerUnit || '-'}</p>
                          </div>
                          <div className="border rounded-md p-2 flex-1">
                              <p className="text-xs text-muted-foreground">Net Value</p>
                              <p className="font-bold">{newNetValue || '-'}</p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                      <Button type="submit" onClick={handleAddIngredient}>Save</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
          }
        />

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
          <DropdownMenu open={isSortMenuOpen} onOpenChange={setIsSortMenuOpen}>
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
                <div className="flex-grow">
                  <h2 className="font-semibold text-base">{ingredient.name}</h2>
                  <p className="text-sm text-gray-500">{renderIngredientDetails(ingredient)}</p>
                   {ingredient.stock !== undefined && (
                    <p className="text-sm text-gray-800 font-bold">
                      Stock: {formatNumber(ingredient.stock)} {ingredient.unit}
                    </p>
                  )}
                </div>
              </div>
                <div className="flex items-center space-x-0.5">
                    <Button variant="ghost" size="icon" onClick={() => handleEditClick(ingredients.find(i => i.id === ingredient.id)!)}>
                      <Pencil className="h-4 w-4 text-gray-400" />
                    </Button>
                    <AlertDialog open={isDeleteDialogOpen && ingredientToDelete?.id === ingredient.id} onOpenChange={(open) => { if(!open) { setIngredientToDelete(null); } setIsDeleteDialogOpen(open);}}>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteRequest(ingredient)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-destructive text-destructive-foreground">
                          <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                              This will permanently delete this ingredient.
                          </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <Button onClick={() => setIsDeleteDialogOpen(false)} className="bg-transparent text-white border-0 hover:bg-white/20">Cancel</Button>
                            <Button onClick={handleDeleteConfirm} className="bg-white text-black hover:bg-white/90">Delete</Button>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </div>
            </Card>
          ))}
        </div>
        
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent hideCloseButton>
            <DialogHeader>
              <DialogTitle>Edit Ingredient</DialogTitle>
            </DialogHeader>
            <ScrollArea className="max-h-[60vh] -mx-6 px-6">
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-name" className="text-right">Name</Label>
                  <Input id="edit-name" value={editIngredientData.name || ''} onChange={handleNameChange(setEditIngredientData)} className="col-span-3" />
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
                      <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800 flex-shrink-0" onClick={() => handleStockButton(setEditIngredientData, -1)}>
                          <Minus className="h-4 w-4" />
                      </Button>
                      <div className="relative flex-grow-0 w-20">
                        <Input id="edit-stock" type="text" value={formatNumber(editIngredientData.stock)} onChange={handleNumericChange(setEditIngredientData, 'stock')} className="no-spinner text-center w-full" />
                        {editIngredientData.unit && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{editIngredientData.unit}</span>}
                      </div>
                      <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800 flex-shrink-0" onClick={() => handleStockButton(setEditIngredientData, 1)}>
                          <Plus className="h-4 w-4" />
                      </Button>
                  </div>
                </div>
                <div className="flex justify-between items-start gap-2">
                  <div className="border rounded-md p-2 flex-1">
                      <p className="text-xs text-muted-foreground">Price per unit</p>
                      <p className="font-bold">{editPricePerUnit || '-'}</p>
                  </div>
                  <div className="border rounded-md p-2 flex-1">
                      <p className="text-xs text-muted-foreground">Net Value</p>
                      <p className="font-bold">{editNetValue || '-'}</p>
                  </div>
                </div>
              </div>
            </ScrollArea>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button type="submit" onClick={handleEditSaveChanges}>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
