'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, Pencil, Clock, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product } from '@/lib/types';
import { Loader } from '@/components/ui/loader';
import { Separator } from '@/components/ui/separator';

export default function RecipeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { id: recipeId } = params;

  const { products, loading } = useProducts();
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

  if (loading || !product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const {
    name,
    imageUrl,
    category,
    description,
    cookingTime,
    ingredients,
    instructions,
  } = product;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="flex items-center justify-between p-4 bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center space-x-2">
          <Link href="/recipes" passHref>
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <h1 className="font-serif text-xl font-bold truncate">{name}</h1>
        </div>
        <Link href={`/recipes/${recipeId}/edit`} passHref>
            <Button variant="ghost" size="icon">
                <Pencil className="h-5 w-5" />
            </Button>
        </Link>
      </header>

      <div className="w-full h-64 relative">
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
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-primary">{category}</p>
          <h2 className="font-serif text-3xl font-bold">{name}</h2>
          {description && <p className="text-gray-600">{description}</p>}
        </div>

        {cookingTime && (
            <div className="flex items-center space-x-2 text-sm text-gray-500 bg-white p-3 rounded-lg shadow-sm">
                <Clock className="h-4 w-4" />
                <span>Cooking Time: {cookingTime} minutes</span>
            </div>
        )}

        <Separator />

        {ingredients && ingredients.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-bold">Ingredients</h3>
            <ul className="space-y-2">
              {ingredients.map((ing, index) => {
                if (ing.name === '--- Separator ---') {
                  return <Separator key={ing.id} className="my-2" />;
                }
                return (
                  <li key={ing.id} className="flex justify-between items-center text-sm bg-white p-3 rounded-lg shadow-sm">
                    <span>{ing.name}</span>
                    <span className="font-medium">{ing.quantity} {ing.unit}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {instructions && instructions.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-bold">Instructions</h3>
            <ol className="space-y-4">
              {instructions.map((step, index) => (
                step.trim() && (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground font-bold text-xs flex-shrink-0 mt-1">
                      {index + 1}
                    </span>
                    <p className="text-gray-700">{step}</p>
                  </li>
                )
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
