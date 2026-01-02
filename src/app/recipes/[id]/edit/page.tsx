'use client';

import React, { useState, useRef, ChangeEvent, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { ChevronLeft, Camera, Plus, Trash2, X, GripVertical } from 'lucide-react';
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
} from '@/components/ui/dialog';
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
import { useCategories } from '@/hooks/use-categories';
import { useProducts } from '@/hooks/use-products';
import { useToast } from '@/hooks/use-toast';
import { type Product, type RecipeIngredientItem } from '@/lib/types';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { iconMap, iconList } from '@/lib/icons';
import { Loader } from '@/components/ui/loader';
import { cn } from '@/lib/utils';
import { useIngredients } from '@/hooks/use-ingredients';
import { Separator } from '@/components/ui/separator';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { useUser } from '@/firebase';


const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

const SEPARATOR_VALUE = '--- Separator ---';

function SortableIngredientItem({ ingredient, index, onIngredientChange, onRemoveIngredient, allIngredients, children }: { ingredient: RecipeIngredientItem, index: number, onIngredientChange: (index: number, field: keyof RecipeIngredientItem, value: string) => void, onRemoveIngredient: (index: number) => void, allIngredients: any[], children: React.ReactNode}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({id: ingredient.id});
    
    const style = {
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" {...attributes} {...listeners} className="cursor-grab touch-none bg-gray-100 rounded-md">
                <GripVertical className="h-5 w-5 text-gray-400" />
            </Button>
            {children}
        </div>
    );
}

function SortableInstructionItem({ step, index, onInstructionChange, onRemoveInstruction, children }: { step: string, index: number, onInstructionChange: (index: number, value: string) => void, onRemoveInstruction: (index: number) => void, children: React.ReactNode}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({id: `instruction-${index}`});
    
    const style = {
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-start space-x-2">
            <Button variant="ghost" size="icon" {...attributes} {...listeners} className="cursor-grab mt-1 touch-none bg-gray-100 rounded-md">
                <GripVertical className="h-5 w-5 text-gray-400" />
            </Button>
            {children}
        </div>
    );
}


