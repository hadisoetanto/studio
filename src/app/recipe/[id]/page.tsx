"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { useRecipes } from '@/hooks/use-recipes';
import { type Recipe } from '@/lib/types';
import { ArrowLeft, Clock, Edit, Star, Trash, Users } from 'lucide-react';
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
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

function RecipeDetailSkeleton() {
  return (
    <div className="flex flex-col h-screen">
      <header className="sticky top-0 z-10 p-4 bg-card/80 backdrop-blur-sm flex justify-between items-center">
        <Skeleton className="h-10 w-10 rounded-md" />
        <Skeleton className="h-10 w-24 rounded-md" />
      </header>
      <div className="flex-grow overflow-y-auto">
        <Skeleton className="w-full aspect-video" />
        <div className="p-4 space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <div className="flex justify-around">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
          </div>
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-6 w-32 mt-4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    </div>
  );
}

export default function RecipeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { getRecipeById, deleteRecipe } = useRecipes();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  useEffect(() => {
    if (id) {
      const foundRecipe = getRecipeById(id);
      if (foundRecipe) {
        setRecipe(foundRecipe);
      }
      setLoading(false);
    }
  }, [id, getRecipeById]);

  if (loading) {
    return <RecipeDetailSkeleton />;
  }

  if (!recipe) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center">
         <h2 className="text-2xl font-bold mb-4">Recipe not found</h2>
         <Button onClick={() => router.push('/')}>Go back to Home</Button>
      </div>
    );
  }

  const handleDelete = () => {
    deleteRecipe(recipe.id);
    router.push('/');
  };

  return (
    <div className="flex flex-col h-screen">
       <header className="sticky top-0 z-30 flex items-center justify-between p-2 bg-card/80 backdrop-blur-sm border-b">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
          <span className="sr-only">Go back</span>
        </Button>
        <div className="flex items-center gap-2">
            <Link href={`/edit/${recipe.id}`} passHref>
                <Button variant="ghost" size="icon">
                    <Edit className="h-5 w-5"/>
                    <span className="sr-only">Edit Recipe</span>
                </Button>
            </Link>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                    <Trash className="h-5 w-5"/>
                    <span className="sr-only">Delete Recipe</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your recipe.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
      </header>
      <div className="flex-grow overflow-y-auto">
        <div className="relative w-full aspect-video">
          <Image
            src={recipe.imageUrl}
            alt={recipe.name}
            fill
            className="object-cover"
            data-ai-hint={recipe.imageHint}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="p-4 sm:p-6 space-y-6">
          <div>
            <Badge variant="secondary" className="mb-2">{recipe.category}</Badge>
            <h1 className="text-3xl font-bold font-headline">{recipe.name}</h1>
          </div>
          
          <div className="grid grid-cols-3 divide-x rounded-lg border text-center">
              <div className="p-2">
                  <Clock className="mx-auto mb-1 h-5 w-5 text-primary"/>
                  <p className="text-sm font-semibold">{recipe.prepTime}</p>
              </div>
              <div className="p-2">
                  <Users className="mx-auto mb-1 h-5 w-5 text-primary"/>
                  <p className="text-sm font-semibold">{recipe.servings} servings</p>
              </div>
              <div className="p-2">
                  <Star className="mx-auto mb-1 h-5 w-5 text-primary fill-primary"/>
                  <p className="text-sm font-semibold">{recipe.rating}</p>
              </div>
          </div>

          <div>
            <h2 className="text-xl font-bold font-headline mb-3">Ingredients</h2>
            <ul className="space-y-2 list-disc list-inside bg-muted/50 p-4 rounded-md">
              {recipe.ingredients.map(ing => (
                <li key={ing.id} className="text-sm">
                  <span className="font-semibold">{ing.quantity}</span> {ing.name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold font-headline mb-3">Instructions</h2>
            <ol className="space-y-4">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex-shrink-0 mt-0.5">{index + 1}</span>
                    <p className="text-sm">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
