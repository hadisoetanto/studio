'use client';

import { useState, useRef, ChangeEvent, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { ChevronLeft, Camera, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { useCategories } from '@/hooks/use-categories';
import { useProducts } from '@/hooks/use-products';
import { useIngredients } from '@/hooks/use-ingredients';
import { useToast } from '@/hooks/use-toast';
import { type Product, type RecipeIngredient } from '@/lib/types';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { iconMap, iconList } from '@/lib/icons';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Loader } from '@/components/ui/loader';

const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

const units = ['g', 'kg', 'ml', 'L', 'oz', 'pcs'];

export default function EditRecipePage() {
  const router = useRouter();
  const params = useParams();
  const { id: recipeId } = params;

  const { categories, addCategory: addNewCategoryHook } = useCategories();
  const { ingredients: availableIngredients } = useIngredients();
  const { products: allProducts, updateProduct } = useProducts();
  const { toast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [recipeIngredients, setRecipeIngredients] = useState<RecipeIngredient[]>([]);
  const [instructions, setInstructions] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState(iconList[0]);
  
  const [isAddIngredientOpen, setIsAddIngredientOpen] = useState(false);
  const [currentIngredient, setCurrentIngredient] = useState<string | undefined>(undefined);
  const [currentQuantity, setCurrentQuantity] = useState('');
  const [currentUnit, setCurrentUnit] = useState(units[0]);

  useEffect(() => {
    if (recipeId && allProducts.length > 0) {
      const productToEdit = allProducts.find(p => p.id === recipeId);
      if (productToEdit) {
        setProduct(productToEdit);
        setName(productToEdit.name);
        setDescription(productToEdit.description || '');
        setCategory(productToEdit.category || '');
        setRecipeIngredients(Array.isArray(productToEdit.ingredients) ? productToEdit.ingredients : []);
        setInstructions(productToEdit.instructions || '');
        setImage(productToEdit.imageUrl || null);
      } else {
        // Handle case where product is not found
        toast({
          variant: 'destructive',
          title: 'Recipe not found',
        });
        router.push('/recipes');
      }
    }
  }, [recipeId, allProducts, router, toast]);


  const sortedAvailableIngredients = useMemo(() => {
    return [...availableIngredients].sort((a, b) => a.name.localeCompare(b.name));
  }, [availableIngredients]);


  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!name) {
      toast({
        variant: 'destructive',
        title: 'Form Incomplete',
        description: 'Please fill out recipe name.',
      });
      return;
    }
    if (!product) return;

    const updatedRecipe: Partial<Product> = {
      name,
      description,
      category,
      ingredients: recipeIngredients,
      instructions,
      imageUrl: image || undefined, // Pass undefined if image is null
    };

    updateProduct(product.id, updatedRecipe);

    toast({
      title: 'Recipe Updated',
      description: `${name} has been successfully updated.`,
    });

    router.push('/recipes');
  };

  const handleAddCategory = () => {
    const finalNewName = newCategoryName.trim();
    if (finalNewName && !categories.find(c => c.name.toLowerCase() === finalNewName.toLowerCase())) {
        addNewCategoryHook(finalNewName, newCategoryIcon);
        toast({
            title: "Category Added",
            description: `The category "${finalNewName}" has been created.`,
        });
        setNewCategoryName('');
        setNewCategoryIcon(iconList[0]);
        setCategory(finalNewName); // auto-select the new category
        setIsAddCategoryOpen(false);
    }
  };

  const handleAddIngredient = () => {
    if (!currentIngredient || !currentQuantity || !currentUnit) {
      toast({
          variant: 'destructive',
          title: 'Ingredient Incomplete',
          description: 'Please select an ingredient and specify the quantity and unit.',
      });
      return;
    }
    const selectedIngredient = availableIngredients.find(i => i.id === currentIngredient);
    if (!selectedIngredient) return;

    setRecipeIngredients(prev => [...prev, { 
      id: selectedIngredient.id, 
      name: selectedIngredient.name, 
      quantity: parseFloat(currentQuantity),
      unit: currentUnit as any
    }]);

    setCurrentIngredient(undefined);
    setCurrentQuantity('');
    setCurrentUnit(units[0]);
    setIsAddIngredientOpen(false);
  };

  const handleRemoveIngredient = (ingredientId: string) => {
    setRecipeIngredients(prev => prev.filter(i => i.id !== ingredientId));
  };


  const userCategories = categories.filter(c => c.name !== 'All' && c.name !== 'Uncategorized');

  if (!product) {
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
          <Link href="/recipes" passHref>
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <h1 className="font-serif text-2xl font-bold">Edit Recipe</h1>
        </div>
      </header>

      <div className="space-y-6">
        <div
          className="bg-gray-100 rounded-xl w-full aspect-video flex items-center justify-center cursor-pointer relative border-2 border-dashed border-gray-300"
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
            accept="image/*"
          />
          {image ? (
            <Image
              src={image}
              alt="Recipe preview"
              fill
              className="object-cover rounded-xl"
            />
          ) : (
            <div className="text-center text-gray-400">
              <Camera className="h-10 w-10 mx-auto" />
              <p>Add Photo</p>
            </div>
          )}
        </div>

        <Input
          placeholder="Recipe Name"
          value={name}
          onChange={(e) => setName(capitalizeWords(e.target.value))}
          className="bg-white"
        />

        <Textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-white no-scrollbar"
        />

        <div className="flex items-center space-x-2">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {userCategories.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="bg-white aspect-square h-10 w-10 flex-shrink-0">
                    <Plus className="h-4 w-4" />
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
                    <Button type="button" variant="outline" onClick={() => setIsAddCategoryOpen(false)} className="mt-2 sm:mt-0">Cancel</Button>
                    <Button type="submit" onClick={handleAddCategory}>Save</Button>
                </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div>
            <Label>Ingredients</Label>
            <div className="space-y-2 mt-2">
                {recipeIngredients.map((ing) => (
                    <Card key={ing.id} className="p-2 flex justify-between items-center bg-white">
                        <span className="font-medium">{ing.name}</span>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">{ing.quantity} {ing.unit}</span>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-red-500" onClick={() => handleRemoveIngredient(ing.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
            <Dialog open={isAddIngredientOpen} onOpenChange={setIsAddIngredientOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline" className="w-full mt-2">
                        <Plus className="h-4 w-4 mr-2" /> Add Ingredient
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Ingredient</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <Select value={currentIngredient} onValueChange={setCurrentIngredient}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select an ingredient" />
                            </SelectTrigger>
                            <SelectContent>
                                {sortedAvailableIngredients
                                  .map((ing) => (
                                    <SelectItem key={ing.id} value={ing.id}>{ing.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <div className="grid grid-cols-3 gap-2">
                            <Input 
                                type="number" 
                                placeholder="Quantity" 
                                value={currentQuantity}
                                onChange={(e) => setCurrentQuantity(e.target.value)}
                                className="col-span-2"
                            />
                            <Select value={currentUnit} onValueChange={setCurrentUnit}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                           <Button type="button" variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleAddIngredient}>Add</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>


        <Textarea
          placeholder="Step-by-step instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          className="bg-white min-h-[150px] no-scrollbar"
        />
      </div>

      <div className="mt-auto flex items-center gap-4">
        <Link href="/recipes" passHref className="flex-1">
          <Button variant="outline" className="w-full">
            Cancel
          </Button>
        </Link>
        <Button className="flex-1" onClick={handleSave}>
          Save
        </Button>
      </div>
    </div>
  );
}