export default function EditRecipePage() {
  const router = useRouter();
  const params = useParams();
  const { id: recipeId } = params;

  const { categories, addCategory: addNewCategoryHook } = useCategories();
  const { products: allProducts, updateProduct, deleteProduct } = useProducts();
  const { ingredients: allIngredients, loading: ingredientsLoading } = useIngredients();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();

  const [product, setProduct] = useState<Product | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [recipeIngredients, setRecipeIngredients] = useState<RecipeIngredientItem[]>([]);
  const [instructions, setInstructions] = useState<string[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [yieldPerPortion, setYieldPerPortion] = useState<number | undefined>();
  const [yieldUnit, setYieldUnit] = useState('');
  const [cookingTime, setCookingTime] = useState<number | undefined>();
  const [ovenTemperature, setOvenTemperature] = useState<number | undefined>();


  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState(iconList[0]);
  const [errors, setErrors] = useState<{ name?: boolean }>({});
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    if (!isUserLoading && !user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Required',
        description: 'You must be logged in to edit a recipe.',
      });
      router.push(`/recipes/${recipeId}`);
    }
  }, [user, isUserLoading, router, toast, recipeId]);
  
  useEffect(() => {
    if (typeof recipeId === 'string' && allProducts.length > 0) {
      const productToEdit = allProducts.find(p => p.id === recipeId);
      if (productToEdit) {
        setProduct(productToEdit);
        setName(productToEdit.name);
        setDescription(productToEdit.description || '');
        setCategory(productToEdit.category || '');
        setRecipeIngredients(Array.isArray(productToEdit.ingredients) ? productToEdit.ingredients : []);
        if(Array.isArray(productToEdit.instructions)) {
          setInstructions(productToEdit.instructions);
        } else if (typeof productToEdit.instructions === 'string') {
          setInstructions(productToEdit.instructions.split('\n').filter(s => s.trim() !== ''));
        } else {
          setInstructions([]);
        }
        setImagePreview(productToEdit.imageUrl || null);
        setYieldPerPortion(productToEdit.yieldPerPortion ?? undefined);
        setYieldUnit(productToEdit.yieldUnit || '');
        setCookingTime(productToEdit.cookingTime ?? undefined);
        setOvenTemperature(productToEdit.ovenTemperature ?? undefined);
      } else {
        toast({
          variant: 'destructive',
          title: 'Recipe not found',
        });
        router.push('/recipes');
      }
    }
  }, [recipeId, allProducts, router, toast]);

  const nettWeight = useMemo(() => {
    const convertToGrams = (quantity: string, unit: string): number => {
        const numericQuantity = parseFloat(quantity);
        if (isNaN(numericQuantity)) return 0;

        switch (unit.toLowerCase()) {
            case 'kg': return numericQuantity * 1000;
            case 'l': return numericQuantity * 1000; // Simplified conversion
            case 'g': return numericQuantity;
            case 'ml': return numericQuantity; // Simplified conversion
            case 'oz': return numericQuantity * 28.35;
            default: return 0; // pcs, etc.
        }
    };

    return recipeIngredients.reduce((total, ingredient) => {
        if (ingredient.name === SEPARATOR_VALUE) return total;
        return total + convertToGrams(ingredient.quantity, ingredient.unit);
    }, 0);
  }, [recipeIngredients]);

  const totalServings = useMemo(() => {
    if (!nettWeight || !yieldPerPortion || yieldPerPortion <= 0) {
      return 0;
    }
    return Math.ceil(nettWeight / yieldPerPortion);
  }, [nettWeight, yieldPerPortion]);


  function handleIngredientsDragEnd(event: DragEndEvent) {
    const {active, over} = event;
    
    if (active.id !== over?.id) {
      setRecipeIngredients((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over!.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }
  
  function handleInstructionsDragEnd(event: DragEndEvent) {
    const {active, over} = event;
    
    if (active.id !== over?.id) {
      setInstructions((items) => {
        const oldIndex = items.findIndex((_, index) => `instruction-${index}` === active.id);
        const newIndex = items.findIndex((_, index) => `instruction-${index}` === over!.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit
        toast({
          variant: "destructive",
          title: "File Too Large",
          description: "Image size cannot exceed 1MB. Please choose a smaller file.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!product) return;

    setErrors({});
    if (!name) {
      setErrors({ name: true });
      toast({
        variant: 'destructive',
        title: 'Form Incomplete',
        description: 'Please fill out recipe name.',
      });
      return;
    }
    
    setIsSaving(true);
    try {
      const updatedRecipe: Partial<Product> = {
        name: capitalizeWords(name),
        description,
        category,
        ingredients: recipeIngredients,
        instructions: instructions.filter(step => step.trim() !== ''),
        imageUrl: imagePreview || '',
        yieldPerPortion: yieldPerPortion ?? null,
        yieldUnit: yieldUnit ?? null,
        cookingTime: cookingTime ?? null,
        ovenTemperature: ovenTemperature ?? null,
      };

      await updateProduct(product.id, updatedRecipe);

      toast({
        title: 'Recipe Updated',
        description: `${name} has been successfully updated.`,
      });

      router.push(`/recipes/${product.id}`);

    } catch(error) {
      console.error("Error updating recipe:", error);
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not update the recipe. Please try again.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = () => {
    if (!product) return;
    deleteProduct(product.id);
    toast({
      title: 'Recipe Deleted',
      description: `${name} has been successfully deleted.`,
    });
    router.push('/recipes');
  };

  const handleAddCategory = () => {
    const finalNewName = capitalizeWords(newCategoryName.trim());
    if (finalNewName && !categories.find(c => c.name.toLowerCase() === finalNewName.toLowerCase())) {
        addNewCategoryHook(finalNewName, newCategoryIcon);
        toast({
            title: "Category Added",
            description: `The category "${finalNewName}" has been created.`,
        });
        setNewCategoryName('');
        setNewCategoryIcon(iconList[0]);
        setCategory(finalNewName);
        setIsAddCategoryOpen(false);
    }
  };
  
  const handleRemoveImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };
  
  const handleAddIngredient = () => {
    setRecipeIngredients([...recipeIngredients, { id: Date.now().toString(), name: '', quantity: '', unit: '' }]);
  };

  const handleIngredientChange = (index: number, field: keyof RecipeIngredientItem, value: string) => {
    const newIngredients = [...recipeIngredients];
    (newIngredients[index] as any)[field] = value;
    
    if (field === 'name') {
      if (value === SEPARATOR_VALUE) {
        newIngredients[index].unit = '';
        newIngredients[index].quantity = '';
      } else {
        const selectedIngredient = allIngredients.find(ing => ing.name === value);
        if (selectedIngredient) {
          newIngredients[index].unit = selectedIngredient.unit || '';
        }
      }
    }
    
    setRecipeIngredients(newIngredients);
  };
  
  const handleRemoveIngredient = (index: number) => {
    const newIngredients = recipeIngredients.filter((_, i) => i !== index);
    setRecipeIngredients(newIngredients);
  };

  const handleInstructionChange = (index: number, value: string) => {
    const newInstructions = [...instructions];
    newInstructions[index] = value;
    setInstructions(newInstructions);
  };

  const handleAddInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const handleRemoveInstruction = (index: number) => {
    const newInstructions = instructions.filter((_, i) => i !== index);
    setInstructions(newInstructions);
  };

  const sortedIngredients = useMemo(() => {
    const separatorOption = { id: SEPARATOR_VALUE, name: SEPARATOR_VALUE };
    const sorted = [...allIngredients].sort((a, b) => a.name.localeCompare(b.name));
    return [separatorOption, ...sorted];
  }, [allIngredients]);

  const userCategories = useMemo(() => {
    return categories.filter(c => c.name !== 'All' && c.name !== 'Uncategorized').sort((a, b) => a.name.localeCompare(b.name));
  }, [categories]);
  
  if (isUserLoading || !user || !product || ingredientsLoading) {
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
          <Link href={`/recipes/${product.id}`} passHref>
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <h1 className="font-serif text-2xl font-bold">Edit Recipe</h1>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
              <Trash2 className="h-5 w-5" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent variant="destructive">
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the recipe.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </header>

      <div className="space-y-6">
        <div
          className="bg-gray-100 rounded-xl w-full aspect-video flex items-center justify-center cursor-pointer relative border-2 border-dashed border-gray-300"
          onClick={() => !imagePreview && fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
            accept="image/*"
          />
          {imagePreview ? (
            <>
              <Image
                src={imagePreview}
                alt="Recipe preview"
                fill
                className="object-cover rounded-xl"
              />
              <Button 
                variant="destructive" 
                size="icon" 
                className="absolute top-2 right-2 h-8 w-8 rounded-full z-10 border-2 border-white"
                onClick={handleRemoveImage}
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <div className="text-center text-gray-400">
              <Camera className="h-10 w-10 mx-auto" />
              <p>Add Photo</p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Input
            placeholder="Recipe Name"
            value={name}
            onChange={(e) => setName(capitalizeWords(e.target.value))}
            className={cn("bg-white", errors.name && "border-red-500")}
          />
          <Textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-white no-scrollbar"
          />
        </div>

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
                <DialogHeader>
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
                    <Button type="button" variant="outline" onClick={() => setIsAddCategoryOpen(false)}>Cancel</Button>
                    <Button type="submit" onClick={handleAddCategory}>Save</Button>
                </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-col space-y-2">
            <div className="grid grid-cols-2 gap-2">
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Cooking Time (min)</p>
                    <Input
                        type="number"
                        placeholder="..."
                        value={cookingTime ?? ''}
                        onChange={(e) => setCookingTime(e.target.value === '' ? undefined : parseInt(e.target.value))}
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                    />
                </div>
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                  <p className="text-xs text-muted-foreground">Oven Temp (°C)</p>
                   <Input
                      type="number"
                      placeholder="..."
                      value={ovenTemperature ?? ''}
                      onChange={(e) => setOvenTemperature(e.target.value === '' ? undefined : parseInt(e.target.value))}
                      className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                  />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Nett Weight (g)</p>
                    <Input
                        type="text"
                        value={`${nettWeight.toLocaleString('de-DE')}`}
                        disabled
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center disabled:cursor-text disabled:opacity-100"
                    />
                </div>
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Yield</p>
                    <div className='flex items-center justify-center'>
                      <Input
                        type="number"
                        placeholder="..."
                        value={yieldPerPortion ?? ''}
                        onChange={(e) => setYieldPerPortion(e.target.value === '' ? undefined : parseInt(e.target.value))}
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                      />
                      <Input
                        type="text"
                        placeholder="Unit"
                        value={yieldUnit}
                        onChange={(e) => setYieldUnit(e.target.value)}
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 w-full text-center"
                      />
                    </div>
                </div>
                 <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Servings</p>
                    <Input
                        type="text"
                        value={totalServings}
                        disabled
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center disabled:cursor-text disabled:opacity-100"
                    />
                </div>
            </div>
        </div>

        <div className="space-y-2">
          <Label>Ingredients</Label>
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleIngredientsDragEnd}
          >
            <SortableContext 
              items={recipeIngredients}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {recipeIngredients.map((ingredient, index) => (
                  <SortableIngredientItem 
                    key={ingredient.id}
                    ingredient={ingredient}
                    index={index}
                    onIngredientChange={handleIngredientChange}
                    onRemoveIngredient={handleRemoveIngredient}
                    allIngredients={sortedIngredients}
                  >
                    <Select
                      value={ingredient.name}
                      onValueChange={(value) => handleIngredientChange(index, 'name', value)}
                    >
                      <SelectTrigger className="bg-white">
                        <SelectValue placeholder="Select Ingredient" />
                      </SelectTrigger>
                      <SelectContent>
                        {sortedIngredients.map((ing) => (
                          ing.name === SEPARATOR_VALUE ? (
                              <SelectItem key={ing.id} value={SEPARATOR_VALUE} >{SEPARATOR_VALUE}</SelectItem>
                          ) : (
                              <SelectItem key={ing.id} value={ing.name}>
                              {ing.name}
                              </SelectItem>
                          )
                        ))}
                      </SelectContent>
                    </Select>
                    
                    {ingredient.name === SEPARATOR_VALUE ? (
                      <div className='w-full flex items-center'>
                        <Separator className='flex-grow' />
                      </div>
                    ) : (
                      <div className="relative w-24 flex-shrink-0">
                        <Input
                          type="text"
                          placeholder="Qty"
                          value={ingredient.quantity}
                          onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value.replace(/[^0-9.]/g, ''))}
                          className="bg-white pr-10 no-spinner text-right"
                        />
                        {ingredient.unit && (
                          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">
                            {ingredient.unit}
                          </span>
                        )}
                      </div>
                    )}
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveIngredient(index)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>                  </SortableIngredientItem>
                ))}
              </div>
            </SortableContext>
          </DndContext>
          <Button variant="outline" onClick={handleAddIngredient} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Ingredient
          </Button>
        </div>


        <div className="space-y-2">
          <Label>Step-by-step Instructions</Label>
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleInstructionsDragEnd}
          >
            <SortableContext 
              items={instructions.map((_, index) => `instruction-${index}`)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {instructions.map((step, index) => (
                  <SortableInstructionItem 
                    key={`instruction-${index}`}
                    step={step}
                    index={index}
                    onInstructionChange={handleInstructionChange}
                    onRemoveInstruction={handleRemoveInstruction}
                  >
                    <span className="font-semibold text-gray-500 pt-2">{index + 1}.</span>
                    <Textarea
                      placeholder={`Step ${index + 1}`}
                      value={step}
                      onChange={(e) => handleInstructionChange(index, e.target.value)}
                      className="bg-white flex-grow no-scrollbar"
                      rows={1}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveInstruction(index)}
                      className="mt-1"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </SortableInstructionItem>
                ))}
              </div>
            </SortableContext>
          </DndContext>
          <Button variant="outline" onClick={handleAddInstruction} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Step
          </Button>
        </div>
      </div>

      <div className="mt-auto pt-6 flex items-center gap-4">
        <Link href={`/recipes/${product.id}`} passHref className="flex-1">
          <Button variant="outline" className="w-full" disabled={isSaving}>
            Cancel
          </Button>
        </Link>
        <Button className="flex-1" onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </div>
  );
}
