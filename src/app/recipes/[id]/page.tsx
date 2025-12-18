'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, Clock, Camera, Heart, Crown, Users, Package, Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product, type RecipeIngredientItem } from '@/lib/types';
import { Loader } from '@/components/ui/loader';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useIngredients } from '@/hooks/use-ingredients';

const SEPARATOR_VALUE = '--- Separator ---';

export default function RecipeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { id: recipeId } = params;

  const { products, loading, toggleFavorite } = useProducts();
  const { ingredients: allIngredients, loading: ingredientsLoading } = useIngredients();
  const [product, setProduct] = useState<Product | null>(null);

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

  const nettWeight = useMemo(() => {
    if (!product?.ingredients) return 0;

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

    return product.ingredients.reduce((total, ingredient) => {
        if (ingredient.name === SEPARATOR_VALUE) return total;
        return total + convertToGrams(ingredient.quantity, ingredient.unit);
    }, 0);
  }, [product?.ingredients]);

  const totalPcs = useMemo(() => {
    if (!nettWeight || !product?.yieldPerPortion || product.yieldPerPortion <= 0) {
      return 0;
    }
    return Math.ceil(nettWeight / product.yieldPerPortion);
  }, [nettWeight, product?.yieldPerPortion]);
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if(product) {
      toggleFavorite(product.id);
    }
  };

  const ingredientGroups = useMemo(() => {
    if (!product?.ingredients) return [];
    
    const groups: RecipeIngredientItem[][] = [];
    let currentGroup: RecipeIngredientItem[] = [];

    for (const ingredient of product.ingredients) {
      if (ingredient.name === SEPARATOR_VALUE) {
        if (currentGroup.length > 0) {
          groups.push(currentGroup);
        }
        groups.push([ingredient]); // The separator itself is a group
        currentGroup = [];
      } else {
        currentGroup.push(ingredient);
      }
    }

    if (currentGroup.length > 0) {
      groups.push(currentGroup);
    }

    return groups;
  }, [product?.ingredients]);

  if (loading || !product || ingredientsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader />
      </div>
    );
  }

  const {
    name,
    imageUrl,
    description,
    cookingTime,
    difficulty,
    servings,
    ingredients,
    instructions,
    featured,
    yieldPerPortion
  } = product;


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="w-full h-[45vh] relative">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
          />
        ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <Camera className="h-12 w-12 text-gray-400" />
            </div>
        )}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
            <Link href="/recipes" passHref>
                <Button variant="ghost" size="icon" className="bg-white/80 rounded-full hover:bg-white">
                    <ChevronLeft className="h-6 w-6" />
                </Button>
            </Link>
            <Button variant="ghost" size="icon" className="bg-white/80 rounded-full hover:bg-white" onClick={handleFavoriteClick}>
                <Heart className={cn('h-5 w-5', featured ? 'text-red-500 fill-red-500' : 'text-gray-600')} />
            </Button>
        </div>
      </div>
      
      <div className="flex-1 bg-background -mt-8 rounded-t-3xl pt-12 px-6 pb-6 space-y-6">
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-bold">{name}</h2>
          {description && <p className="text-gray-500">{description}</p>}
        </div>

        <div className="grid grid-cols-3 gap-4">
            <InfoCard icon={Clock} value={`${cookingTime || 'N/A'} mins`} />
            <InfoCard icon={Package} value={`${yieldPerPortion || 'N/A'} g`} />
            <InfoCard icon={Cookie} value={`${totalPcs || 'N/A'} pcs`} />
        </div>

        {ingredientGroups && ingredientGroups.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold">Ingredients ({ingredients?.filter(ing => ing.name !== SEPARATOR_VALUE).length})</h3>
            <div className="space-y-3">
              {ingredientGroups.map((group, groupIndex) => {
                const isSeparatorGroup = group.length === 1 && group[0].name === SEPARATOR_VALUE;
                if (isSeparatorGroup) {
                  return <Separator key={`sep-${group[0].id}`} className="my-2" />;
                }

                const isFirstGroup = groupIndex === 0 && group.length > 1;
                
                if (isFirstGroup) {
                  return (
                    <div key={`group-${groupIndex}`} className="bg-white p-4 rounded-xl shadow-sm space-y-3">
                      {group.map((ing, ingIndex) => (
                        <React.Fragment key={ing.id}>
                          <div className="flex items-center">
                            <div className="flex-1">
                              <p className="font-bold">{ing.name}</p>
                              <p className="text-sm text-gray-400">{ing.quantity} {ing.unit}</p>
                            </div>
                          </div>
                          {ingIndex < group.length - 1 && <Separator />}
                        </React.Fragment>
                      ))}
                    </div>
                  );
                }

                // Render subsequent groups or single-item groups in individual cards
                return (
                  <div key={`group-${groupIndex}`} className="space-y-3">
                    {group.map(ing => (
                      <div key={ing.id} className="flex items-center bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex-1">
                          <p className="font-bold">{ing.name}</p>
                          <p className="text-sm text-gray-400">{ing.quantity} {ing.unit}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {instructions && instructions.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold">Instructions</h3>
            <ol className="space-y-4">
              {instructions.map((step, index) => (
                step.trim() && (
                  <li key={index} className="flex items-start space-x-4">
                    <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex-shrink-0 mt-1">
                      {index + 1}
                    </span>
                    <p className="text-gray-700 pt-1.5">{step}</p>
                  </li>
                )
              ))}
            </ol>
          </div>
        )}
      </div>
      <div className="sticky bottom-0 bg-background p-4 border-t border-gray-200">
        <Link href={`/recipes/${recipeId}/edit`} passHref>
          <Button className="w-full" size="lg">Edit Recipe</Button>
        </Link>
      </div>
    </div>
  );
}


function InfoCard({ icon: Icon, value }: { icon: React.ElementType, value: string }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center justify-center text-center space-y-2">
            <Icon className="h-6 w-6 text-gray-400" />
            <p className="font-bold text-sm">{value}</p>
        </div>
    );
}
