'use client';

import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, Clock, Camera, Bookmark, Cookie, Package, Wallet, MoreVertical, Pencil, Trash2, ArrowLeft, ArrowRight, Thermometer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product, type RecipeIngredientItem } from '@/lib/types';
import { Loader } from '@/components/ui/loader';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useIngredients } from '@/hooks/use-ingredients';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { useUser } from '@/firebase';

const SEPARATOR_VALUE = '--- Separator ---';

export default function RecipeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { id: recipeId } = params;
  const { toast } = useToast();

  const { products, loading, toggleFavorite, deleteProduct } = useProducts();
  const { ingredients: allIngredients, loading: ingredientsLoading } = useIngredients();
  const [product, setProduct] = useState<Product | null>(null);
  const [multiplier, setMultiplier] = useState(1);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { user } = useUser();


  useEffect(() => {
    if (!carouselApi) {
      return
    }
 
    setCount(carouselApi.scrollSnapList().length)
    setCurrent(carouselApi.selectedScrollSnap() + 1)
 
    carouselApi.on("select", () => {
      setCurrent(carouselApi.selectedScrollSnap() + 1)
    })
  }, [carouselApi])

  useEffect(() => {
    if (typeof recipeId === 'string' && products.length > 0) {
      const foundProduct = products.find(p => p.id === recipeId);
      if (foundProduct) {
        setProduct(foundProduct);
      } else {
        router.push('/recipes');
      }
    }
  }, [recipeId, products, router]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);
  
  const {
    name,
    imageUrl,
    description,
    cookingTime,
    ingredients,
    instructions,
    featured,
    yieldPerPortion,
    ovenTemperature,
  } = product || {};

  const multipliedIngredients = (quantity: string) => {
    const numericQuantity = parseFloat(quantity);
    if (isNaN(numericQuantity)) return quantity;
    return (numericQuantity * multiplier).toString();
  };

  const nettWeight = useMemo(() => {
    if (!ingredients) return 0;

    const convertToGrams = (quantity: string, unit: string): number => {
        const numericQuantity = parseFloat(multipliedIngredients(quantity));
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

    return ingredients.reduce((total, ingredient) => {
        if (ingredient.name === SEPARATOR_VALUE) return total;
        return total + convertToGrams(ingredient.quantity, ingredient.unit);
    }, 0);
  }, [ingredients, multiplier]);

  const totalCost = useMemo(() => {
    if (!ingredients || !allIngredients.length) return { amount: 0, currency: '' };

    let total = 0;
    let currency = '';

    const getBaseUnit = (unit: string) => {
        if (!unit) return '';
        switch (unit.toLowerCase()) {
            case 'kg':
            case 'g':
                return 'g';
            case 'l':
            case 'ml':
                return 'ml';
            case 'oz':
                return 'oz';
            case 'pcs':
                return 'pcs';
            default:
                return unit;
        }
    }

    const convertToSmallestUnit = (quantity: number, unit: string) => {
        if (!unit) return quantity;
        switch(unit.toLowerCase()) {
            case 'kg': return quantity * 1000;
            case 'l': return quantity * 1000;
            default: return quantity;
        }
    }

    for (const recipeIngredient of ingredients) {
        if (recipeIngredient.name === SEPARATOR_VALUE) continue;
        
        const fullIngredient = allIngredients.find(i => i.name === recipeIngredient.name);
        if (fullIngredient && fullIngredient.price && fullIngredient.weight && fullIngredient.unit && fullIngredient.currency) {
            
            const recipeQty = parseFloat(multipliedIngredients(recipeIngredient.quantity));
            if (isNaN(recipeQty)) continue;

            const priceBaseQty = convertToSmallestUnit(fullIngredient.weight, fullIngredient.unit);
            const recipeBaseQty = convertToSmallestUnit(recipeQty, recipeIngredient.unit);
            
            const recipeBaseUnit = getBaseUnit(recipeIngredient.unit);
            const priceBaseUnit = getBaseUnit(fullIngredient.unit);

            if (priceBaseQty > 0 && recipeBaseUnit === priceBaseUnit) {
                const cost = (fullIngredient.price / priceBaseQty) * recipeBaseQty;
                total += cost;
                if (!currency) {
                    currency = fullIngredient.currency;
                }
            }
        }
    }

    return { amount: total, currency };
  }, [ingredients, allIngredients, multiplier]);

  const totalServings = useMemo(() => {
    if (!nettWeight || !yieldPerPortion || yieldPerPortion <= 0) {
      return 0;
    }
    return Math.ceil(nettWeight / yieldPerPortion);
  }, [nettWeight, yieldPerPortion]);
  
  const costPerServing = useMemo(() => {
    if (totalServings === 0 || totalCost.amount === 0) return 0;
    return totalCost.amount / totalServings;
  }, [totalCost, totalServings]);

  const ingredientGroups = useMemo(() => {
    if (!ingredients) return [];
    
    const groups: RecipeIngredientItem[][] = [];
    let currentGroup: RecipeIngredientItem[] = [];

    for (const ingredient of ingredients) {
      if (ingredient.name === SEPARATOR_VALUE) {
        if (currentGroup.length > 0) {
          groups.push(currentGroup);
        }
        currentGroup = [];
      } else {
        currentGroup.push(ingredient);
      }
    }

    if (currentGroup.length > 0) {
      groups.push(currentGroup);
    }

    return groups;
  }, [ingredients]);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if(product && user) {
      toggleFavorite(product.id);
    }
  };

  const handleDelete = () => {
    if (!product) return;
    deleteProduct(product.id);
    toast({
      title: 'Recipe Deleted',
      description: `${product.name} has been successfully deleted.`,
    });
    router.push('/recipes');
  };

  const cleanInstructions = useMemo(() => {
    return instructions?.filter(step => step.trim()) || [];
  }, [instructions]);

  if (loading || !product || ingredientsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20">
        <Link href="/recipes" passHref>
          <Button variant="ghost" size="icon" className="bg-white/80 rounded-full hover:bg-white">
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </Link>
        {user && (
          <div className="relative h-10 w-10 cursor-pointer flex items-center justify-center bg-white/80 rounded-full hover:bg-white" onClick={handleFavoriteClick}>
            <Bookmark
              className={cn(
                'h-6 w-6 transition-colors',
                featured
                  ? 'fill-destructive stroke-destructive'
                  : 'fill-none stroke-black'
              )}
              strokeWidth={1.5}
            />
          </div>
        )}
      </div>

      <div className="absolute top-0 left-0 w-full h-[60vh] z-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name!}
            fill
            className="object-cover"
            priority
          />
        ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <Camera className="h-12 w-12 text-gray-400" />
            </div>
        )}
      </div>
      
      <div className="absolute top-0 left-0 w-full h-full overflow-y-auto">
        <div className="flex-1 flex flex-col bg-background rounded-t-3xl pt-8 px-6 pb-6 space-y-4 mt-[55vh] z-10 relative">
            <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-bold font-serif flex-1 pr-4">{name}</h2>
                  {user && (
                    <div ref={menuRef}>
                      {isMenuOpen ? (
                        <div className="w-auto p-0 bg-black text-white border-black rounded-lg flex items-center h-10">
                          <Link href={`/recipes/${product.id}/edit`} className="flex items-center justify-center h-10 w-10">
                            <Pencil className="h-4 w-4 text-white" />
                          </Link>
                          <Separator orientation="vertical" className="bg-gray-700 h-5" />
                          <Button variant="ghost" className="h-10 w-10 p-0" onClick={() => setIsDeleteAlertOpen(true)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      ) : (
                        <Button variant="ghost" size="icon" className="h-10 w-10 flex-shrink-0" onClick={() => setIsMenuOpen(true)}>
                          <MoreVertical className="h-5 w-5 text-black" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
                
                {description && <p className="text-gray-500 pt-2">{description}</p>}
            </div>

            <div className="mt-4 flex items-center gap-2 text-gray-800 font-semibold pt-4">
                <Wallet className="h-5 w-5 text-gray-400" />
                <span>
                    {totalCost.currency} {totalCost.amount.toLocaleString('de-DE', { maximumFractionDigits: 0 })}
                </span>
                {costPerServing > 0 && (
                    <span className="text-gray-500 font-normal">
                        ({totalCost.currency} {costPerServing.toLocaleString('de-DE', { maximumFractionDigits: 0 })} / serving)
                    </span>
                )}
            </div>

            <div className="grid grid-cols-4 gap-4 my-4">
                <InfoCard icon={Clock} title="Cooking" value={`${cookingTime || 'N/A'}`} unit="mins" />
                {ovenTemperature && <InfoCard icon={Thermometer} title="Oven" value={`${ovenTemperature}`} unit="°C" />}
                <InfoCard icon={Cookie} title="Yield" value={`${yieldPerPortion || 'N/A'}`} unit="g" />
                <InfoCard icon={Package} title="Servings" value={`${totalServings}`} unit="pcs" />
            </div>

            {ingredientGroups && ingredientGroups.length > 0 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Ingredients ({ingredients?.filter(ing => ing.name !== SEPARATOR_VALUE).length})</h3>
                  <div className="flex items-center border border-gray-200 rounded-md p-0.5 bg-gray-100">
                    {[1, 2, 3, 4].map((m) => (
                      <Button
                        key={m}
                        size="sm"
                        className={cn(
                          "h-7 w-10 text-xs",
                          multiplier === m
                            ? "bg-white text-black shadow-sm"
                            : "bg-transparent text-gray-500"
                        )}
                        onClick={() => setMultiplier(m)}
                      >
                        {m}x
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {ingredientGroups.map((group, groupIndex) => (
                    <div key={`group-${groupIndex}`} className="bg-white p-4 rounded-xl shadow-sm space-y-3">
                      {group.map((ing, ingIndex) => (
                        <React.Fragment key={ing.id}>
                          <div className="flex items-center justify-between">
                            <p className="font-semibold">{ing.name}</p>
                            <p className="text-sm text-gray-400">{multipliedIngredients(ing.quantity)} {ing.unit}</p>
                          </div>
                          {ingIndex < group.length - 1 && <Separator />}
                        </React.Fragment>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cleanInstructions.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold font-serif">Instructions</h3>
                <Carousel setApi={setCarouselApi} className="w-full">
                  <CarouselContent>
                    {cleanInstructions.map((step, index) => (
                      <CarouselItem key={index}>
                        <div className="p-1">
                          <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center text-center space-y-4 aspect-[4/3] justify-center">
                            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex-shrink-0">
                              {index + 1}
                            </span>
                            <p className="text-gray-700">{step}</p>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {count > 1 && (
                    <div className="flex items-center justify-center space-x-4 mt-4">
                      <CarouselPrevious className="static translate-y-0"/>
                      <div className="py-2 text-center text-sm text-muted-foreground">
                        Step {current} of {count}
                      </div>
                      <CarouselNext className="static translate-y-0"/>
                    </div>
                  )}
                </Carousel>
              </div>
            )}
          <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
            <AlertDialogContent variant="destructive">
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the recipe.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}


function InfoCard({ icon: Icon, title, value, unit }: { icon: React.ElementType, title: string, value: string, unit?: string }) {
    return (
        <div className="bg-white p-3 rounded-xl shadow-sm flex flex-col justify-between text-left h-full">
            <Icon className="h-5 w-5 text-gray-600 mb-4" />
            <div>
              <p className="text-xs text-gray-500">{title}</p>
              <p className="font-bold text-sm">{value}
                {unit && <span className="font-normal text-gray-500 ml-1">{unit}</span>}
              </p>
            </div>
        </div>
    );
}
